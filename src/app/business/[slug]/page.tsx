"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { useSession } from "next-auth/react";
import { BusinessHeader } from "@/components/booking/BusinessHeader";
import { BookingFlow } from "@/components/booking/BookingFlow";

export default function BusinessPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const { data: session } = useSession();

  const { data: business, isLoading, error } = api.business.getBySlug.useQuery(
    { slug },
    { enabled: !!slug }
  );

  const { data: services, isLoading: servicesLoading } = api.service.getPublic.useQuery(
    { businessSlug: slug },
    { enabled: !!slug }
  );

  if (isLoading || servicesLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (error || !business) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md w-full text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Business Not Found</h1>
          <p className="text-gray-600 mb-6">The business you're looking for doesn't exist or has been disabled.</p>
          <Link href="/" className="btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  // Check if user is the business owner (show admin view)
  const isBusinessOwner = session && business.userBusinesses?.some(
    (ub: any) => ub.userId === session.user.id && ub.role === 'owner'
  );

  if (isBusinessOwner) {
    // Show admin dashboard for business owners
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-6">
              <div className="flex items-center">
                <div className="h-8 w-8 bg-blue-600 rounded-lg mr-3"></div>
                <h1 className="text-xl font-semibold text-gray-900">{business.name}</h1>
              </div>
              <div className="flex items-center space-x-4">
                <Link
                  href="/dashboard"
                  className="text-sm text-gray-500 hover:text-gray-700"
                >
                  Dashboard
                </Link>
                <Link
                  href="/api/auth/signout"
                  className="text-sm text-gray-500 hover:text-gray-700"
                >
                  Sign Out
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Admin Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Business Admin View</h2>
            <p className="text-gray-600 mb-6">
              This is your business admin view. Use the dashboard to manage your business.
            </p>
            <Link href="/dashboard" className="btn-primary">
              Go to Dashboard
            </Link>
          </div>
        </main>
      </div>
    );
  }

  // Show public booking page for customers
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
            <div className="flex items-center space-x-4">
              {session ? (
                <>
                  <Link
                    href="/dashboard"
                    className="text-sm text-gray-500 hover:text-gray-700"
                  >
                    Dashboard
                  </Link>
                  <Link
                    href="/api/auth/signout"
                    className="text-sm text-gray-500 hover:text-gray-700"
                  >
                    Sign Out
                  </Link>
                </>
              ) : (
                <Link
                  href="/api/auth/signin"
                  className="text-sm text-gray-500 hover:text-gray-700"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Business Header */}
      <BusinessHeader business={business} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {services && services.length > 0 ? (
          <BookingFlow
            business={business}
            services={services}
          />
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">No Services Available</h2>
            <p className="text-gray-600 mb-6">
              This business hasn't set up any bookable services yet. Please check back later or contact them directly.
            </p>
            <div className="flex justify-center space-x-4">
              <Link href="/" className="btn-secondary">
                Find Another Business
              </Link>
              {business.phone && (
                <a href={`tel:${business.phone}`} className="btn-primary">
                  Call {business.name}
                </a>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}