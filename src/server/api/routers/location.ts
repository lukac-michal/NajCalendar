import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";
import { TRPCError } from "@trpc/server";

export const locationRouter = createTRPCRouter({
  // Create a new location for a business
  create: protectedProcedure
    .input(
      z.object({
        businessId: z.string(),
        name: z.string().min(1).max(255),
        description: z.string().optional(),
        address: z.string().optional(),
        city: z.string().optional(),
        state: z.string().optional(),
        postalCode: z.string().optional(),
        country: z.string().optional(),
        phone: z.string().optional(),
        email: z.string().email().optional(),
        timezone: z.string().default("UTC"),
        coordinates: z.string().optional(), // "lat,lng" format
        settings: z.record(z.any()).optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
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

      const location = await ctx.db.location.create({
        data: {
          ...input,
          settings: JSON.stringify(input.settings || {}),
        },
      });

      return location;
    }),

  // Update a location
  update: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().min(1).max(255).optional(),
        description: z.string().optional(),
        address: z.string().optional(),
        city: z.string().optional(),
        state: z.string().optional(),
        postalCode: z.string().optional(),
        country: z.string().optional(),
        phone: z.string().optional(),
        email: z.string().email().optional(),
        timezone: z.string().optional(),
        coordinates: z.string().optional(),
        settings: z.record(z.any()).optional(),
        isActive: z.boolean().optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const { id, ...updateData } = input;

      // Check if user has access to location through business
      const location = await ctx.db.location.findFirst({
        where: {
          id,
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

      const updatedLocation = await ctx.db.location.update({
        where: { id },
        data: {
          ...updateData,
          settings: updateData.settings ? JSON.stringify(updateData.settings) : undefined,
        },
      });

      return updatedLocation;
    }),

  // List locations for a business
  list: protectedProcedure
    .input(z.object({ businessId: z.string() }))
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

      const locations = await ctx.db.location.findMany({
        where: {
          businessId: input.businessId,
        },
        include: {
          services: {
            where: {
              isActive: true,
            },
          },
          staff: {
            where: {
              isActive: true,
            },
          },
        },
        orderBy: {
          createdAt: "asc",
        },
      });

      return locations;
    }),

  // Get single location
  getById: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const location = await ctx.db.location.findFirst({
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
        include: {
          business: true,
          services: true,
          staff: true,
        },
      });

      if (!location) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Location not found",
        });
      }

      return location;
    }),

  // Delete a location (soft delete by setting isActive to false)
  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      // Check if user has access to location through business
      const location = await ctx.db.location.findFirst({
        where: {
          id: input.id,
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

      // Check if location has active bookings
      const activeBookings = await ctx.db.booking.count({
        where: {
          locationId: input.id,
          status: {
            in: ["confirmed", "pending"],
          },
        },
      });

      if (activeBookings > 0) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "Cannot delete location with active bookings. Please cancel or reschedule bookings first.",
        });
      }

      // Soft delete by setting isActive to false
      const deletedLocation = await ctx.db.location.update({
        where: { id: input.id },
        data: { isActive: false },
      });

      return deletedLocation;
    }),
});
