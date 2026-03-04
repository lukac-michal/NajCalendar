import { z } from "zod";
import { createTRPCRouter, protectedProcedure, publicProcedure, guestProcedure } from "@/server/api/trpc";
import { TRPCError } from "@trpc/server";

export const businessRouter = createTRPCRouter({
  // Create a new business
  create: guestProcedure
    .input(
      z.object({
        name: z.string().min(1).max(255),
        description: z.string().optional(),
        industry: z.string().optional(),
        timezone: z.string().default("UTC"),
        phone: z.string().optional(),
        email: z.string().email().optional(),
        website: z.string().url().optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const slug = input.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");

      // Check if slug already exists
      const existingBusiness = await ctx.db.business.findUnique({
        where: { slug },
      });

      if (existingBusiness) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "A business with this name already exists",
        });
      }

      // For guest users, create a temporary user record
      let userId = ctx.session.user.id;
      if (ctx.session.user.isGuest) {
        // Create a temporary user for guest
        const guestUser = await ctx.db.user.create({
          data: {
            id: ctx.session.user.id,
            email: input.email || `guest-${Date.now()}@example.com`,
            firstName: "Guest",
            lastName: "User",
          },
        });
        userId = guestUser.id;
      }

      // Create business and add user as owner
      const business = await ctx.db.business.create({
        data: {
          ...input,
          slug,
          userBusinesses: {
            create: {
              userId: userId,
              role: "owner",
            },
          },
        },
        include: {
          userBusinesses: true,
        },
      });

      return business;
    }),

  // Get businesses for current user
  list: guestProcedure.query(async ({ ctx }) => {
    // For guest users, return empty array
    if (ctx.session.user.isGuest) {
      return [];
    }

    const businesses = await ctx.db.business.findMany({
      where: {
        userBusinesses: {
          some: {
            userId: ctx.session.user.id,
          },
        },
      },
      include: {
        locations: {
          select: {
            id: true,
            name: true,
          },
        },
        _count: {
          select: {
            locations: true,
            customers: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return businesses;
  }),

  // Get single business by ID
  getById: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const business = await ctx.db.business.findFirst({
        where: {
          id: input.id,
          userBusinesses: {
            some: {
              userId: ctx.session.user.id,
            },
          },
        },
        include: {
          locations: {
            include: {
              services: true,
              staff: true,
            },
          },
          userBusinesses: {
            include: {
              user: {
                select: {
                  id: true,
                  email: true,
                  firstName: true,
                  lastName: true,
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

      return business;
    }),

  // Get business by slug (public)
  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ ctx, input }) => {
      const business = await ctx.db.business.findUnique({
        where: {
          slug: input.slug,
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
              staff: {
                where: {
                  isActive: true,
                  isBookable: true,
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

      return business;
    }),

  // Update business
  update: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().min(1).max(255).optional(),
        description: z.string().optional(),
        industry: z.string().optional(),
        website: z.string().url().optional(),
        phone: z.string().optional(),
        email: z.string().email().optional(),
        timezone: z.string().optional(),
        settings: z.record(z.any()).optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const { id, ...updateData } = input;

      // Check if user has access to business
      const business = await ctx.db.business.findFirst({
        where: {
          id,
          userBusinesses: {
            some: {
              userId: ctx.session.user.id,
              role: {
                in: ["owner", "admin"],
              },
            },
          },
        },
      });

      if (!business) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Business not found or insufficient permissions",
        });
      }

      const updatedBusiness = await ctx.db.business.update({
        where: { id },
        data: updateData,
      });

      return updatedBusiness;
    }),
});