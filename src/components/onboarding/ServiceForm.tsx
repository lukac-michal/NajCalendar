"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const serviceSchema = z.object({
  name: z.string().min(1, "Service name is required"),
  description: z.string().optional(),
  durationMinutes: z.number().min(5, "Duration must be at least 5 minutes").max(480, "Duration cannot exceed 8 hours"),
  bufferMinutes: z.number().min(0).max(60).default(0),
  priceCents: z.number().min(0, "Price cannot be negative").default(0),
  depositCents: z.number().min(0).default(0),
  color: z.string().regex(/^#[0-9A-F]{6}$/i, "Invalid color format").default("#3B82F6"),
  category: z.string().optional(),
  maxAdvanceDays: z.number().min(1).max(365).optional(),
  minAdvanceHours: z.number().min(0).default(0),
  maxParticipants: z.number().min(1).default(1),
  requiresApproval: z.boolean().default(false),
  onlineBookingEnabled: z.boolean().default(true),
});

type ServiceFormData = z.infer<typeof serviceSchema>;

interface ServiceFormProps {
  locationId: string;
  onSuccess: (service: any) => void;
  onAddAnother?: () => void;
  initialData?: Partial<ServiceFormData>;
  isLastService?: boolean;
}

const durationOptions = [
  { value: 15, label: "15 minutes" },
  { value: 30, label: "30 minutes" },
  { value: 45, label: "45 minutes" },
  { value: 60, label: "1 hour" },
  { value: 90, label: "1.5 hours" },
  { value: 120, label: "2 hours" },
  { value: 180, label: "3 hours" },
  { value: 240, label: "4 hours" },
];

const colorOptions = [
  "#3B82F6", // Blue
  "#10B981", // Green
  "#F59E0B", // Yellow
  "#EF4444", // Red
  "#8B5CF6", // Purple
  "#06B6D4", // Cyan
  "#F97316", // Orange
  "#84CC16", // Lime
];

export function ServiceForm({ locationId, onSuccess, onAddAnother, initialData, isLastService }: ServiceFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const {
    register,
    handleSubmit,
    formState: { errors: formErrors },
    watch,
    setValue,
  } = useForm<ServiceFormData>({
    resolver: zodResolver(serviceSchema),
    defaultValues: {
      name: initialData?.name || "",
      description: initialData?.description || "",
      durationMinutes: initialData?.durationMinutes || 60,
      bufferMinutes: initialData?.bufferMinutes || 0,
      priceCents: initialData?.priceCents || 0,
      depositCents: initialData?.depositCents || 0,
      color: initialData?.color || "#3B82F6",
      category: initialData?.category || "",
      maxAdvanceDays: initialData?.maxAdvanceDays || undefined,
      minAdvanceHours: initialData?.minAdvanceHours || 0,
      maxParticipants: initialData?.maxParticipants || 1,
      requiresApproval: initialData?.requiresApproval || false,
      onlineBookingEnabled: initialData?.onlineBookingEnabled ?? true,
    },
  });

  const watchedPriceCents = watch("priceCents");
  const watchedDurationMinutes = watch("durationMinutes");

  const onSubmit = async (data: ServiceFormData) => {
    setIsSubmitting(true);
    setErrors({});

    try {
      // TODO: Call tRPC mutation to create service
      // const service = await api.service.create.mutate({
      //   locationId,
      //   ...data,
      // });
      
      // For now, simulate success
      const mockService = {
        id: `svc_${Date.now()}`,
        ...data,
        locationId,
      };
      
      onSuccess(mockService);
    } catch (error: any) {
      console.error("Failed to create service:", error);
      setErrors({ submit: error.message || "Failed to create service" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatPrice = (cents: number) => {
    return `$${(cents / 100).toFixed(2)}`;
  };

  const parsePrice = (value: string) => {
    const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''));
    return Math.round(numericValue * 100);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Add Your Services</h2>
        <p className="text-gray-600">
          Create the services you offer. You can add more services later.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Service Name */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
            Service Name *
          </label>
          <input
            type="text"
            id="name"
            {...register("name")}
            className={`input-field ${formErrors.name ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''}`}
            placeholder="e.g., Haircut, Consultation, Personal Training"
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
            placeholder="Brief description of what this service includes"
          />
        </div>

        {/* Duration and Price */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="durationMinutes" className="block text-sm font-medium text-gray-700 mb-2">
              Duration *
            </label>
            <select
              id="durationMinutes"
              {...register("durationMinutes", { valueAsNumber: true })}
              className={`input-field ${formErrors.durationMinutes ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''}`}
              required
            >
              {durationOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {formErrors.durationMinutes && (
              <p className="text-red-600 text-sm mt-1">{formErrors.durationMinutes.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="priceCents" className="block text-sm font-medium text-gray-700 mb-2">
              Price
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-500 sm:text-sm">$</span>
              </div>
              <input
                type="text"
                id="priceCents"
                className={`input-field pl-7 ${formErrors.priceCents ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''}`}
                placeholder="0.00"
                value={formatPrice(watchedPriceCents)}
                onChange={(e) => setValue("priceCents", parsePrice(e.target.value))}
              />
            </div>
            {formErrors.priceCents && (
              <p className="text-red-600 text-sm mt-1">{formErrors.priceCents.message}</p>
            )}
          </div>
        </div>

        {/* Buffer Time and Deposit */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="bufferMinutes" className="block text-sm font-medium text-gray-700 mb-2">
              Buffer Time (Optional)
            </label>
            <select
              id="bufferMinutes"
              {...register("bufferMinutes", { valueAsNumber: true })}
              className="input-field"
            >
              <option value={0}>No buffer</option>
              <option value={5}>5 minutes</option>
              <option value={10}>10 minutes</option>
              <option value={15}>15 minutes</option>
              <option value={30}>30 minutes</option>
            </select>
            <p className="text-sm text-gray-500 mt-1">
              Extra time between appointments
            </p>
          </div>

          <div>
            <label htmlFor="depositCents" className="block text-sm font-medium text-gray-700 mb-2">
              Deposit Required
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-500 sm:text-sm">$</span>
              </div>
              <input
                type="text"
                id="depositCents"
                className="input-field pl-7"
                placeholder="0.00"
                value={formatPrice(watch("depositCents"))}
                onChange={(e) => setValue("depositCents", parsePrice(e.target.value))}
              />
            </div>
            <p className="text-sm text-gray-500 mt-1">
              Amount to collect when booking
            </p>
          </div>
        </div>

        {/* Category and Color */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <input
              type="text"
              id="category"
              {...register("category")}
              className="input-field"
              placeholder="e.g., Hair, Nails, Wellness"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Calendar Color
            </label>
            <div className="flex space-x-2">
              {colorOptions.map(color => (
                <button
                  key={color}
                  type="button"
                  className={`w-8 h-8 rounded-full border-2 ${
                    watch("color") === color ? 'border-gray-900' : 'border-gray-300'
                  }`}
                  style={{ backgroundColor: color }}
                  onClick={() => setValue("color", color)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Advanced Settings */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-900">Advanced Settings</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="maxAdvanceDays" className="block text-sm font-medium text-gray-700 mb-2">
                Max Advance Booking
              </label>
              <select
                id="maxAdvanceDays"
                {...register("maxAdvanceDays", { valueAsNumber: true })}
                className="input-field"
              >
                <option value="">No limit</option>
                <option value={7}>1 week</option>
                <option value={14}>2 weeks</option>
                <option value={30}>1 month</option>
                <option value={60}>2 months</option>
                <option value={90}>3 months</option>
              </select>
            </div>

            <div>
              <label htmlFor="minAdvanceHours" className="block text-sm font-medium text-gray-700 mb-2">
                Min Advance Notice
              </label>
              <select
                id="minAdvanceHours"
                {...register("minAdvanceHours", { valueAsNumber: true })}
                className="input-field"
              >
                <option value={0}>No minimum</option>
                <option value={1}>1 hour</option>
                <option value={2}>2 hours</option>
                <option value={4}>4 hours</option>
                <option value={24}>1 day</option>
                <option value={48}>2 days</option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="requiresApproval"
                {...register("requiresApproval")}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="requiresApproval" className="ml-2 block text-sm text-gray-900">
                Requires approval before confirmation
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="onlineBookingEnabled"
                {...register("onlineBookingEnabled")}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="onlineBookingEnabled" className="ml-2 block text-sm text-gray-900">
                Allow online booking
              </label>
            </div>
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
          <div className="text-sm text-gray-500">
            Duration: {Math.floor(watchedDurationMinutes / 60)}h {watchedDurationMinutes % 60}m
            {watchedPriceCents > 0 && ` • Price: ${formatPrice(watchedPriceCents)}`}
          </div>
          
          <div className="flex space-x-3">
            {onAddAnother && !isLastService && (
              <button
                type="button"
                onClick={onAddAnother}
                className="btn-secondary"
              >
                Add Another Service
              </button>
            )}
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Creating..." : isLastService ? "Continue" : "Add Service"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
