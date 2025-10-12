"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { useSession } from "next-auth/react";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { UpcomingBookings } from "@/components/dashboard/UpcomingBookings";
import { QuickActions } from "@/components/dashboard/QuickActions";

export default function BusinessDashboardPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const { data: session } = useSession();

  const { data: business, isLoading, error } = api.business.getBySlug.useQuery(
    { slug },
    { enabled: !!slug }
  );

  // Mock data for now - in real implementation, these would be tRPC queries
  const mockStats = {
    todayBookings: 8,
    weekRevenue: 1250,
    totalCustomers: 156,
    completionRate: 94,
  };

  const mockBookings = [
    {
      id: "booking-1",
      customer: {
        firstName: "Sarah",
        lastName: "Johnson",
        email: "sarah@example.com",
        phone: "+1 (555) 123-4567",
      },
      service: {
        name: "Haircut & Style",
        durationMinutes: 60,
        color: "#3B82F6",
      },
      date: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
      time: "14:00",
      status: "confirmed" as const,
      notes: "First time customer",
    },
    {
      id: "booking-2",
      customer: {
        firstName: "Mike",
        lastName: "Chen",
        email: "mike@example.com",
        phone: "+1 (555) 987-6543",
      },
      service: {
        name: "Beard Trim",
        durationMinutes: 30,
        color: "#10B981",
      },
      date: new Date(Date.now() + 4 * 60 * 60 * 1000), // 4 hours from now
      time: "16:00",
      status: "pending" as const,
    },
    {
      id: "booking-3",
      customer: {
        firstName: "Emma",
        lastName: "Davis",
        email: "emma@example.com",
        phone: "+1 (555) 456-7890",
      },
      service: {
        name: "Hair Color",
        durationMinutes: 120,
        color: "#8B5CF6",
      },
      date: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
      time: "10:00",
      status: "confirmed" as const,
      notes: "Touch-up appointment",
    },
  ];

  if (isLoading) {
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
          <p className="text-gray-600 mb-6">The business you're looking for doesn't exist or you don't have access to it.</p>
          <Link href="/dashboard" className="btn-primary">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const handleBookingStatusChange = (bookingId: string, status: string) => {
    // TODO: Implement booking status change
    console.log(`Change booking ${bookingId} to ${status}`);
  };

  const handleViewBookingDetails = (bookingId: string) => {
    // TODO: Implement view booking details
    console.log(`View booking ${bookingId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Link href="/dashboard" className="flex items-center mr-6">
                <svg className="w-5 h-5 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                <span className="text-sm text-gray-500">Back to Dashboard</span>
              </Link>
              <div className="h-8 w-8 bg-blue-600 rounded-lg mr-3"></div>
              <h1 className="text-xl font-semibold text-gray-900">{business.name}</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                href={`/${business.slug}`}
                target="_blank"
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                View Public Page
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

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Dashboard</h2>
          <p className="text-gray-600">Overview of your business performance and upcoming appointments</p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <StatsCard
            title="Today's Bookings"
            value={mockStats.todayBookings}
            change={{ value: "+2", type: "increase" }}
            icon={
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            }
          />
          
          <StatsCard
            title="This Week's Revenue"
            value={`$${mockStats.weekRevenue}`}
            change={{ value: "+12%", type: "increase" }}
            icon={
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
            }
          />
          
          <StatsCard
            title="Total Customers"
            value={mockStats.totalCustomers}
            change={{ value: "+8", type: "increase" }}
            icon={
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
            }
          />
          
          <StatsCard
            title="Completion Rate"
            value={`${mockStats.completionRate}%`}
            change={{ value: "+3%", type: "increase" }}
            icon={
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            }
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Upcoming Bookings */}
          <div className="lg:col-span-2">
            <UpcomingBookings
              bookings={mockBookings}
              onStatusChange={handleBookingStatusChange}
              onViewDetails={handleViewBookingDetails}
            />
          </div>

          {/* Quick Actions */}
          <div className="lg:col-span-1">
            <QuickActions businessSlug={business.slug} />
          </div>
        </div>
      </main>
    </div>
  );
}
