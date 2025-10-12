"use client";

interface ServiceCardProps {
  service: {
    id: string;
    name: string;
    description?: string;
    durationMinutes: number;
    priceCents: number;
    color: string;
    category?: string;
    maxParticipants: number;
    requiresApproval: boolean;
    onlineBookingEnabled: boolean;
  };
  isSelected?: boolean;
  onSelect: (service: any) => void;
  className?: string;
}

export function ServiceCard({ service, isSelected, onSelect, className = "" }: ServiceCardProps) {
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

  const formatParticipants = (max: number) => {
    if (max === 1) return "1 person";
    return `Up to ${max} people`;
  };

  return (
    <div
      className={`card cursor-pointer transition-all duration-200 hover:shadow-lg ${
        isSelected 
          ? 'ring-2 ring-blue-500 bg-blue-50 border-blue-200' 
          : 'hover:bg-gray-50'
      } ${className}`}
      onClick={() => onSelect(service)}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center">
          <div
            className="w-4 h-4 rounded-full mr-3"
            style={{ backgroundColor: service.color }}
          />
          <div>
            <h3 className="font-semibold text-gray-900">{service.name}</h3>
            {service.category && (
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded mt-1 inline-block">
                {service.category}
              </span>
            )}
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-lg font-semibold text-gray-900">
            {formatPrice(service.priceCents)}
          </div>
          <div className="text-sm text-gray-500">
            {formatDuration(service.durationMinutes)}
          </div>
        </div>
      </div>

      {service.description && (
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {service.description}
        </p>
      )}

      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>{formatParticipants(service.maxParticipants)}</span>
        
        <div className="flex items-center space-x-2">
          {service.requiresApproval && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
              Requires approval
            </span>
          )}
          
          {!service.onlineBookingEnabled && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
              Call to book
            </span>
          )}
          
          {isSelected && (
            <div className="text-blue-600 font-medium">
              ✓ Selected
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
