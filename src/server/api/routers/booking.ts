import { z } from "zod";
import { createTRPCRouter, protectedProcedure, publicProcedure } from "@/server/api/trpc";
import { TRPCError } from "@trpc/server";

export const bookingRouter = createTRPCRouter({
  // Create a new booking
  create: publicProcedure
    .input(
      z.object({
        businessSlug: z.string(),
        customerId: z.string().optional(), // For registered customers
        customerInfo: z.object({
          firstName: z.string().min(1),
          lastName: z.string().optional(),
          email: z.string().email().optional(),
          phone: z.string().optional(),
        }).optional(), // For new customers
        serviceId: z.string(),
        staffId: z.string(),
        startTime: z.string().datetime(),
        timezone: z.string(),
        customerNotes: z.string().optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      // Get business by slug
      const business = await ctx.db.business.findUnique({
        where: { slug: input.businessSlug },
        include: {
          locations: {
            include: {
              services: true,
              staff: true,
            },
          },
        },
      });

      if (!business) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Business not found",
        });
      }

      // Find the service and staff
      const service = business.locations
        .flatMap(l => l.services)
        .find(s => s.id === input.serviceId);

      const staff = business.locations
        .flatMap(l => l.staff)
        .find(s => s.id === input.staffId);

      if (!service || !staff) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Service or staff member not found",
        });
      }

      // Calculate end time
      const startTime = new Date(input.startTime);
      const endTime = new Date(startTime.getTime() + service.durationMinutes * 60000);

      // Check for conflicts
      const conflicts = await ctx.db.booking.findMany({
        where: {
          staffId: input.staffId,
          status: {
            in: ["confirmed", "pending"],
          },
          OR: [
            {
              startTime: { lte: startTime },
              endTime: { gt: startTime },
            },
            {
              startTime: { lt: endTime },
              endTime: { gte: endTime },
            },
            {
              startTime: { gte: startTime },
              endTime: { lte: endTime },
            },
          ],
        },
      });

      if (conflicts.length > 0) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "Time slot is not available",
        });
      }

      // Handle customer creation or lookup
      let customerId = input.customerId;

      if (!customerId && input.customerInfo) {
        // Create or find existing customer
        const existingCustomer = await ctx.db.customer.findFirst({
          where: {
            businessId: business.id,
            OR: [
              { email: input.customerInfo.email },
              { phone: input.customerInfo.phone },
            ],
          },
        });

        if (existingCustomer) {
          customerId = existingCustomer.id;
        } else {
          const newCustomer = await ctx.db.customer.create({
            data: {
              businessId: business.id,
              firstName: input.customerInfo.firstName,
              lastName: input.customerInfo.lastName,
              email: input.customerInfo.email,
              phone: input.customerInfo.phone,
            },
          });
          customerId = newCustomer.id;
        }
      }

      if (!customerId) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Customer information is required",
        });
      }

      // Create the booking
      const booking = await ctx.db.booking.create({
        data: {
          businessId: business.id,
          locationId: staff.locationId,
          customerId,
          serviceId: input.serviceId,
          staffId: input.staffId,
          startTime,
          endTime,
          timezone: input.timezone,
          priceCents: service.priceCents,
          customerNotes: input.customerNotes,
          bookingSource: "online",
        },
        include: {
          customer: true,
          service: true,
          staff: true,
          location: true,
        },
      });

      // Update customer statistics
      await ctx.db.customer.update({
        where: { id: customerId },
        data: {
          totalBookings: { increment: 1 },
          totalSpentCents: { increment: service.priceCents },
        },
      });

      return booking;
    }),

  // Get bookings for a business
  list: protectedProcedure
    .input(
      z.object({
        businessId: z.string(),
        startDate: z.string().datetime(),
        endDate: z.string().datetime(),
        status: z.array(z.string()).optional(),
        staffId: z.string().optional(),
        serviceId: z.string().optional(),
      }),
    )
    .query(async ({ ctx, input }) => {
      // Check if user has access to business
      const userBusiness = await ctx.db.userBusiness.findUnique({
        where: {
          userId_businessId: {
            userId: ctx.session.user.id,
            businessId: input.businessId,
          },
        },
      });

      if (!userBusiness) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Business not found or insufficient permissions",
        });
      }

      const bookings = await ctx.db.booking.findMany({
        where: {
          businessId: input.businessId,
          startTime: { gte: new Date(input.startDate) },
          endTime: { lte: new Date(input.endDate) },
          status: input.status ? { in: input.status } : undefined,
          staffId: input.staffId || undefined,
          serviceId: input.serviceId || undefined,
        },
        include: {
          customer: true,
          service: true,
          staff: true,
          location: true,
        },
        orderBy: {
          startTime: "asc",
        },
      });

      return bookings;
    }),

  // Get single booking
  getById: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const booking = await ctx.db.booking.findFirst({
        where: {
          id: input.id,
          // Ensure user has access through business
          business: {
            userBusinesses: {
              some: {
                userId: ctx.session.user.id,
              },
            },
          },
        },
        include: {
          customer: true,
          service: true,
          staff: true,
          location: true,
          business: true,
        },
      });

      if (!booking) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Booking not found",
        });
      }

      return booking;
    }),

  // Update booking status
  updateStatus: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        status: z.enum(["confirmed", "cancelled", "completed", "no_show"]),
        notes: z.string().optional(),
        cancellationReason: z.string().optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const booking = await ctx.db.booking.findFirst({
        where: {
          id: input.id,
          business: {
            userBusinesses: {
              some: {
                userId: ctx.session.user.id,
              },
            },
          },
        },
      });

      if (!booking) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Booking not found",
        });
      }

      const updatedBooking = await ctx.db.booking.update({
        where: { id: input.id },
        data: {
          status: input.status,
          staffNotes: input.notes,
          cancellationReason: input.cancellationReason,
          cancelledAt: input.status === "cancelled" ? new Date() : undefined,
          cancelledBy: input.status === "cancelled" ? ctx.session.user.id : undefined,
        },
        include: {
          customer: true,
          service: true,
          staff: true,
        },
      });

      // Update customer statistics for no-shows
      if (input.status === "no_show") {
        await ctx.db.customer.update({
          where: { id: booking.customerId },
          data: {
            noShowCount: { increment: 1 },
          },
        });
      }

      return updatedBooking;
    }),

  // Check availability for a time slot
  checkAvailability: publicProcedure
    .input(
      z.object({
        businessSlug: z.string(),
        staffId: z.string(),
        startTime: z.string().datetime(),
        durationMinutes: z.number(),
      }),
    )
    .query(async ({ ctx, input }) => {
      const startTime = new Date(input.startTime);
      const endTime = new Date(startTime.getTime() + input.durationMinutes * 60000);

      const conflicts = await ctx.db.booking.findMany({
        where: {
          staffId: input.staffId,
          status: { in: ["confirmed", "pending"] },
          OR: [
            {
              startTime: { lte: startTime },
              endTime: { gt: startTime },
            },
            {
              startTime: { lt: endTime },
              endTime: { gte: endTime },
            },
          ],
        },
      });

      return {
        available: conflicts.length === 0,
        conflicts: conflicts.length,
      };
    }),
});