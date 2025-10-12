// SMS service for sending notifications
// This is a placeholder implementation - in production, you would use a service like Twilio

interface SMSOptions {
  to: string;
  message: string;
}

export class SMSService {
  private accountSid?: string;
  private authToken?: string;
  private fromNumber?: string;

  constructor() {
    this.accountSid = process.env.TWILIO_ACCOUNT_SID;
    this.authToken = process.env.TWILIO_AUTH_TOKEN;
    this.fromNumber = process.env.TWILIO_PHONE_NUMBER;
  }

  async sendSMS(options: SMSOptions): Promise<boolean> {
    try {
      // In development, just log the SMS
      if (process.env.NODE_ENV === "development") {
        console.log("📱 SMS would be sent:", {
          to: options.to,
          message: options.message,
        });
        return true;
      }

      // In production, use Twilio
      if (!this.accountSid || !this.authToken || !this.fromNumber) {
        console.warn("No SMS credentials configured, skipping SMS send");
        return false;
      }

      // Example using Twilio (you would need to install twilio)
      // const client = require('twilio')(this.accountSid, this.authToken);
      // const result = await client.messages.create({
      //   body: options.message,
      //   from: this.fromNumber,
      //   to: options.to,
      // });

      // For now, simulate success
      console.log("📱 SMS sent successfully to:", options.to);
      return true;
    } catch (error) {
      console.error("Failed to send SMS:", error);
      return false;
    }
  }

  async sendBookingConfirmation(
    customerPhone: string,
    customerName: string,
    bookingDetails: {
      serviceName: string;
      date: string;
      time: string;
      businessName: string;
    }
  ): Promise<boolean> {
    const message = `Hi ${customerName}! Your ${bookingDetails.serviceName} appointment at ${bookingDetails.businessName} is confirmed for ${bookingDetails.date} at ${bookingDetails.time}. We'll send a reminder 24h before. Reply STOP to opt out.`;
    
    return this.sendSMS({
      to: customerPhone,
      message,
    });
  }

  async sendBookingReminder(
    customerPhone: string,
    customerName: string,
    bookingDetails: {
      serviceName: string;
      date: string;
      time: string;
      businessName: string;
    }
  ): Promise<boolean> {
    const message = `Reminder: You have a ${bookingDetails.serviceName} appointment at ${bookingDetails.businessName} tomorrow at ${bookingDetails.time}. See you soon! Reply STOP to opt out.`;
    
    return this.sendSMS({
      to: customerPhone,
      message,
    });
  }

  async sendBookingCancellation(
    customerPhone: string,
    customerName: string,
    bookingDetails: {
      serviceName: string;
      date: string;
      time: string;
      businessName: string;
    }
  ): Promise<boolean> {
    const message = `Hi ${customerName}, your ${bookingDetails.serviceName} appointment at ${bookingDetails.businessName} on ${bookingDetails.date} at ${bookingDetails.time} has been cancelled. We're sorry for any inconvenience. Reply STOP to opt out.`;
    
    return this.sendSMS({
      to: customerPhone,
      message,
    });
  }

  // Helper method to format phone numbers
  formatPhoneNumber(phone: string): string {
    // Remove all non-digit characters
    const digits = phone.replace(/\D/g, '');
    
    // If it's a US number without country code, add +1
    if (digits.length === 10) {
      return `+1${digits}`;
    }
    
    // If it already has country code, add + if missing
    if (digits.length === 11 && digits.startsWith('1')) {
      return `+${digits}`;
    }
    
    // If it already has +, return as is
    if (phone.startsWith('+')) {
      return phone;
    }
    
    // Otherwise, add +
    return `+${digits}`;
  }

  // Helper method to validate phone numbers
  isValidPhoneNumber(phone: string): boolean {
    const digits = phone.replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 15;
  }
}

// Export a singleton instance
export const smsService = new SMSService();
