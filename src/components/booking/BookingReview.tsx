"use client";

interface BookingReviewProps {
  service: {
    id: string;
    name: string;
    durationMinutes: number;
    priceCents: number;
    color: string;
    description?: string;
  };
  selectedDate: Date;
  selectedTime: string;
  customerInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    notes?: string;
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
  onConfirm: () => void;
  onEdit: (step: 'service' | 'datetime' | 'customer') => void;
  className?: string;
}

export function BookingReview({ 
  service, 
  selectedDate, 
  selectedTime, 
  customerInfo, 
  business,
  onConfirm,
  onEdit,
  className = "" 
}: BookingReviewProps) {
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

  const primaryLocation = business.locations?.[0];

  return (
    <div className={`space-y-6 ${className}`}>
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Review Your Booking</h2>
        <p className="text-gray-600">
          Please review your appointment details before confirming
        </p>
      </div>

      <div className="space-y-6">
        {/* Service Details */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Service</h3>
            <button
              onClick={() => onEdit('service')}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Change
            </button>
          </div>
          <div className="flex items-start space-x-4">
            <div
              className="w-4 h-4 rounded-full mt-1"
              style={{ backgroundColor: service.color }}
            />
            <div className="flex-1">
              <h4 className="font-medium text-gray-900">{service.name}</h4>
              {service.description && (
                <p className="text-sm text-gray-600 mt-1">{service.description}</p>
              )}
              <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                <span>{formatDuration(service.durationMinutes)}</span>
                <span>{formatPrice(service.priceCents)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Date & Time */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Date & Time</h3>
            <button
              onClick={() => onEdit('datetime')}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Change
            </button>
          </div>
          <div className="space-y-2">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-gray-900">{formatDate(selectedDate)}</span>
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-gray-900">{formatTime(selectedTime)}</span>
            </div>
          </div>
        </div>

        {/* Customer Information */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Your Information</h3>
            <button
              onClick={() => onEdit('customer')}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Change
            </button>
          </div>
          <div className="space-y-2">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span className="text-gray-900">{customerInfo.firstName} {customerInfo.lastName}</span>
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="text-gray-900">{customerInfo.email}</span>
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="text-gray-900">{customerInfo.phone}</span>
            </div>
            {customerInfo.notes && (
              <div className="flex items-start">
                <svg className="w-5 h-5 text-gray-400 mr-3 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                <span className="text-gray-900">{customerInfo.notes}</span>
              </div>
            )}
          </div>
        </div>

        {/* Business Location */}
        {primaryLocation && (
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Location</h3>
            <div className="space-y-2">
              <div className="flex items-start">
                <svg className="w-5 h-5 text-gray-400 mr-3 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <div className="font-medium text-gray-900">{primaryLocation.name}</div>
                  {primaryLocation.address && (
                    <div className="text-sm text-gray-600">
                      {primaryLocation.address}
                      {primaryLocation.city && primaryLocation.state && (
                        <span>, {primaryLocation.city}, {primaryLocation.state}</span>
                      )}
                    </div>
                  )}
                  {primaryLocation.phone && (
                    <div className="text-sm text-gray-600 mt-1">
                      {primaryLocation.phone}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Cancellation Policy */}
        <div className="card bg-yellow-50 border-yellow-200">
          <div className="flex items-start">
            <svg className="w-5 h-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 18.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <div>
              <h4 className="font-medium text-yellow-900 mb-1">Cancellation Policy</h4>
              <p className="text-sm text-yellow-800">
                Please cancel or reschedule at least 24 hours in advance to avoid any fees. 
                Same-day cancellations may be subject to a cancellation fee.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Confirm Button */}
      <div className="pt-6">
        <button
          onClick={onConfirm}
          className="btn-primary w-full btn-lg"
        >
          Confirm Booking
        </button>
        <p className="text-xs text-gray-500 text-center mt-3">
          By confirming, you agree to our terms of service and cancellation policy.
        </p>
      </div>
    </div>
  );
}
