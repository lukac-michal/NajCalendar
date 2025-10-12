"use client";

import { useState } from "react";

interface AvailabilityRule {
  dayOfWeek: number; // 0-6, Sunday = 0
  startTime: string; // "09:00"
  endTime: string; // "17:00"
  isAvailable: boolean;
  breakStartTime?: string;
  breakEndTime?: string;
}

interface AvailabilityBuilderProps {
  onSave: (availability: AvailabilityRule[]) => void;
  onSkip?: () => void;
  initialAvailability?: AvailabilityRule[];
}

const daysOfWeek = [
  { value: 0, label: "Sunday", short: "Sun" },
  { value: 1, label: "Monday", short: "Mon" },
  { value: 2, label: "Tuesday", short: "Tue" },
  { value: 3, label: "Wednesday", short: "Wed" },
  { value: 4, label: "Thursday", short: "Thu" },
  { value: 5, label: "Friday", short: "Fri" },
  { value: 6, label: "Saturday", short: "Sat" },
];

const timeSlots = [
  "06:00", "06:30", "07:00", "07:30", "08:00", "08:30", "09:00", "09:30",
  "10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "13:00", "13:30",
  "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
  "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30",
  "22:00", "22:30", "23:00", "23:30",
];

const quickPresets = [
  {
    name: "9 to 5",
    availability: daysOfWeek.slice(1, 6).map(day => ({
      dayOfWeek: day.value,
      startTime: "09:00",
      endTime: "17:00",
      isAvailable: true,
    })),
  },
  {
    name: "10 to 6",
    availability: daysOfWeek.slice(1, 6).map(day => ({
      dayOfWeek: day.value,
      startTime: "10:00",
      endTime: "18:00",
      isAvailable: true,
    })),
  },
  {
    name: "8 to 4",
    availability: daysOfWeek.slice(1, 6).map(day => ({
      dayOfWeek: day.value,
      startTime: "08:00",
      endTime: "16:00",
      isAvailable: true,
    })),
  },
  {
    name: "Weekends Only",
    availability: [daysOfWeek[0], daysOfWeek[6]].map(day => ({
      dayOfWeek: day.value,
      startTime: "10:00",
      endTime: "16:00",
      isAvailable: true,
    })),
  },
];

export function AvailabilityBuilder({ onSave, onSkip, initialAvailability }: AvailabilityBuilderProps) {
  const [availability, setAvailability] = useState<AvailabilityRule[]>(
    initialAvailability || daysOfWeek.map(day => ({
      dayOfWeek: day.value,
      startTime: "09:00",
      endTime: "17:00",
      isAvailable: day.value >= 1 && day.value <= 5, // Monday to Friday
    }))
  );

  const [showBreakTime, setShowBreakTime] = useState<Record<number, boolean>>({});

  const updateAvailability = (dayOfWeek: number, updates: Partial<AvailabilityRule>) => {
    setAvailability(prev => 
      prev.map(rule => 
        rule.dayOfWeek === dayOfWeek 
          ? { ...rule, ...updates }
          : rule
      )
    );
  };

  const applyPreset = (preset: typeof quickPresets[0]) => {
    const newAvailability = daysOfWeek.map(day => {
      const presetDay = preset.availability.find(p => p.dayOfWeek === day.value);
      return presetDay || {
        dayOfWeek: day.value,
        startTime: "09:00",
        endTime: "17:00",
        isAvailable: false,
      };
    });
    setAvailability(newAvailability);
  };

  const copyToAllDays = (sourceDay: number) => {
    const sourceRule = availability.find(rule => rule.dayOfWeek === sourceDay);
    if (sourceRule) {
      const newAvailability = availability.map(rule => ({
        ...rule,
        startTime: sourceRule.startTime,
        endTime: sourceRule.endTime,
        isAvailable: sourceRule.isAvailable,
        breakStartTime: sourceRule.breakStartTime,
        breakEndTime: sourceRule.breakEndTime,
      }));
      setAvailability(newAvailability);
    }
  };

  const handleSave = () => {
    onSave(availability);
  };

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Set Your Availability</h2>
        <p className="text-gray-600">
          Choose when you're available to accept bookings. You can change this later.
        </p>
      </div>

      {/* Quick Presets */}
      <div className="mb-8">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Presets</h3>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {quickPresets.map((preset, index) => (
            <button
              key={index}
              type="button"
              onClick={() => applyPreset(preset)}
              className="card text-left hover:bg-gray-50 transition-colors"
            >
              <h4 className="font-medium text-gray-900 mb-1">{preset.name}</h4>
              <p className="text-sm text-gray-600">
                {preset.availability.length} days • {formatTime(preset.availability[0]?.startTime || "09:00")} - {formatTime(preset.availability[0]?.endTime || "17:00")}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Weekly Schedule */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-gray-900">Weekly Schedule</h3>
        
        {daysOfWeek.map(day => {
          const dayRule = availability.find(rule => rule.dayOfWeek === day.value);
          if (!dayRule) return null;

          return (
            <div key={day.value} className="card">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={dayRule.isAvailable}
                    onChange={(e) => updateAvailability(day.value, { isAvailable: e.target.checked })}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mr-3"
                  />
                  <h4 className="font-medium text-gray-900">{day.label}</h4>
                </div>
                
                {dayRule.isAvailable && (
                  <button
                    type="button"
                    onClick={() => copyToAllDays(day.value)}
                    className="text-sm text-blue-600 hover:text-blue-700"
                  >
                    Copy to all days
                  </button>
                )}
              </div>

              {dayRule.isAvailable && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Start Time
                    </label>
                    <select
                      value={dayRule.startTime}
                      onChange={(e) => updateAvailability(day.value, { startTime: e.target.value })}
                      className="input-field"
                    >
                      {timeSlots.map(time => (
                        <option key={time} value={time}>
                          {formatTime(time)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      End Time
                    </label>
                    <select
                      value={dayRule.endTime}
                      onChange={(e) => updateAvailability(day.value, { endTime: e.target.value })}
                      className="input-field"
                    >
                      {timeSlots.map(time => (
                        <option key={time} value={time}>
                          {formatTime(time)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {dayRule.isAvailable && (
                <div className="mt-4">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-gray-700">
                      Break Time (Optional)
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowBreakTime(prev => ({ ...prev, [day.value]: !prev[day.value] }))}
                      className="text-sm text-blue-600 hover:text-blue-700"
                    >
                      {showBreakTime[day.value] ? 'Hide' : 'Add break'}
                    </button>
                  </div>

                  {showBreakTime[day.value] && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Break Start
                        </label>
                        <select
                          value={dayRule.breakStartTime || ""}
                          onChange={(e) => updateAvailability(day.value, { breakStartTime: e.target.value || undefined })}
                          className="input-field"
                        >
                          <option value="">No break</option>
                          {timeSlots.map(time => (
                            <option key={time} value={time}>
                              {formatTime(time)}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Break End
                        </label>
                        <select
                          value={dayRule.breakEndTime || ""}
                          onChange={(e) => updateAvailability(day.value, { breakEndTime: e.target.value || undefined })}
                          className="input-field"
                          disabled={!dayRule.breakStartTime}
                        >
                          <option value="">No break</option>
                          {timeSlots.map(time => (
                            <option key={time} value={time}>
                              {formatTime(time)}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-medium text-gray-900 mb-2">Schedule Summary</h4>
        <div className="text-sm text-gray-600">
          {availability.filter(rule => rule.isAvailable).length} days available per week
          {availability.filter(rule => rule.isAvailable).length > 0 && (
            <span className="ml-2">
              • {formatTime(availability.find(rule => rule.isAvailable)?.startTime || "09:00")} - {formatTime(availability.find(rule => rule.isAvailable)?.endTime || "17:00")}
            </span>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center pt-6">
        {onSkip && (
          <button
            type="button"
            onClick={onSkip}
            className="btn-secondary"
          >
            Skip for now
          </button>
        )}
        
        <button
          type="button"
          onClick={handleSave}
          className="btn-primary ml-auto"
        >
          Save Availability
        </button>
      </div>
    </div>
  );
}
