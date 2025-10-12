"use client";

import { useState } from "react";

interface BookingLinkDisplayProps {
  businessSlug: string;
  className?: string;
}

export function BookingLinkDisplay({ businessSlug, className = "" }: BookingLinkDisplayProps) {
  const [copied, setCopied] = useState(false);
  const bookingUrl = `${window.location.origin}/${businessSlug}`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(bookingUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const shareOnSocial = (platform: string) => {
    const text = `Book your appointment with us online!`;
    const encodedUrl = encodeURIComponent(bookingUrl);
    const encodedText = encodeURIComponent(text);
    
    const urls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      whatsapp: `https://wa.me/?text=${encodedText}%20${encodedUrl}`,
    };

    if (urls[platform as keyof typeof urls]) {
      window.open(urls[platform as keyof typeof urls], '_blank', 'width=600,height=400');
    }
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Booking Link */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Booking Link</h3>
        <div className="flex items-center space-x-3">
          <div className="flex-1 p-3 bg-gray-50 rounded-md border">
            <code className="text-sm text-gray-800 break-all">{bookingUrl}</code>
          </div>
          <button
            onClick={copyToClipboard}
            className={`btn ${copied ? 'btn-success' : 'btn-primary'} whitespace-nowrap`}
          >
            {copied ? '✓ Copied!' : 'Copy Link'}
          </button>
        </div>
        <p className="text-sm text-gray-600 mt-2">
          Share this link with your customers so they can book appointments online.
        </p>
      </div>

      {/* QR Code */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">QR Code</h3>
        <div className="flex items-center space-x-4">
          <div className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center">
            <svg className="w-16 h-16 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 4a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm2 2V5h1v1H5zM3 13a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1H4a1 1 0 01-1-1v-3zm2 2v-1h1v1H5zM13 4a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1V4zm2 2V5h1v1h-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">
              Print this QR code and display it in your business for easy access.
            </p>
            <button className="btn-secondary btn-sm">
              Download QR Code
            </button>
          </div>
        </div>
      </div>

      {/* Social Sharing */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Share on Social Media</h3>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => shareOnSocial('facebook')}
            className="flex items-center justify-center space-x-2 p-3 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            <div className="w-5 h-5 bg-blue-600 rounded"></div>
            <span className="text-sm font-medium text-gray-700">Facebook</span>
          </button>
          
          <button
            onClick={() => shareOnSocial('twitter')}
            className="flex items-center justify-center space-x-2 p-3 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            <div className="w-5 h-5 bg-blue-400 rounded"></div>
            <span className="text-sm font-medium text-gray-700">Twitter</span>
          </button>
          
          <button
            onClick={() => shareOnSocial('linkedin')}
            className="flex items-center justify-center space-x-2 p-3 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            <div className="w-5 h-5 bg-blue-700 rounded"></div>
            <span className="text-sm font-medium text-gray-700">LinkedIn</span>
          </button>
          
          <button
            onClick={() => shareOnSocial('whatsapp')}
            className="flex items-center justify-center space-x-2 p-3 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            <div className="w-5 h-5 bg-green-500 rounded"></div>
            <span className="text-sm font-medium text-gray-700">WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
}
