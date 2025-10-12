import { createCallerFactory, createTRPCRouter } from "@/server/api/trpc";
import { businessRouter } from "@/server/api/routers/business";
import { bookingRouter } from "@/server/api/routers/booking";
import { locationRouter } from "@/server/api/routers/location";
import { serviceRouter } from "@/server/api/routers/service";
import { staffRouter } from "@/server/api/routers/staff";
import { notificationRouter } from "@/server/api/routers/notification";

/**
 * This is the primary router for your server.
 *
 * All routers added in /api/routers should be manually added here.
 */
export const appRouter = createTRPCRouter({
  business: businessRouter,
  booking: bookingRouter,
  location: locationRouter,
  service: serviceRouter,
  staff: staffRouter,
  notification: notificationRouter,
});

// export type definition of API
export type AppRouter = typeof appRouter;

/**
 * Create a server-side caller for the tRPC API.
 * @example
 * const trpc = createCaller(createContext);
 * const res = await trpc.post.all();
 *       ^? Post[]
 */
export const createCaller = createCallerFactory(appRouter);