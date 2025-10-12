// Email service for sending notifications
// This is a placeholder implementation - in production, you would use a service like Resend, SendGrid, or AWS SES

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
  from?: string;
}

interface EmailTemplate {
  subject: string;
  html: string;
  text: string;
}

export class EmailService {
  private fromEmail: string;
  private apiKey?: string;

  constructor() {
    this.fromEmail = process.env.EMAIL_FROM || "noreply@najcalendar.com";
    this.apiKey = process.env.RESEND_API_KEY;
  }

  async sendEmail(options: EmailOptions): Promise<boolean> {
    try {
      // In development, just log the email
      if (process.env.NODE_ENV === "development") {
        console.log("📧 Email would be sent:", {
          to: options.to,
          subject: options.subject,
          from: options.from || this.fromEmail,
        });
        return true;
      }

      // In production, use a real email service
      if (!this.apiKey) {
        console.warn("No email API key configured, skipping email send");
        return false;
      }

      // Example using Resend (you would need to install @resend/react)
      // const resend = new Resend(this.apiKey);
      // const result = await resend.emails.send({
      //   from: options.from || this.fromEmail,
      //   to: options.to,
      //   subject: options.subject,
      //   html: options.html,
      //   text: options.text,
      // });

      // For now, simulate success
      console.log("📧 Email sent successfully to:", options.to);
      return true;
    } catch (error) {
      console.error("Failed to send email:", error);
      return false;
    }
  }

  async sendBookingConfirmation(
    customerEmail: string,
    customerName: string,
    bookingDetails: {
      serviceName: string;
      date: string;
      time: string;
      businessName: string;
      businessPhone?: string;
      businessAddress?: string;
    }
  ): Promise<boolean> {
    const template = this.getBookingConfirmationTemplate(customerName, bookingDetails);
    
    return this.sendEmail({
      to: customerEmail,
      subject: template.subject,
      html: template.html,
      text: template.text,
    });
  }

  async sendBookingNotification(
    businessEmail: string,
    businessName: string,
    bookingDetails: {
      customerName: string;
      customerEmail: string;
      customerPhone: string;
      serviceName: string;
      date: string;
      time: string;
      notes?: string;
    }
  ): Promise<boolean> {
    const template = this.getBookingNotificationTemplate(businessName, bookingDetails);
    
    return this.sendEmail({
      to: businessEmail,
      subject: template.subject,
      html: template.html,
      text: template.text,
    });
  }

  async sendBookingReminder(
    customerEmail: string,
    customerName: string,
    bookingDetails: {
      serviceName: string;
      date: string;
      time: string;
      businessName: string;
      businessPhone?: string;
    }
  ): Promise<boolean> {
    const template = this.getBookingReminderTemplate(customerName, bookingDetails);
    
    return this.sendEmail({
      to: customerEmail,
      subject: template.subject,
      html: template.html,
      text: template.text,
    });
  }

  async sendBookingCancellation(
    customerEmail: string,
    customerName: string,
    bookingDetails: {
      serviceName: string;
      date: string;
      time: string;
      businessName: string;
    }
  ): Promise<boolean> {
    const template = this.getBookingCancellationTemplate(customerName, bookingDetails);
    
    return this.sendEmail({
      to: customerEmail,
      subject: template.subject,
      html: template.html,
      text: template.text,
    });
  }

  private getBookingConfirmationTemplate(
    customerName: string,
    bookingDetails: any
  ): EmailTemplate {
    const subject = `Booking Confirmed - ${bookingDetails.serviceName} at ${bookingDetails.businessName}`;
    
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Booking Confirmed</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #3B82F6; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
            .booking-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
            .detail-row { display: flex; justify-content: space-between; margin: 10px 0; }
            .detail-label { font-weight: bold; color: #6b7280; }
            .detail-value { color: #111827; }
            .button { display: inline-block; background: #3B82F6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
            .footer { text-align: center; color: #6b7280; font-size: 14px; margin-top: 30px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🎉 Booking Confirmed!</h1>
            </div>
            <div class="content">
              <p>Hi ${customerName},</p>
              <p>Your appointment has been successfully booked. Here are the details:</p>
              
              <div class="booking-details">
                <div class="detail-row">
                  <span class="detail-label">Service:</span>
                  <span class="detail-value">${bookingDetails.serviceName}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Date:</span>
                  <span class="detail-value">${bookingDetails.date}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Time:</span>
                  <span class="detail-value">${bookingDetails.time}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Business:</span>
                  <span class="detail-value">${bookingDetails.businessName}</span>
                </div>
                ${bookingDetails.businessPhone ? `
                <div class="detail-row">
                  <span class="detail-label">Phone:</span>
                  <span class="detail-value">${bookingDetails.businessPhone}</span>
                </div>
                ` : ''}
                ${bookingDetails.businessAddress ? `
                <div class="detail-row">
                  <span class="detail-label">Address:</span>
                  <span class="detail-value">${bookingDetails.businessAddress}</span>
                </div>
                ` : ''}
              </div>
              
              <p>We'll send you a reminder 24 hours before your appointment.</p>
              <p>If you need to reschedule or cancel, please contact us at least 24 hours in advance.</p>
              
              <div class="footer">
                <p>Thank you for choosing ${bookingDetails.businessName}!</p>
                <p>This email was sent by NajCalendar</p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `;

    const text = `
Booking Confirmed!

Hi ${customerName},

Your appointment has been successfully booked. Here are the details:

Service: ${bookingDetails.serviceName}
Date: ${bookingDetails.date}
Time: ${bookingDetails.time}
Business: ${bookingDetails.businessName}
${bookingDetails.businessPhone ? `Phone: ${bookingDetails.businessPhone}` : ''}
${bookingDetails.businessAddress ? `Address: ${bookingDetails.businessAddress}` : ''}

We'll send you a reminder 24 hours before your appointment.

If you need to reschedule or cancel, please contact us at least 24 hours in advance.

Thank you for choosing ${bookingDetails.businessName}!

This email was sent by NajCalendar
    `;

    return { subject, html, text };
  }

  private getBookingNotificationTemplate(
    businessName: string,
    bookingDetails: any
  ): EmailTemplate {
    const subject = `New Booking - ${bookingDetails.serviceName} - ${bookingDetails.customerName}`;
    
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>New Booking</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #10B981; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
            .booking-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
            .detail-row { display: flex; justify-content: space-between; margin: 10px 0; }
            .detail-label { font-weight: bold; color: #6b7280; }
            .detail-value { color: #111827; }
            .button { display: inline-block; background: #3B82F6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
            .footer { text-align: center; color: #6b7280; font-size: 14px; margin-top: 30px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>📅 New Booking Received!</h1>
            </div>
            <div class="content">
              <p>Hi ${businessName},</p>
              <p>You have received a new booking. Here are the details:</p>
              
              <div class="booking-details">
                <div class="detail-row">
                  <span class="detail-label">Customer:</span>
                  <span class="detail-value">${bookingDetails.customerName}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Email:</span>
                  <span class="detail-value">${bookingDetails.customerEmail}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Phone:</span>
                  <span class="detail-value">${bookingDetails.customerPhone}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Service:</span>
                  <span class="detail-value">${bookingDetails.serviceName}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Date:</span>
                  <span class="detail-value">${bookingDetails.date}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Time:</span>
                  <span class="detail-value">${bookingDetails.time}</span>
                </div>
                ${bookingDetails.notes ? `
                <div class="detail-row">
                  <span class="detail-label">Notes:</span>
                  <span class="detail-value">${bookingDetails.notes}</span>
                </div>
                ` : ''}
              </div>
              
              <p>You can manage this booking in your dashboard.</p>
              
              <div class="footer">
                <p>This notification was sent by NajCalendar</p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `;

    const text = `
New Booking Received!

Hi ${businessName},

You have received a new booking. Here are the details:

Customer: ${bookingDetails.customerName}
Email: ${bookingDetails.customerEmail}
Phone: ${bookingDetails.customerPhone}
Service: ${bookingDetails.serviceName}
Date: ${bookingDetails.date}
Time: ${bookingDetails.time}
${bookingDetails.notes ? `Notes: ${bookingDetails.notes}` : ''}

You can manage this booking in your dashboard.

This notification was sent by NajCalendar
    `;

    return { subject, html, text };
  }

  private getBookingReminderTemplate(
    customerName: string,
    bookingDetails: any
  ): EmailTemplate {
    const subject = `Reminder: ${bookingDetails.serviceName} tomorrow at ${bookingDetails.businessName}`;
    
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Appointment Reminder</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #F59E0B; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
            .booking-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
            .detail-row { display: flex; justify-content: space-between; margin: 10px 0; }
            .detail-label { font-weight: bold; color: #6b7280; }
            .detail-value { color: #111827; }
            .footer { text-align: center; color: #6b7280; font-size: 14px; margin-top: 30px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>⏰ Appointment Reminder</h1>
            </div>
            <div class="content">
              <p>Hi ${customerName},</p>
              <p>This is a friendly reminder about your upcoming appointment:</p>
              
              <div class="booking-details">
                <div class="detail-row">
                  <span class="detail-label">Service:</span>
                  <span class="detail-value">${bookingDetails.serviceName}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Date:</span>
                  <span class="detail-value">${bookingDetails.date}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Time:</span>
                  <span class="detail-value">${bookingDetails.time}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Business:</span>
                  <span class="detail-value">${bookingDetails.businessName}</span>
                </div>
                ${bookingDetails.businessPhone ? `
                <div class="detail-row">
                  <span class="detail-label">Phone:</span>
                  <span class="detail-value">${bookingDetails.businessPhone}</span>
                </div>
                ` : ''}
              </div>
              
              <p>We look forward to seeing you!</p>
              <p>If you need to reschedule or cancel, please contact us as soon as possible.</p>
              
              <div class="footer">
                <p>Thank you for choosing ${bookingDetails.businessName}!</p>
                <p>This reminder was sent by NajCalendar</p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `;

    const text = `
Appointment Reminder

Hi ${customerName},

This is a friendly reminder about your upcoming appointment:

Service: ${bookingDetails.serviceName}
Date: ${bookingDetails.date}
Time: ${bookingDetails.time}
Business: ${bookingDetails.businessName}
${bookingDetails.businessPhone ? `Phone: ${bookingDetails.businessPhone}` : ''}

We look forward to seeing you!

If you need to reschedule or cancel, please contact us as soon as possible.

Thank you for choosing ${bookingDetails.businessName}!

This reminder was sent by NajCalendar
    `;

    return { subject, html, text };
  }

  private getBookingCancellationTemplate(
    customerName: string,
    bookingDetails: any
  ): EmailTemplate {
    const subject = `Booking Cancelled - ${bookingDetails.serviceName} at ${bookingDetails.businessName}`;
    
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Booking Cancelled</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #EF4444; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
            .booking-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
            .detail-row { display: flex; justify-content: space-between; margin: 10px 0; }
            .detail-label { font-weight: bold; color: #6b7280; }
            .detail-value { color: #111827; }
            .footer { text-align: center; color: #6b7280; font-size: 14px; margin-top: 30px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>❌ Booking Cancelled</h1>
            </div>
            <div class="content">
              <p>Hi ${customerName},</p>
              <p>Your appointment has been cancelled. Here are the details of the cancelled booking:</p>
              
              <div class="booking-details">
                <div class="detail-row">
                  <span class="detail-label">Service:</span>
                  <span class="detail-value">${bookingDetails.serviceName}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Date:</span>
                  <span class="detail-value">${bookingDetails.date}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Time:</span>
                  <span class="detail-value">${bookingDetails.time}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Business:</span>
                  <span class="detail-value">${bookingDetails.businessName}</span>
                </div>
              </div>
              
              <p>We're sorry for any inconvenience. If you'd like to book a new appointment, please visit our booking page.</p>
              
              <div class="footer">
                <p>Thank you for your understanding.</p>
                <p>This notification was sent by NajCalendar</p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `;

    const text = `
Booking Cancelled

Hi ${customerName},

Your appointment has been cancelled. Here are the details of the cancelled booking:

Service: ${bookingDetails.serviceName}
Date: ${bookingDetails.date}
Time: ${bookingDetails.time}
Business: ${bookingDetails.businessName}

We're sorry for any inconvenience. If you'd like to book a new appointment, please visit our booking page.

Thank you for your understanding.

This notification was sent by NajCalendar
    `;

    return { subject, html, text };
  }
}

// Export a singleton instance
export const emailService = new EmailService();
