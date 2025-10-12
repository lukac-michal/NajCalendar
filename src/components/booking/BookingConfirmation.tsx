"use client";

import { useState } from "react";

interface BookingConfirmationProps {
  booking: {
    id: string;
    service: {
      name: string;
      durationMinutes: number;
      priceCents: number;
    };
    date: Date;
    time: string;
    customer: {
      firstName: string;
      lastName: string;
      email: string;
      phone: string;
    };
    business: {
      name: string;
      locations?: Array<{
        name: string;
        address?: string;
        city?: string;
        state?: string;
        phone?: string;
      }>;
    };
  };
  onBookAnother: () => void;
  className?: string;
}

export function BookingConfirmation({ booking, onBookAnother, className = "" }: BookingConfirmationProps) {
  const [calendarAdded, setCalendarAdded] = useState(false);

  const formatPrice = (cents: number) => {
    if (cents === 0) return "Free";
    return `$${(cents / 100).toFixed(2)}`;
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
    }
    return `${mins}m`;
  };

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const generateCalendarEvent = () => {
    const startDate = new Date(booking.date);
    const [hours, minutes] = booking.time.split(':');
    startDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    
    const endDate = new Date(startDate);
    endDate.setMinutes(endDate.getMinutes() + booking.service.durationMinutes);

    const formatDateForCalendar = (date: Date) => {
      return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };

    const event = {
      title: `${booking.service.name} - ${booking.business.name}`,
      start: formatDateForCalendar(startDate),
      end: formatDateForCalendar(endDate),
      description: `Appointment with ${booking.business.name}`,
      location: booking.business.locations?.[0]?.address || '',
    };

    const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${event.start}/${event.end}&details=${encodeURIComponent(event.description)}&location=${encodeURIComponent(event.location)}`;
    
    window.open(calendarUrl, '_blank');
    setCalendarAdded(true);
  };

  const downloadICS = () => {
    const startDate = new Date(booking.date);
    const [hours, minutes] = booking.time.split(':');
    startDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    
    const endDate = new Date(startDate);
    endDate.setMinutes(endDate.getMinutes() + booking.service.durationMinutes);

    const formatDateForICS = (date: Date) => {
      return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };

    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//NajCalendar//Booking//EN
BEGIN:VEVENT
UID:${booking.id}@najcalendar.com
DTSTAMP:${formatDateForICS(new Date())}
DTSTART:${formatDateForICS(startDate)}
DTEND:${formatDateForICS(endDate)}
SUMMARY:${booking.service.name} - ${booking.business.name}
DESCRIPTION:Appointment with ${booking.business.name}
LOCATION:${booking.business.locations?.[0]?.address || ''}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `appointment-${booking.id}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const primaryLocation = booking.business.locations?.[0];

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Success Header */}
      <div className="text-center">
        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">🎉 Booking Confirmed!</h1>
        <p className="text-lg text-gray-600 mb-4">
          Your appointment has been successfully booked
        </p>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 max-w-md mx-auto">
          <p className="text-sm text-green-800">
            <strong>Booking ID:</strong> {booking.id}
          </p>
          <p className="text-sm text-green-800 mt-1">
            A confirmation email has been sent to {booking.customer.email}
          </p>
        </div>
      </div>

      {/* Booking Details */}
      <div className="max-w-2xl mx-auto space-y-4">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Appointment Details</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Service:</span>
              <span className="font-medium text-gray-900">{booking.service.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Duration:</span>
              <span className="font-medium text-gray-900">{formatDuration(booking.service.durationMinutes)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Date:</span>
              <span className="font-medium text-gray-900">{formatDate(booking.date)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Time:</span>
              <span className="font-medium text-gray-900">{formatTime(booking.time)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Price:</span>
              <span className="font-medium text-gray-900">{formatPrice(booking.service.priceCents)}</span>
            </div>
          </div>
        </div>

        {/* Business Information */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Business Information</h3>
          <div className="space-y-2">
            <div className="font-medium text-gray-900">{booking.business.name}</div>
            {primaryLocation && (
              <>
                {primaryLocation.address && (
                  <div className="text-sm text-gray-600">
                    {primaryLocation.address}
                    {primaryLocation.city && primaryLocation.state && (
                      <span>, {primaryLocation.city}, {primaryLocation.state}</span>
                    )}
                  </div>
                )}
                {primaryLocation.phone && (
                  <div className="text-sm text-gray-600">
                    {primaryLocation.phone}
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Add to Calendar */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Add to Calendar</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={generateCalendarEvent}
              className="flex items-center justify-center space-x-2 p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="w-5 h-5 bg-blue-600 rounded"></div>
              <span className="text-sm font-medium text-gray-700">Google Calendar</span>
            </button>
            
            <button
              onClick={downloadICS}
              className="flex items-center justify-center space-x-2 p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="w-5 h-5 bg-gray-600 rounded"></div>
              <span className="text-sm font-medium text-gray-700">Download .ics</span>
            </button>
          </div>
          {calendarAdded && (
            <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-green-800">
                ✓ Calendar event opened in Google Calendar
              </p>
            </div>
          )}
        </div>

        {/* What's Next */}
        <div className="card bg-blue-50 border-blue-200">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">What's Next?</h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li className="flex items-start">
              <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
              You'll receive a confirmation email shortly
            </li>
            <li className="flex items-start">
              <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
              We'll send you a reminder 24 hours before your appointment
            </li>
            <li className="flex items-start">
              <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
              You can reschedule or cancel up to 24 hours in advance
            </li>
            <li className="flex items-start">
              <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
              Contact the business directly if you have any questions
            </li>
          </ul>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="text-center space-y-4">
        <button
          onClick={onBookAnother}
          className="btn-primary btn-lg"
        >
          Book Another Appointment
        </button>
        
        <div className="text-sm text-gray-500">
          Need to make changes? Contact {booking.business.name} directly
        </div>
      </div>
    </div>
  );
}
