"use client";

import { useState } from "react";

interface WidgetCodeSnippetProps {
  businessSlug: string;
  className?: string;
}

export function WidgetCodeSnippet({ businessSlug, className = "" }: WidgetCodeSnippetProps) {
  const [copied, setCopied] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState<'button' | 'popup' | 'inline'>('button');

  const widgetCode = {
    button: `<a href="https://najcalendar.com/${businessSlug}" target="_blank" style="background: #3B82F6; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: 500; display: inline-block;">
  Book Appointment
</a>`,
    popup: `<script>
  (function() {
    var script = document.createElement('script');
    script.src = 'https://najcalendar.com/widget.js';
    script.setAttribute('data-business', '${businessSlug}');
    script.setAttribute('data-style', 'popup');
    document.head.appendChild(script);
  })();
</script>
<button onclick="NajCalendar.open()" style="background: #3B82F6; color: white; padding: 12px 24px; border-radius: 6px; border: none; font-weight: 500; cursor: pointer;">
  Book Appointment
</button>`,
    inline: `<div id="najcalendar-widget"></div>
<script>
  (function() {
    var script = document.createElement('script');
    script.src = 'https://najcalendar.com/widget.js';
    script.setAttribute('data-business', '${businessSlug}');
    script.setAttribute('data-style', 'inline');
    script.setAttribute('data-target', 'najcalendar-widget');
    document.head.appendChild(script);
  })();
</script>`
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(widgetCode[selectedStyle]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Widget Style Selection */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose Widget Style</h3>
        <div className="grid gap-3 md:grid-cols-3">
          <button
            onClick={() => setSelectedStyle('button')}
            className={`p-4 border rounded-lg text-left transition-colors ${
              selectedStyle === 'button' 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-300 hover:bg-gray-50'
            }`}
          >
            <h4 className="font-medium text-gray-900 mb-2">Button Link</h4>
            <p className="text-sm text-gray-600 mb-3">Simple button that opens booking page</p>
            <div className="bg-blue-600 text-white px-3 py-1 rounded text-sm inline-block">
              Book Appointment
            </div>
          </button>

          <button
            onClick={() => setSelectedStyle('popup')}
            className={`p-4 border rounded-lg text-left transition-colors ${
              selectedStyle === 'popup' 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-300 hover:bg-gray-50'
            }`}
          >
            <h4 className="font-medium text-gray-900 mb-2">Popup Widget</h4>
            <p className="text-sm text-gray-600 mb-3">Opens booking form in popup overlay</p>
            <div className="bg-blue-600 text-white px-3 py-1 rounded text-sm inline-block">
              Book Appointment
            </div>
          </button>

          <button
            onClick={() => setSelectedStyle('inline')}
            className={`p-4 border rounded-lg text-left transition-colors ${
              selectedStyle === 'inline' 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-300 hover:bg-gray-50'
            }`}
          >
            <h4 className="font-medium text-gray-900 mb-2">Inline Widget</h4>
            <p className="text-sm text-gray-600 mb-3">Embeds booking form directly in page</p>
            <div className="bg-gray-100 border-2 border-dashed border-gray-300 px-3 py-2 rounded text-sm text-gray-500">
              Booking Form
            </div>
          </button>
        </div>
      </div>

      {/* Code Snippet */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Embed Code</h3>
          <button
            onClick={copyToClipboard}
            className={`btn ${copied ? 'btn-success' : 'btn-primary'} btn-sm`}
          >
            {copied ? '✓ Copied!' : 'Copy Code'}
          </button>
        </div>
        
        <div className="relative">
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
            <code>{widgetCode[selectedStyle]}</code>
          </pre>
        </div>
        
        <div className="mt-4 p-3 bg-blue-50 rounded-md">
          <h4 className="font-medium text-blue-900 mb-1">How to use:</h4>
          <ol className="text-sm text-blue-800 space-y-1">
            <li>1. Copy the code above</li>
            <li>2. Paste it into your website's HTML</li>
            <li>3. Customize the styling to match your site</li>
            <li>4. Test the booking flow</li>
          </ol>
        </div>
      </div>

      {/* Preview */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Preview</h3>
        <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
          {selectedStyle === 'button' && (
            <div className="text-center">
              <a 
                href={`/${businessSlug}`} 
                target="_blank"
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Book Appointment
              </a>
            </div>
          )}
          
          {selectedStyle === 'popup' && (
            <div className="text-center">
              <button 
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                onClick={() => window.open(`/${businessSlug}`, '_blank', 'width=800,height=600')}
              >
                Book Appointment
              </button>
              <p className="text-sm text-gray-600 mt-2">
                (Click to see popup in action)
              </p>
            </div>
          )}
          
          {selectedStyle === 'inline' && (
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="text-center text-gray-500">
                <div className="w-8 h-8 mx-auto mb-2 bg-gray-200 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-sm">Inline booking form would appear here</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
