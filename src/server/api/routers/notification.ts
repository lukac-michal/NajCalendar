import { z } from "zod";
import { createTRPCRouter, protectedProcedure, guestProcedure } from "@/server/api/trpc";
import { emailService } from "@/lib/email";
import { smsService } from "@/lib/sms";

export const notificationRouter = createTRPCRouter({
  // Send booking confirmation email
  sendBookingConfirmationEmail: protectedProcedure
    .input(
      z.object({
        customerEmail: z.string().email(),
        customerName: z.string(),
        bookingDetails: z.object({
          serviceName: z.string(),
          date: z.string(),
          time: z.string(),
          businessName: z.string(),
          businessPhone: z.string().optional(),
          businessAddress: z.string().optional(),
        }),
      }),
    )
    .mutation(async ({ input }) => {
      try {
        const success = await emailService.sendBookingConfirmation(
          input.customerEmail,
          input.customerName,
          input.bookingDetails,
        );

        return { success, message: success ? "Email sent successfully" : "Failed to send email" };
      } catch (error) {
        console.error("Error sending booking confirmation email:", error);
        return { success: false, message: "Error sending email" };
      }
    }),

  // Send booking notification email to business
  sendBookingNotificationEmail: protectedProcedure
    .input(
      z.object({
        businessEmail: z.string().email(),
        businessName: z.string(),
        bookingDetails: z.object({
          customerName: z.string(),
          customerEmail: z.string().email(),
          customerPhone: z.string(),
          serviceName: z.string(),
          date: z.string(),
          time: z.string(),
          notes: z.string().optional(),
        }),
      }),
    )
    .mutation(async ({ input }) => {
      try {
        const success = await emailService.sendBookingNotification(
          input.businessEmail,
          input.businessName,
          input.bookingDetails,
        );

        return { success, message: success ? "Notification sent successfully" : "Failed to send notification" };
      } catch (error) {
        console.error("Error sending booking notification email:", error);
        return { success: false, message: "Error sending notification" };
      }
    }),

  // Send booking reminder email
  sendBookingReminderEmail: protectedProcedure
    .input(
      z.object({
        customerEmail: z.string().email(),
        customerName: z.string(),
        bookingDetails: z.object({
          serviceName: z.string(),
          date: z.string(),
          time: z.string(),
          businessName: z.string(),
          businessPhone: z.string().optional(),
        }),
      }),
    )
    .mutation(async ({ input }) => {
      try {
        const success = await emailService.sendBookingReminder(
          input.customerEmail,
          input.customerName,
          input.bookingDetails,
        );

        return { success, message: success ? "Reminder sent successfully" : "Failed to send reminder" };
      } catch (error) {
        console.error("Error sending booking reminder email:", error);
        return { success: false, message: "Error sending reminder" };
      }
    }),

  // Send booking cancellation email
  sendBookingCancellationEmail: protectedProcedure
    .input(
      z.object({
        customerEmail: z.string().email(),
        customerName: z.string(),
        bookingDetails: z.object({
          serviceName: z.string(),
          date: z.string(),
          time: z.string(),
          businessName: z.string(),
        }),
      }),
    )
    .mutation(async ({ input }) => {
      try {
        const success = await emailService.sendBookingCancellation(
          input.customerEmail,
          input.customerName,
          input.bookingDetails,
        );

        return { success, message: success ? "Cancellation notice sent successfully" : "Failed to send cancellation notice" };
      } catch (error) {
        console.error("Error sending booking cancellation email:", error);
        return { success: false, message: "Error sending cancellation notice" };
      }
    }),

  // Send booking confirmation SMS
  sendBookingConfirmationSMS: protectedProcedure
    .input(
      z.object({
        customerPhone: z.string(),
        customerName: z.string(),
        bookingDetails: z.object({
          serviceName: z.string(),
          date: z.string(),
          time: z.string(),
          businessName: z.string(),
        }),
      }),
    )
    .mutation(async ({ input }) => {
      try {
        const formattedPhone = smsService.formatPhoneNumber(input.customerPhone);
        
        if (!smsService.isValidPhoneNumber(formattedPhone)) {
          return { success: false, message: "Invalid phone number" };
        }

        const success = await smsService.sendBookingConfirmation(
          formattedPhone,
          input.customerName,
          input.bookingDetails,
        );

        return { success, message: success ? "SMS sent successfully" : "Failed to send SMS" };
      } catch (error) {
        console.error("Error sending booking confirmation SMS:", error);
        return { success: false, message: "Error sending SMS" };
      }
    }),

  // Send booking reminder SMS
  sendBookingReminderSMS: protectedProcedure
    .input(
      z.object({
        customerPhone: z.string(),
        customerName: z.string(),
        bookingDetails: z.object({
          serviceName: z.string(),
          date: z.string(),
          time: z.string(),
          businessName: z.string(),
        }),
      }),
    )
    .mutation(async ({ input }) => {
      try {
        const formattedPhone = smsService.formatPhoneNumber(input.customerPhone);
        
        if (!smsService.isValidPhoneNumber(formattedPhone)) {
          return { success: false, message: "Invalid phone number" };
        }

        const success = await smsService.sendBookingReminder(
          formattedPhone,
          input.customerName,
          input.bookingDetails,
        );

        return { success, message: success ? "Reminder SMS sent successfully" : "Failed to send reminder SMS" };
      } catch (error) {
        console.error("Error sending booking reminder SMS:", error);
        return { success: false, message: "Error sending reminder SMS" };
      }
    }),

  // Send booking cancellation SMS
  sendBookingCancellationSMS: protectedProcedure
    .input(
      z.object({
        customerPhone: z.string(),
        customerName: z.string(),
        bookingDetails: z.object({
          serviceName: z.string(),
          date: z.string(),
          time: z.string(),
          businessName: z.string(),
        }),
      }),
    )
    .mutation(async ({ input }) => {
      try {
        const formattedPhone = smsService.formatPhoneNumber(input.customerPhone);
        
        if (!smsService.isValidPhoneNumber(formattedPhone)) {
          return { success: false, message: "Invalid phone number" };
        }

        const success = await smsService.sendBookingCancellation(
          formattedPhone,
          input.customerName,
          input.bookingDetails,
        );

        return { success, message: success ? "Cancellation SMS sent successfully" : "Failed to send cancellation SMS" };
      } catch (error) {
        console.error("Error sending booking cancellation SMS:", error);
        return { success: false, message: "Error sending cancellation SMS" };
      }
    }),

  // Test email functionality
  testEmail: protectedProcedure
    .input(
      z.object({
        email: z.string().email(),
        subject: z.string(),
        message: z.string(),
      }),
    )
    .mutation(async ({ input }) => {
      try {
        const success = await emailService.sendEmail({
          to: input.email,
          subject: input.subject,
          html: `<p>${input.message}</p>`,
          text: input.message,
        });

        return { success, message: success ? "Test email sent successfully" : "Failed to send test email" };
      } catch (error) {
        console.error("Error sending test email:", error);
        return { success: false, message: "Error sending test email" };
      }
    }),

  // Test SMS functionality
  testSMS: protectedProcedure
    .input(
      z.object({
        phone: z.string(),
        message: z.string(),
      }),
    )
    .mutation(async ({ input }) => {
      try {
        const formattedPhone = smsService.formatPhoneNumber(input.phone);
        
        if (!smsService.isValidPhoneNumber(formattedPhone)) {
          return { success: false, message: "Invalid phone number" };
        }

        const success = await smsService.sendSMS({
          to: formattedPhone,
          message: input.message,
        });

        return { success, message: success ? "Test SMS sent successfully" : "Failed to send test SMS" };
      } catch (error) {
        console.error("Error sending test SMS:", error);
        return { success: false, message: "Error sending test SMS" };
      }
    }),
});
