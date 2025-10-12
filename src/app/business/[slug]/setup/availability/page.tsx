"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { AvailabilityBuilder } from "@/components/onboarding/AvailabilityBuilder";
import { WeeklySchedule } from "@/components/onboarding/WeeklySchedule";

interface AvailabilityRule {
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
  breakStartTime?: string;
  breakEndTime?: string;
}

export default function AvailabilitySetupPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;
  const [isLoading, setIsLoading] = useState(false);
  const [availability, setAvailability] = useState<AvailabilityRule[]>([]);

  const handleAvailabilitySave = (newAvailability: AvailabilityRule[]) => {
    setAvailability(newAvailability);
    setIsLoading(true);
    
    // TODO: Save availability to database
    // For now, simulate success and move to completion
    setTimeout(() => {
      router.push(`/business/${slug}/setup/complete`);
    }, 1000);
  };

  const handleSkip = () => {
    setIsLoading(true);
    // Move to completion page
    router.push(`/business/${slug}/setup/complete`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Setting up your availability...</p>
        </div>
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
              <div className="w-8 h-0.5 bg-green-500"></div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-medium">
                  ✓
                </div>
                <span className="ml-2 text-sm font-medium text-gray-500">Services</span>
              </div>
              <div className="w-8 h-0.5 bg-blue-600"></div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                  4
                </div>
                <span className="ml-2 text-sm font-medium text-gray-900">Availability</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <AvailabilityBuilder
              onSave={handleAvailabilitySave}
              onSkip={handleSkip}
            />
          </div>

          {/* Preview Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <WeeklySchedule availability={availability} />
              
              {/* Tips */}
              <div className="mt-6 card">
                <h4 className="font-medium text-gray-900 mb-3">💡 Tips</h4>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• Set realistic hours you can consistently work</li>
                  <li>• Add buffer time between appointments</li>
                  <li>• You can always adjust this later</li>
                  <li>• Consider your peak business hours</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
