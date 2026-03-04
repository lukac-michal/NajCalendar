"use client";

import { useState } from "react";
import { api } from "@/lib/api";

export default function TestPage() {
  const [testResult, setTestResult] = useState<string>("");

  const testDatabase = async () => {
    try {
      // Test if we can create a business
      const result = await api.business.create.mutate({
        name: "Test Business",
        description: "A test business for demo purposes",
        slug: "test-business-" + Date.now(),
        phone: "+1234567890",
        email: "test@example.com",
        website: "https://test.com",
        address: "123 Test St",
        city: "Test City",
        state: "TS",
        zip: "12345",
        country: "US",
        timezone: "America/New_York",
      });
      
      setTestResult(`✅ Success! Created business: ${result.name}`);
    } catch (error) {
      setTestResult(`❌ Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const testBooking = async () => {
    try {
      // Test if we can get businesses
      const businesses = await api.business.list.query();
      setTestResult(`✅ Found ${businesses.length} businesses`);
    } catch (error) {
      setTestResult(`❌ Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">NajCalendar Test Page</h1>
        
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Database Tests</h2>
          <div className="space-y-4">
            <button
              onClick={testDatabase}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Test Business Creation
            </button>
            <button
              onClick={testBooking}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 ml-4"
            >
              Test Business List
            </button>
          </div>
          {testResult && (
            <div className="mt-4 p-4 bg-gray-100 rounded">
              <pre className="text-sm">{testResult}</pre>
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
          <div className="space-y-2">
            <a href="/" className="block text-blue-600 hover:underline">🏠 Home Page</a>
            <a href="/create-business" className="block text-blue-600 hover:underline">🏢 Create Business</a>
            <a href="/dashboard" className="block text-blue-600 hover:underline">📊 Dashboard</a>
          </div>
        </div>
      </div>
    </div>
  );
}
