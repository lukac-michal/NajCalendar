"use client";

import { useState, useEffect } from "react";

interface TimeSlot {
  time: string;
  available: boolean;
  staffId?: string;
  staffName?: string;
}

interface TimeSlotPickerProps {
  selectedDate: Date | null;
  selectedTime: string | null;
  onSelectTime: (time: string) => void;
  serviceDuration?: number; // in minutes
  className?: string;
}

export function TimeSlotPicker({ 
  selectedDate, 
  selectedTime, 
  onSelectTime, 
  serviceDuration = 60,
  className = "" 
}: TimeSlotPickerProps) {
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Generate time slots for the selected date
  useEffect(() => {
    if (!selectedDate) {
      setTimeSlots([]);
      return;
    }

    setIsLoading(true);
    
    // Simulate API call to get available time slots
    // In real implementation, this would call the tRPC endpoint
    const generateTimeSlots = () => {
      const slots: TimeSlot[] = [];
      const startHour = 9; // 9 AM
      const endHour = 17; // 5 PM
      
      for (let hour = startHour; hour < endHour; hour++) {
        for (let minute = 0; minute < 60; minute += 30) { // 30-minute intervals
          const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
          
          // Simulate availability (random for demo)
          const available = Math.random() > 0.3; // 70% availability
          
          slots.push({
            time: timeString,
            available,
            staffId: available ? 'staff-1' : undefined,
            staffName: available ? 'Sarah Johnson' : undefined,
          });
        }
      }
      
      return slots;
    };

    // Simulate loading delay
    setTimeout(() => {
      setTimeSlots(generateTimeSlots());
      setIsLoading(false);
    }, 500);
  }, [selectedDate]);

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const getTimeSlotStatus = (slot: TimeSlot) => {
    if (!slot.available) return 'unavailable';
    if (selectedTime === slot.time) return 'selected';
    return 'available';
  };

  if (!selectedDate) {
    return (
      <div className={`text-center py-8 ${className}`}>
        <div className="w-12 h-12 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center">
          <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p className="text-gray-600">Select a date to see available times</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className={`${className}`}>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Available Times for {selectedDate.toLocaleDateString('en-US', { 
            weekday: 'long', 
            month: 'long', 
            day: 'numeric' 
          })}
        </h3>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="h-10 bg-gray-200 rounded animate-pulse"></div>
          ))}
        </div>
        <p className="text-sm text-gray-500 mt-3">Loading available times...</p>
      </div>
    );
  }

  const availableSlots = timeSlots.filter(slot => slot.available);
  const unavailableSlots = timeSlots.filter(slot => !slot.available);

  return (
    <div className={`space-y-4 ${className}`}>
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Available Times
        </h3>
        <p className="text-sm text-gray-600">
          {selectedDate.toLocaleDateString('en-US', { 
            weekday: 'long', 
            month: 'long', 
            day: 'numeric' 
          })} • {serviceDuration} minute appointment
        </p>
      </div>

      {availableSlots.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-12 h-12 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h4 className="font-medium text-gray-900 mb-1">No Available Times</h4>
          <p className="text-sm text-gray-600">
            This date is fully booked. Please try another date.
          </p>
        </div>
      ) : (
        <>
          {/* Available Time Slots */}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
            {availableSlots.map((slot) => {
              const status = getTimeSlotStatus(slot);
              return (
                <button
                  key={slot.time}
                  onClick={() => onSelectTime(slot.time)}
                  className={`
                    p-2 text-sm font-medium rounded-md border transition-colors
                    ${status === 'selected'
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-900 border-gray-300 hover:border-blue-500 hover:bg-blue-50'
                    }
                  `}
                >
                  {formatTime(slot.time)}
                </button>
              );
            })}
          </div>

          {/* Unavailable Time Slots (for reference) */}
          {unavailableSlots.length > 0 && (
            <div className="mt-6">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Unavailable Times</h4>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                {unavailableSlots.slice(0, 8).map((slot) => (
                  <div
                    key={slot.time}
                    className="p-2 text-sm text-gray-400 bg-gray-100 rounded-md border border-gray-200"
                  >
                    {formatTime(slot.time)}
                  </div>
                ))}
                {unavailableSlots.length > 8 && (
                  <div className="p-2 text-sm text-gray-400 bg-gray-100 rounded-md border border-gray-200">
                    +{unavailableSlots.length - 8} more
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Selected Time Summary */}
          {selectedTime && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-blue-900">Selected Time</h4>
                  <p className="text-sm text-blue-700">
                    {formatTime(selectedTime)} • {serviceDuration} minutes
                  </p>
                </div>
                <button
                  onClick={() => onSelectTime('')}
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  Change
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
