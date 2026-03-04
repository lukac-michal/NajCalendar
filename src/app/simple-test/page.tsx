"use client";

import { useState } from "react";

export default function SimpleTestPage() {
  const [result, setResult] = useState<string>("");

  const testAPI = async () => {
    try {
      const response = await fetch('/api/trpc/business.list', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        setResult(`✅ API Response: ${JSON.stringify(data, null, 2)}`);
      } else {
        setResult(`❌ API Error: ${response.status} ${response.statusText}`);
      }
    } catch (error) {
      setResult(`❌ Network Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const testDatabase = async () => {
    try {
      // Test direct database connection
      const response = await fetch('/api/test-db', {
        method: 'GET',
      });
      
      if (response.ok) {
        const data = await response.text();
        setResult(`✅ Database Test: ${data}`);
      } else {
        setResult(`❌ Database Error: ${response.status} ${response.statusText}`);
      }
    } catch (error) {
      setResult(`❌ Database Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const createTestBusiness = async () => {
    try {
      const response = await fetch('/api/create-test-business', {
        method: 'POST',
      });
      
      if (response.ok) {
        const data = await response.json();
        setResult(`✅ Test Business Created: ${JSON.stringify(data, null, 2)}`);
      } else {
        setResult(`❌ Business Creation Error: ${response.status} ${response.statusText}`);
      }
    } catch (error) {
      setResult(`❌ Business Creation Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Simple Test Page</h1>
        
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">API Tests</h2>
          <div className="space-y-4">
            <button
              onClick={testAPI}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Test tRPC API
            </button>
            <button
              onClick={testDatabase}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 ml-4"
            >
              Test Database
            </button>
            <button
              onClick={createTestBusiness}
              className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 ml-4"
            >
              Create Test Business
            </button>
          </div>
          {result && (
            <div className="mt-4 p-4 bg-gray-100 rounded">
              <pre className="text-sm whitespace-pre-wrap">{result}</pre>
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
