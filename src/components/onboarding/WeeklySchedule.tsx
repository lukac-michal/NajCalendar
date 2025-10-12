"use client";

interface AvailabilityRule {
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
  breakStartTime?: string;
  breakEndTime?: string;
}

interface WeeklyScheduleProps {
  availability: AvailabilityRule[];
  className?: string;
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

export function WeeklySchedule({ availability, className = "" }: WeeklyScheduleProps) {
  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const getDayRule = (dayOfWeek: number) => {
    return availability.find(rule => rule.dayOfWeek === dayOfWeek);
  };

  return (
    <div className={`bg-white rounded-lg border border-gray-200 p-4 ${className}`}>
      <h3 className="text-lg font-medium text-gray-900 mb-4">Your Schedule</h3>
      
      <div className="space-y-3">
        {daysOfWeek.map(day => {
          const rule = getDayRule(day.value);
          const isAvailable = rule?.isAvailable || false;
          
          return (
            <div key={day.value} className="flex items-center justify-between py-2">
              <div className="flex items-center">
                <div className={`w-3 h-3 rounded-full mr-3 ${
                  isAvailable ? 'bg-green-500' : 'bg-gray-300'
                }`} />
                <span className="font-medium text-gray-900 min-w-[80px]">
                  {day.short}
                </span>
              </div>
              
              <div className="text-sm text-gray-600">
                {isAvailable ? (
                  <div className="text-right">
                    <div>{formatTime(rule.startTime)} - {formatTime(rule.endTime)}</div>
                    {rule.breakStartTime && rule.breakEndTime && (
                      <div className="text-xs text-gray-500">
                        Break: {formatTime(rule.breakStartTime)} - {formatTime(rule.breakEndTime)}
                      </div>
                    )}
                  </div>
                ) : (
                  <span className="text-gray-400">Closed</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="text-sm text-gray-600">
          <span className="font-medium">
            {availability.filter(rule => rule.isAvailable).length}
          </span> days available per week
        </div>
      </div>
    </div>
  );
}
