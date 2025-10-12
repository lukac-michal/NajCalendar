import { z } from "zod";
import { createTRPCRouter, protectedProcedure, publicProcedure } from "@/server/api/trpc";
import { TRPCError } from "@trpc/server";

export const serviceRouter = createTRPCRouter({
  // Create a new service
  create: protectedProcedure
    .input(
      z.object({
        locationId: z.string(),
        name: z.string().min(1).max(255),
        description: z.string().optional(),
        durationMinutes: z.number().min(5).max(480), // 5 minutes to 8 hours
        bufferMinutes: z.number().min(0).max(60).default(0),
        priceCents: z.number().min(0).default(0),
        depositCents: z.number().min(0).default(0),
        color: z.string().regex(/^#[0-9A-F]{6}$/i).default("#3B82F6"),
        category: z.string().optional(),
        maxAdvanceDays: z.number().min(1).max(365).optional(),
        minAdvanceHours: z.number().min(0).default(0),
        maxParticipants: z.number().min(1).default(1),
        requiresApproval: z.boolean().default(false),
        onlineBookingEnabled: z.boolean().default(true),
        settings: z.record(z.any()).optional(),
        sortOrder: z.number().default(0),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      // Check if user has access to location through business
      const location = await ctx.db.location.findFirst({
        where: {
          id: input.locationId,
          business: {
            userBusinesses: {
              some: {
                userId: ctx.session.user.id,
                role: {
                  in: ["owner", "admin"],
                },
              },
            },
          },
        },
      });

      if (!location) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Location not found or insufficient permissions",
        });
      }

      const service = await ctx.db.service.create({
        data: {
          ...input,
          settings: JSON.stringify(input.settings || {}),
        },
      });

      return service;
    }),

  // Update a service
  update: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().min(1).max(255).optional(),
        description: z.string().optional(),
        durationMinutes: z.number().min(5).max(480).optional(),
        bufferMinutes: z.number().min(0).max(60).optional(),
        priceCents: z.number().min(0).optional(),
        depositCents: z.number().min(0).optional(),
        color: z.string().regex(/^#[0-9A-F]{6}$/i).optional(),
        category: z.string().optional(),
        maxAdvanceDays: z.number().min(1).max(365).optional(),
        minAdvanceHours: z.number().min(0).optional(),
        maxParticipants: z.number().min(1).optional(),
        requiresApproval: z.boolean().optional(),
        onlineBookingEnabled: z.boolean().optional(),
        settings: z.record(z.any()).optional(),
        isActive: z.boolean().optional(),
        sortOrder: z.number().optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const { id, ...updateData } = input;

      // Check if user has access to service through location and business
      const service = await ctx.db.service.findFirst({
        where: {
          id,
          location: {
            business: {
              userBusinesses: {
                some: {
                  userId: ctx.session.user.id,
                  role: {
                    in: ["owner", "admin"],
                  },
                },
              },
            },
          },
        },
      });

      if (!service) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Service not found or insufficient permissions",
        });
      }

      const updatedService = await ctx.db.service.update({
        where: { id },
        data: {
          ...updateData,
          settings: updateData.settings ? JSON.stringify(updateData.settings) : undefined,
        },
      });

      return updatedService;
    }),

  // List services for a location
  list: protectedProcedure
    .input(z.object({ locationId: z.string() }))
    .query(async ({ ctx, input }) => {
      // Check if user has access to location through business
      const location = await ctx.db.location.findFirst({
        where: {
          id: input.locationId,
          business: {
            userBusinesses: {
              some: {
                userId: ctx.session.user.id,
              },
            },
          },
        },
      });

      if (!location) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Location not found or insufficient permissions",
        });
      }

      const services = await ctx.db.service.findMany({
        where: {
          locationId: input.locationId,
        },
        orderBy: {
          sortOrder: "asc",
        },
      });

      return services;
    }),

  // Get services for public booking (no auth required)
  getPublic: publicProcedure
    .input(z.object({ businessSlug: z.string() }))
    .query(async ({ ctx, input }) => {
      const business = await ctx.db.business.findUnique({
        where: {
          slug: input.businessSlug,
          isActive: true,
        },
        include: {
          locations: {
            where: {
              isActive: true,
            },
            include: {
              services: {
                where: {
                  isActive: true,
                  onlineBookingEnabled: true,
                },
                orderBy: {
                  sortOrder: "asc",
                },
              },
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

      return business.locations.flatMap(location => 
        location.services.map(service => ({
          ...service,
          locationName: location.name,
        }))
      );
    }),

  // Get service templates for quick setup
  listTemplates: protectedProcedure
    .input(z.object({ industry: z.string().optional() }))
    .query(async ({ ctx, input }) => {
      const templates = {
        "Beauty & Wellness": [
          { name: "Haircut", durationMinutes: 60, priceCents: 5000, category: "Hair" },
          { name: "Hair Color", durationMinutes: 120, priceCents: 12000, category: "Hair" },
          { name: "Manicure", durationMinutes: 45, priceCents: 3500, category: "Nails" },
          { name: "Pedicure", durationMinutes: 60, priceCents: 4500, category: "Nails" },
          { name: "Facial", durationMinutes: 90, priceCents: 8000, category: "Skincare" },
          { name: "Massage", durationMinutes: 60, priceCents: 8000, category: "Wellness" },
        ],
        "Healthcare": [
          { name: "Consultation", durationMinutes: 30, priceCents: 15000, category: "General" },
          { name: "Follow-up", durationMinutes: 15, priceCents: 8000, category: "General" },
          { name: "Physical Exam", durationMinutes: 45, priceCents: 20000, category: "General" },
          { name: "Vaccination", durationMinutes: 15, priceCents: 5000, category: "Preventive" },
        ],
        "Fitness & Sports": [
          { name: "Personal Training", durationMinutes: 60, priceCents: 8000, category: "Training" },
          { name: "Group Class", durationMinutes: 45, priceCents: 2500, category: "Classes" },
          { name: "Yoga Session", durationMinutes: 60, priceCents: 2000, category: "Classes" },
          { name: "Pilates", durationMinutes: 50, priceCents: 3000, category: "Classes" },
        ],
        "Professional Services": [
          { name: "Consultation", durationMinutes: 60, priceCents: 15000, category: "General" },
          { name: "Meeting", durationMinutes: 30, priceCents: 0, category: "General" },
          { name: "Review Session", durationMinutes: 45, priceCents: 10000, category: "General" },
        ],
        "default": [
          { name: "Service", durationMinutes: 60, priceCents: 5000, category: "General" },
          { name: "Consultation", durationMinutes: 30, priceCents: 2500, category: "General" },
          { name: "Meeting", durationMinutes: 45, priceCents: 0, category: "General" },
        ],
      };

      const industry = input.industry || "default";
      return templates[industry as keyof typeof templates] || templates.default;
    }),

  // Delete a service (soft delete)
  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      // Check if user has access to service through location and business
      const service = await ctx.db.service.findFirst({
        where: {
          id: input.id,
          location: {
            business: {
              userBusinesses: {
                some: {
                  userId: ctx.session.user.id,
                  role: {
                    in: ["owner", "admin"],
                  },
                },
              },
            },
          },
        },
      });

      if (!service) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Service not found or insufficient permissions",
        });
      }

      // Check if service has active bookings
      const activeBookings = await ctx.db.booking.count({
        where: {
          serviceId: input.id,
          status: {
            in: ["confirmed", "pending"],
          },
        },
      });

      if (activeBookings > 0) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "Cannot delete service with active bookings. Please cancel or reschedule bookings first.",
        });
      }

      // Soft delete by setting isActive to false
      const deletedService = await ctx.db.service.update({
        where: { id: input.id },
        data: { isActive: false },
      });

      return deletedService;
    }),

  // Reorder services
  reorder: protectedProcedure
    .input(z.object({ serviceIds: z.array(z.string()) }))
    .mutation(async ({ ctx, input }) => {
      // Update sort order for each service
      const updates = input.serviceIds.map((serviceId, index) =>
        ctx.db.service.update({
          where: { id: serviceId },
          data: { sortOrder: index },
        })
      );

      await Promise.all(updates);

      return { success: true };
    }),
});
