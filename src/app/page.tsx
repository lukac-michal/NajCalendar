import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      {/* Navigation */}
      <nav className="container mx-auto flex items-center justify-between px-4 py-6">
        <div className="flex items-center space-x-2">
          <div className="h-8 w-8 rounded-lg bg-blue-600"></div>
          <span className="text-xl font-bold text-gray-900">NajCalendar</span>
        </div>
        <div className="flex items-center space-x-4">
          <Link
            href="/login"
            className="text-gray-600 hover:text-gray-900"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="btn-primary"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-5xl font-bold text-gray-900 sm:text-6xl">
            Smart Booking Management for Modern Businesses
          </h1>
          <p className="mb-8 text-xl text-gray-600">
            The AI-powered booking system that helps service businesses reduce no-shows,
            optimize schedules, and delight customers with seamless booking experiences.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/register"
              className="btn-primary btn-lg"
            >
              Start Free Trial
            </Link>
            <Link
              href="/demo"
              className="btn-outline btn-lg"
            >
              View Demo
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-12">
            <p className="mb-4 text-sm text-gray-500">Trusted by businesses worldwide</p>
            <div className="flex items-center justify-center space-x-8 opacity-60">
              <div className="h-8 w-24 rounded bg-gray-300"></div>
              <div className="h-8 w-24 rounded bg-gray-300"></div>
              <div className="h-8 w-24 rounded bg-gray-300"></div>
              <div className="h-8 w-24 rounded bg-gray-300"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature highlights */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="text-center">
            <div className="mx-auto mb-4 h-12 w-12 rounded-lg bg-blue-500"></div>
            <h3 className="mb-2 text-xl font-semibold">AI-Powered Scheduling</h3>
            <p className="text-gray-600">
              Smart recommendations and no-show prediction to optimize your calendar
            </p>
          </div>

          <div className="text-center">
            <div className="mx-auto mb-4 h-12 w-12 rounded-lg bg-success-500"></div>
            <h3 className="mb-2 text-xl font-semibold">Mobile-First Design</h3>
            <p className="text-gray-600">
              Beautiful, fast interfaces that work perfectly on any device
            </p>
          </div>

          <div className="text-center">
            <div className="mx-auto mb-4 h-12 w-12 rounded-lg bg-warning-500"></div>
            <h3 className="mb-2 text-xl font-semibold">Free Forever</h3>
            <p className="text-gray-600">
              Core booking features are always free with no hidden costs
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 border-t border-gray-200 bg-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="h-6 w-6 rounded bg-blue-600"></div>
              <span className="font-semibold text-gray-900">NajCalendar</span>
            </div>
            <p className="text-sm text-gray-600">
              © 2024 NajCalendar. Built to compete with the best.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}