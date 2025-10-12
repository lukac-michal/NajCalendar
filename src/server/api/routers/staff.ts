import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";
import { TRPCError } from "@trpc/server";

export const staffRouter = createTRPCRouter({
  // Create a new staff member
  create: protectedProcedure
    .input(
      z.object({
        locationId: z.string(),
        name: z.string().min(1).max(255),
        email: z.string().email().optional(),
        phone: z.string().optional(),
        title: z.string().optional(),
        bio: z.string().optional(),
        avatarUrl: z.string().url().optional(),
        color: z.string().regex(/^#[0-9A-F]{6}$/i).default("#10B981"),
        hourlyRateCents: z.number().min(0).optional(),
        commissionRate: z.number().min(0).max(1).optional(),
        isBookable: z.boolean().default(true),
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

      const staff = await ctx.db.staff.create({
        data: {
          ...input,
          settings: JSON.stringify(input.settings || {}),
        },
      });

      return staff;
    }),

  // Update a staff member
  update: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().min(1).max(255).optional(),
        email: z.string().email().optional(),
        phone: z.string().optional(),
        title: z.string().optional(),
        bio: z.string().optional(),
        avatarUrl: z.string().url().optional(),
        color: z.string().regex(/^#[0-9A-F]{6}$/i).optional(),
        hourlyRateCents: z.number().min(0).optional(),
        commissionRate: z.number().min(0).max(1).optional(),
        isBookable: z.boolean().optional(),
        isActive: z.boolean().optional(),
        settings: z.record(z.any()).optional(),
        sortOrder: z.number().optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const { id, ...updateData } = input;

      // Check if user has access to staff through location and business
      const staff = await ctx.db.staff.findFirst({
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

      if (!staff) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Staff member not found or insufficient permissions",
        });
      }

      const updatedStaff = await ctx.db.staff.update({
        where: { id },
        data: {
          ...updateData,
          settings: updateData.settings ? JSON.stringify(updateData.settings) : undefined,
        },
      });

      return updatedStaff;
    }),

  // List staff for a location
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

      const staff = await ctx.db.staff.findMany({
        where: {
          locationId: input.locationId,
        },
        include: {
          staffServices: {
            include: {
              service: true,
            },
          },
        },
        orderBy: {
          sortOrder: "asc",
        },
      });

      return staff;
    }),

  // Get single staff member
  getById: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const staff = await ctx.db.staff.findFirst({
        where: {
          id: input.id,
          location: {
            business: {
              userBusinesses: {
                some: {
                  userId: ctx.session.user.id,
                },
              },
            },
          },
        },
        include: {
          location: true,
          staffServices: {
            include: {
              service: true,
            },
          },
          availability: true,
          exceptions: true,
        },
      });

      if (!staff) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Staff member not found",
        });
      }

      return staff;
    }),

  // Set availability for a staff member
  setAvailability: protectedProcedure
    .input(
      z.object({
        staffId: z.string(),
        availability: z.array(
          z.object({
            dayOfWeek: z.number().min(0).max(6), // 0 = Sunday, 6 = Saturday
            startTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/), // HH:MM format
            endTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/), // HH:MM format
            isAvailable: z.boolean().default(true),
            breakStartTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).optional(),
            breakEndTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).optional(),
          }),
        ),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      // Check if user has access to staff through location and business
      const staff = await ctx.db.staff.findFirst({
        where: {
          id: input.staffId,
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

      if (!staff) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Staff member not found or insufficient permissions",
        });
      }

      // Delete existing availability rules
      await ctx.db.availabilityRule.deleteMany({
        where: {
          staffId: input.staffId,
        },
      });

      // Create new availability rules
      const availabilityRules = await Promise.all(
        input.availability.map(rule =>
          ctx.db.availabilityRule.create({
            data: {
              staffId: input.staffId,
              dayOfWeek: rule.dayOfWeek,
              startTime: rule.startTime,
              endTime: rule.endTime,
              isAvailable: rule.isAvailable,
              breakStartTime: rule.breakStartTime,
              breakEndTime: rule.breakEndTime,
            },
          })
        )
      );

      return availabilityRules;
    }),

  // Update availability for a staff member
  updateAvailability: protectedProcedure
    .input(
      z.object({
        staffId: z.string(),
        availability: z.array(
          z.object({
            id: z.string().optional(), // For updating existing rules
            dayOfWeek: z.number().min(0).max(6),
            startTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/),
            endTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/),
            isAvailable: z.boolean().default(true),
            breakStartTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).optional(),
            breakEndTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).optional(),
          }),
        ),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      // Check if user has access to staff through location and business
      const staff = await ctx.db.staff.findFirst({
        where: {
          id: input.staffId,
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

      if (!staff) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Staff member not found or insufficient permissions",
        });
      }

      // Get existing availability rules
      const existingRules = await ctx.db.availabilityRule.findMany({
        where: {
          staffId: input.staffId,
        },
      });

      const existingRuleIds = existingRules.map(rule => rule.id);
      const newRuleIds = input.availability
        .map(rule => rule.id)
        .filter((id): id is string => id !== undefined);

      // Delete rules that are no longer in the input
      const rulesToDelete = existingRuleIds.filter(id => !newRuleIds.includes(id));
      if (rulesToDelete.length > 0) {
        await ctx.db.availabilityRule.deleteMany({
          where: {
            id: {
              in: rulesToDelete,
            },
          },
        });
      }

      // Update or create rules
      const updatedRules = await Promise.all(
        input.availability.map(async rule => {
          if (rule.id) {
            // Update existing rule
            return ctx.db.availabilityRule.update({
              where: { id: rule.id },
              data: {
                dayOfWeek: rule.dayOfWeek,
                startTime: rule.startTime,
                endTime: rule.endTime,
                isAvailable: rule.isAvailable,
                breakStartTime: rule.breakStartTime,
                breakEndTime: rule.breakEndTime,
              },
            });
          } else {
            // Create new rule
            return ctx.db.availabilityRule.create({
              data: {
                staffId: input.staffId,
                dayOfWeek: rule.dayOfWeek,
                startTime: rule.startTime,
                endTime: rule.endTime,
                isAvailable: rule.isAvailable,
                breakStartTime: rule.breakStartTime,
                breakEndTime: rule.breakEndTime,
              },
            });
          }
        })
      );

      return updatedRules;
    }),

  // Delete a staff member (soft delete)
  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      // Check if user has access to staff through location and business
      const staff = await ctx.db.staff.findFirst({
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

      if (!staff) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Staff member not found or insufficient permissions",
        });
      }

      // Check if staff has active bookings
      const activeBookings = await ctx.db.booking.count({
        where: {
          staffId: input.id,
          status: {
            in: ["confirmed", "pending"],
          },
        },
      });

      if (activeBookings > 0) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "Cannot delete staff member with active bookings. Please cancel or reschedule bookings first.",
        });
      }

      // Soft delete by setting isActive to false
      const deletedStaff = await ctx.db.staff.update({
        where: { id: input.id },
        data: { isActive: false },
      });

      return deletedStaff;
    }),
});
