"use client";

import { useState } from "react";

interface ServiceTemplate {
  name: string;
  durationMinutes: number;
  priceCents: number;
  category: string;
  description?: string;
  color: string;
}

interface ServiceTemplatesProps {
  industry: string;
  onSelectTemplate: (template: ServiceTemplate) => void;
  onSkip: () => void;
}

const serviceTemplates: Record<string, ServiceTemplate[]> = {
  "Beauty & Wellness": [
    {
      name: "Haircut",
      durationMinutes: 60,
      priceCents: 5000,
      category: "Hair",
      description: "Professional haircut and styling",
      color: "#3B82F6",
    },
    {
      name: "Hair Color",
      durationMinutes: 120,
      priceCents: 12000,
      category: "Hair",
      description: "Full hair coloring service",
      color: "#8B5CF6",
    },
    {
      name: "Manicure",
      durationMinutes: 45,
      priceCents: 3500,
      category: "Nails",
      description: "Professional nail care and polish",
      color: "#EF4444",
    },
    {
      name: "Pedicure",
      durationMinutes: 60,
      priceCents: 4500,
      category: "Nails",
      description: "Foot care and nail polish",
      color: "#F59E0B",
    },
    {
      name: "Facial",
      durationMinutes: 90,
      priceCents: 8000,
      category: "Skincare",
      description: "Deep cleansing and treatment facial",
      color: "#10B981",
    },
    {
      name: "Massage",
      durationMinutes: 60,
      priceCents: 8000,
      category: "Wellness",
      description: "Relaxing therapeutic massage",
      color: "#06B6D4",
    },
  ],
  "Healthcare": [
    {
      name: "Consultation",
      durationMinutes: 30,
      priceCents: 15000,
      category: "General",
      description: "Initial patient consultation",
      color: "#3B82F6",
    },
    {
      name: "Follow-up",
      durationMinutes: 15,
      priceCents: 8000,
      category: "General",
      description: "Follow-up appointment",
      color: "#10B981",
    },
    {
      name: "Physical Exam",
      durationMinutes: 45,
      priceCents: 20000,
      category: "General",
      description: "Comprehensive physical examination",
      color: "#8B5CF6",
    },
    {
      name: "Vaccination",
      durationMinutes: 15,
      priceCents: 5000,
      category: "Preventive",
      description: "Vaccination administration",
      color: "#F59E0B",
    },
  ],
  "Fitness & Sports": [
    {
      name: "Personal Training",
      durationMinutes: 60,
      priceCents: 8000,
      category: "Training",
      description: "One-on-one personal training session",
      color: "#EF4444",
    },
    {
      name: "Group Class",
      durationMinutes: 45,
      priceCents: 2500,
      category: "Classes",
      description: "Group fitness class",
      color: "#3B82F6",
    },
    {
      name: "Yoga Session",
      durationMinutes: 60,
      priceCents: 2000,
      category: "Classes",
      description: "Yoga class or private session",
      color: "#10B981",
    },
    {
      name: "Pilates",
      durationMinutes: 50,
      priceCents: 3000,
      category: "Classes",
      description: "Pilates class or private session",
      color: "#8B5CF6",
    },
  ],
  "Professional Services": [
    {
      name: "Consultation",
      durationMinutes: 60,
      priceCents: 15000,
      category: "General",
      description: "Professional consultation",
      color: "#3B82F6",
    },
    {
      name: "Meeting",
      durationMinutes: 30,
      priceCents: 0,
      category: "General",
      description: "Business meeting",
      color: "#10B981",
    },
    {
      name: "Review Session",
      durationMinutes: 45,
      priceCents: 10000,
      category: "General",
      description: "Document or project review",
      color: "#F59E0B",
    },
  ],
  "default": [
    {
      name: "Service",
      durationMinutes: 60,
      priceCents: 5000,
      category: "General",
      description: "General service",
      color: "#3B82F6",
    },
    {
      name: "Consultation",
      durationMinutes: 30,
      priceCents: 2500,
      category: "General",
      description: "Initial consultation",
      color: "#10B981",
    },
    {
      name: "Meeting",
      durationMinutes: 45,
      priceCents: 0,
      category: "General",
      description: "Business meeting",
      color: "#8B5CF6",
    },
  ],
};

export function ServiceTemplates({ industry, onSelectTemplate, onSkip }: ServiceTemplatesProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<ServiceTemplate | null>(null);

  const templates = serviceTemplates[industry] || serviceTemplates.default;

  const formatPrice = (cents: number) => {
    if (cents === 0) return "Free";
    return `$${(cents / 100).toFixed(2)}`;
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
    }
    return `${mins}m`;
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Choose Service Templates</h2>
        <p className="text-gray-600">
          Select from common services in your industry to get started quickly. You can customize them later.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {templates.map((template, index) => (
          <div
            key={index}
            className={`card cursor-pointer transition-all duration-200 hover:shadow-lg ${
              selectedTemplate === template
                ? 'ring-2 ring-blue-500 bg-blue-50'
                : 'hover:bg-gray-50'
            }`}
            onClick={() => setSelectedTemplate(template)}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center">
                <div
                  className="w-4 h-4 rounded-full mr-3"
                  style={{ backgroundColor: template.color }}
                />
                <h3 className="font-semibold text-gray-900">{template.name}</h3>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium text-gray-900">
                  {formatPrice(template.priceCents)}
                </div>
                <div className="text-xs text-gray-500">
                  {formatDuration(template.durationMinutes)}
                </div>
              </div>
            </div>

            {template.description && (
              <p className="text-sm text-gray-600 mb-3">{template.description}</p>
            )}

            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                {template.category}
              </span>
              {selectedTemplate === template && (
                <div className="text-blue-600 text-sm font-medium">
                  ✓ Selected
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Custom Service Option */}
      <div className="mt-6">
        <div
          className="card cursor-pointer transition-all duration-200 hover:shadow-lg hover:bg-gray-50 border-2 border-dashed border-gray-300"
          onClick={() => onSkip()}
        >
          <div className="text-center py-6">
            <div className="w-12 h-12 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Create Custom Service</h3>
            <p className="text-sm text-gray-600">Start from scratch with your own service</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center pt-6">
        <button
          type="button"
          onClick={onSkip}
          className="btn-secondary"
        >
          Skip templates
        </button>
        
        <button
          type="button"
          onClick={() => selectedTemplate && onSelectTemplate(selectedTemplate)}
          disabled={!selectedTemplate}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Use Template
        </button>
      </div>
    </div>
  );
}
