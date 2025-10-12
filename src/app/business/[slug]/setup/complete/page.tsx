"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { BookingLinkDisplay } from "@/components/onboarding/BookingLinkDisplay";
import { WidgetCodeSnippet } from "@/components/onboarding/WidgetCodeSnippet";

export default function SetupCompletePage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;

  const handleGoToDashboard = () => {
    router.push('/dashboard');
  };

  const handleViewBookingPage = () => {
    window.open(`/${slug}`, '_blank');
  };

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
              Dashboard
            </Link>
          </div>
        </div>
      </header>

      {/* Success Header */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 border-b border-green-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">🎉 Setup Complete!</h1>
            <p className="text-lg text-gray-600 mb-6">
              Your booking system is ready to accept appointments
            </p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={handleViewBookingPage}
                className="btn-primary btn-lg"
              >
                View Your Booking Page
              </button>
              <button
                onClick={handleGoToDashboard}
                className="btn-outline btn-lg"
              >
                Go to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Booking Link & Sharing */}
          <div>
            <BookingLinkDisplay businessSlug={slug} />
          </div>

          {/* Widget Code */}
          <div>
            <WidgetCodeSnippet businessSlug={slug} />
          </div>
        </div>

        {/* Quick Tips */}
        <div className="mt-12">
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">🚀 Next Steps</h2>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Share Your Link</h3>
                <p className="text-sm text-gray-600">
                  Share your booking link on social media, your website, and with existing customers.
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Test Your Booking</h3>
                <p className="text-sm text-gray-600">
                  Make a test booking to ensure everything works correctly from a customer's perspective.
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Customize Settings</h3>
                <p className="text-sm text-gray-600">
                  Adjust your availability, add more services, and customize your booking experience.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Support */}
        <div className="mt-8 text-center">
          <div className="card max-w-2xl mx-auto">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Need Help?</h3>
            <p className="text-gray-600 mb-4">
              We're here to help you succeed. Check out our resources or contact support.
            </p>
            <div className="flex justify-center space-x-4">
              <Link href="/help" className="btn-secondary">
                Help Center
              </Link>
              <Link href="/contact" className="btn-outline">
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
