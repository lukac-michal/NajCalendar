"use client";

interface BusinessHeaderProps {
  business: {
    name: string;
    description?: string;
    industry?: string;
    avatarUrl?: string;
    locations?: Array<{
      name: string;
      address?: string;
      city?: string;
      state?: string;
    }>;
  };
  className?: string;
}

export function BusinessHeader({ business, className = "" }: BusinessHeaderProps) {
  const primaryLocation = business.locations?.[0];

  return (
    <div className={`bg-white border-b border-gray-200 ${className}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-start space-x-6">
          {/* Business Avatar */}
          <div className="flex-shrink-0">
            {business.avatarUrl ? (
              <img
                src={business.avatarUrl}
                alt={business.name}
                className="w-20 h-20 rounded-lg object-cover"
              />
            ) : (
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-2xl font-bold text-white">
                  {business.name.charAt(0).toUpperCase()}
                </span>
              </div>
            )}
          </div>

          {/* Business Info */}
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              {business.name}
            </h1>
            
            {business.industry && (
              <div className="mb-3">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {business.industry}
                </span>
              </div>
            )}

            {business.description && (
              <p className="text-gray-600 mb-4 leading-relaxed">
                {business.description}
              </p>
            )}

            {/* Location Info */}
            {primaryLocation && (
              <div className="flex items-center text-sm text-gray-500">
                <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>
                  {primaryLocation.name}
                  {primaryLocation.address && (
                    <span className="ml-1">
                      • {primaryLocation.address}
                      {primaryLocation.city && primaryLocation.state && (
                        <span>, {primaryLocation.city}, {primaryLocation.state}</span>
                      )}
                    </span>
                  )}
                </span>
              </div>
            )}
          </div>

          {/* Trust Indicators */}
          <div className="flex-shrink-0 text-right">
            <div className="flex items-center justify-end mb-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-4 h-4 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="ml-2 text-sm text-gray-600">4.9 (127 reviews)</span>
            </div>
            <div className="text-sm text-gray-500">
              <div className="flex items-center justify-end">
                <svg className="w-4 h-4 mr-1 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Usually responds in 2 hours
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
