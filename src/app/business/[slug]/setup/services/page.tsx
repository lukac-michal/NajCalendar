"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { ServiceForm } from "@/components/onboarding/ServiceForm";
import { ServiceTemplates } from "@/components/onboarding/ServiceTemplates";

export default function ServicesSetupPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;
  const [isLoading, setIsLoading] = useState(false);
  const [showTemplates, setShowTemplates] = useState(true);
  const [services, setServices] = useState<any[]>([]);
  const [currentServiceIndex, setCurrentServiceIndex] = useState(0);

  const handleTemplateSelect = (template: any) => {
    setShowTemplates(false);
    // Pre-fill the form with template data
  };

  const handleServiceSuccess = (service: any) => {
    const newServices = [...services, service];
    setServices(newServices);
    
    // Ask if they want to add another service
    if (newServices.length < 5) { // Limit to 5 services for onboarding
      setCurrentServiceIndex(newServices.length);
    } else {
      // Move to next step
      setIsLoading(true);
      router.push(`/business/${slug}/setup/availability`);
    }
  };

  const handleAddAnother = () => {
    setCurrentServiceIndex(services.length);
  };

  const handleSkipTemplates = () => {
    setShowTemplates(false);
  };

  const handleSkipServices = () => {
    setIsLoading(true);
    router.push(`/business/${slug}/setup/availability`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="h-8 w-8 bg-blue-600 rounded-lg mr-3"></div>
              <h1 className="text-xl font-semibold text-gray-900">NajCalendar</h1>
            </div>
            <Link
              href="/dashboard"
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              Exit Setup
            </Link>
          </div>
        </div>
      </header>

      {/* Progress Indicator */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-center">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-medium">
                  ✓
                </div>
                <span className="ml-2 text-sm font-medium text-gray-500">Business Info</span>
              </div>
              <div className="w-8 h-0.5 bg-green-500"></div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-medium">
                  ✓
                </div>
                <span className="ml-2 text-sm font-medium text-gray-500">Location</span>
              </div>
              <div className="w-8 h-0.5 bg-blue-600"></div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                  3
                </div>
                <span className="ml-2 text-sm font-medium text-gray-900">Services</span>
              </div>
              <div className="w-8 h-0.5 bg-gray-300"></div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm font-medium">
                  4
                </div>
                <span className="ml-2 text-sm font-medium text-gray-500">Availability</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {showTemplates ? (
          <ServiceTemplates
            industry="Beauty & Wellness" // TODO: Get from business context
            onSelectTemplate={handleTemplateSelect}
            onSkip={handleSkipTemplates}
          />
        ) : (
          <div>
            {/* Services Added So Far */}
            {services.length > 0 && (
              <div className="mb-8">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Services Added ({services.length})
                </h3>
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {services.map((service, index) => (
                    <div key={index} className="card">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div
                            className="w-4 h-4 rounded-full mr-3"
                            style={{ backgroundColor: service.color }}
                          />
                          <div>
                            <h4 className="font-medium text-gray-900">{service.name}</h4>
                            <p className="text-sm text-gray-600">
                              {Math.floor(service.durationMinutes / 60)}h {service.durationMinutes % 60}m
                              {service.priceCents > 0 && ` • $${(service.priceCents / 100).toFixed(2)}`}
                            </p>
                          </div>
                        </div>
                        <div className="text-green-600 text-sm">✓</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <ServiceForm
              locationId="temp-location-id" // TODO: Get from context
              onSuccess={handleServiceSuccess}
              onAddAnother={services.length > 0 ? handleAddAnother : undefined}
              isLastService={services.length >= 4} // Limit to 5 services
            />

            {/* Skip Option */}
            {services.length === 0 && (
              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={handleSkipServices}
                  className="text-sm text-gray-500 hover:text-gray-700"
                >
                  Skip services for now
                </button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
