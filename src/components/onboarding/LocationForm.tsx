"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const locationSchema = z.object({
  name: z.string().min(1, "Location name is required"),
  description: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  postalCode: z.string().optional(),
  country: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  timezone: z.string().default("UTC"),
});

type LocationFormData = z.infer<typeof locationSchema>;

interface LocationFormProps {
  businessId: string;
  onSuccess: (location: any) => void;
  onSkip?: () => void;
  initialData?: Partial<LocationFormData>;
}

export function LocationForm({ businessId, onSuccess, onSkip, initialData }: LocationFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const {
    register,
    handleSubmit,
    formState: { errors: formErrors },
    watch,
  } = useForm<LocationFormData>({
    resolver: zodResolver(locationSchema),
    defaultValues: {
      name: initialData?.name || "",
      description: initialData?.description || "",
      address: initialData?.address || "",
      city: initialData?.city || "",
      state: initialData?.state || "",
      postalCode: initialData?.postalCode || "",
      country: initialData?.country || "",
      phone: initialData?.phone || "",
      email: initialData?.email || "",
      timezone: initialData?.timezone || "UTC",
    },
  });

  const onSubmit = async (data: LocationFormData) => {
    setIsSubmitting(true);
    setErrors({});

    try {
      // TODO: Call tRPC mutation to create location
      // const location = await api.location.create.mutate({
      //   businessId,
      //   ...data,
      // });
      
      // For now, simulate success
      const mockLocation = {
        id: `loc_${Date.now()}`,
        ...data,
        businessId,
      };
      
      onSuccess(mockLocation);
    } catch (error: any) {
      console.error("Failed to create location:", error);
      setErrors({ submit: error.message || "Failed to create location" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Add Your Location</h2>
        <p className="text-gray-600">
          Tell us about your business location. You can skip this step if you provide services remotely.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Location Name */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
            Location Name *
          </label>
          <input
            type="text"
            id="name"
            {...register("name")}
            className={`input-field ${formErrors.name ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''}`}
            placeholder="e.g., Main Office, Downtown Location"
            required
          />
          {formErrors.name && (
            <p className="text-red-600 text-sm mt-1">{formErrors.name.message}</p>
          )}
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            id="description"
            {...register("description")}
            rows={3}
            className="input-field resize-none"
            placeholder="Brief description of this location"
          />
        </div>

        {/* Address Fields */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-900">Address (Optional)</h3>
          
          <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
              Street Address
            </label>
            <input
              type="text"
              id="address"
              {...register("address")}
              className="input-field"
              placeholder="123 Main Street"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                City
              </label>
              <input
                type="text"
                id="city"
                {...register("city")}
                className="input-field"
                placeholder="New York"
              />
            </div>

            <div>
              <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-2">
                State/Province
              </label>
              <input
                type="text"
                id="state"
                {...register("state")}
                className="input-field"
                placeholder="NY"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700 mb-2">
                Postal Code
              </label>
              <input
                type="text"
                id="postalCode"
                {...register("postalCode")}
                className="input-field"
                placeholder="10001"
              />
            </div>

            <div>
              <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-2">
                Country
              </label>
              <input
                type="text"
                id="country"
                {...register("country")}
                className="input-field"
                placeholder="United States"
              />
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-900">Contact Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                {...register("phone")}
                className="input-field"
                placeholder="+1 (555) 123-4567"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                {...register("email")}
                className={`input-field ${formErrors.email ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''}`}
                placeholder="location@yourbusiness.com"
              />
              {formErrors.email && (
                <p className="text-red-600 text-sm mt-1">{formErrors.email.message}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="timezone" className="block text-sm font-medium text-gray-700 mb-2">
              Timezone
            </label>
            <select
              id="timezone"
              {...register("timezone")}
              className="input-field"
            >
              <option value="UTC">UTC</option>
              <option value="America/New_York">Eastern Time (ET)</option>
              <option value="America/Chicago">Central Time (CT)</option>
              <option value="America/Denver">Mountain Time (MT)</option>
              <option value="America/Los_Angeles">Pacific Time (PT)</option>
              <option value="Europe/London">London (GMT)</option>
              <option value="Europe/Paris">Paris (CET)</option>
              <option value="Asia/Tokyo">Tokyo (JST)</option>
              <option value="Australia/Sydney">Sydney (AEST)</option>
            </select>
          </div>
        </div>

        {/* Error Message */}
        {errors.submit && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4">
            <p className="text-red-600 text-sm">{errors.submit}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-6">
          {onSkip && (
            <button
              type="button"
              onClick={onSkip}
              className="btn-secondary"
            >
              Skip for now
            </button>
          )}
          
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed ml-auto"
          >
            {isSubmitting ? "Creating..." : "Create Location"}
          </button>
        </div>
      </form>
    </div>
  );
}
