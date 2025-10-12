"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { signIn, useSession } from "next-auth/react";

const customerSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  notes: z.string().optional(),
});

type CustomerFormData = z.infer<typeof customerSchema>;

interface CustomerInfoFormProps {
  onSuccess: (customerData: CustomerFormData) => void;
  className?: string;
}

export function CustomerInfoForm({ onSuccess, className = "" }: CustomerInfoFormProps) {
  const { data: session } = useSession();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [authMethod, setAuthMethod] = useState<'google' | 'guest' | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors: formErrors },
    setValue,
    watch,
  } = useForm<CustomerFormData>({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      firstName: session?.user?.name?.split(' ')[0] || "",
      lastName: session?.user?.name?.split(' ').slice(1).join(' ') || "",
      email: session?.user?.email || "",
      phone: "",
      notes: "",
    },
  });

  const handleGoogleSignIn = async () => {
    try {
      await signIn('google', { 
        callbackUrl: window.location.href,
        redirect: false 
      });
    } catch (error) {
      console.error('Google sign-in failed:', error);
      setErrors({ auth: 'Failed to sign in with Google' });
    }
  };

  const onSubmit = async (data: CustomerFormData) => {
    setIsSubmitting(true);
    setErrors({});

    try {
      // TODO: Validate customer data and proceed to booking confirmation
      onSuccess(data);
    } catch (error: any) {
      console.error("Failed to process customer info:", error);
      setErrors({ submit: error.message || "Failed to process customer information" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGuestCheckout = () => {
    setAuthMethod('guest');
  };

  const handleGoogleCheckout = () => {
    setAuthMethod('google');
    handleGoogleSignIn();
  };

  // If user is already signed in with Google, show the form
  if (session?.user && authMethod === 'google') {
    return (
      <div className={`space-y-6 ${className}`}>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h4 className="font-medium text-green-900">Signed in with Google</h4>
              <p className="text-sm text-green-700">
                {session.user.name} • {session.user.email}
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number *
            </label>
            <input
              type="tel"
              id="phone"
              {...register("phone")}
              className={`input-field ${formErrors.phone ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''}`}
              placeholder="+1 (555) 123-4567"
              required
            />
            {formErrors.phone && (
              <p className="text-red-600 text-sm mt-1">{formErrors.phone.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
              Special Requests (Optional)
            </label>
            <textarea
              id="notes"
              {...register("notes")}
              rows={3}
              className="input-field resize-none"
              placeholder="Any special requests or notes for your appointment..."
            />
          </div>

          {errors.submit && (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <p className="text-red-600 text-sm">{errors.submit}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Processing..." : "Continue to Confirmation"}
          </button>
        </form>
      </div>
    );
  }

  // Show authentication options
  if (!authMethod) {
    return (
      <div className={`space-y-6 ${className}`}>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Information</h2>
          <p className="text-gray-600">
            Choose how you'd like to provide your contact information
          </p>
        </div>

        <div className="space-y-4">
          {/* Google Sign In Option */}
          <button
            onClick={handleGoogleCheckout}
            className="w-full p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-left"
          >
            <div className="flex items-center">
              <div className="w-10 h-10 bg-white border border-gray-300 rounded-lg flex items-center justify-center mr-4">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Continue with Google</h3>
                <p className="text-sm text-gray-600">Quick and secure sign-in</p>
              </div>
            </div>
          </button>

          {/* Guest Checkout Option */}
          <button
            onClick={handleGuestCheckout}
            className="w-full p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-left"
          >
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mr-4">
                <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Book as Guest</h3>
                <p className="text-sm text-gray-600">No account required</p>
              </div>
            </div>
          </button>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start">
            <svg className="w-5 h-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <h4 className="font-medium text-blue-900 mb-1">Your Privacy Matters</h4>
              <p className="text-sm text-blue-800">
                We only use your information to confirm your booking and send you appointment reminders. 
                We never share your data with third parties.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show guest form
  return (
    <div className={`space-y-6 ${className}`}>
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Information</h2>
        <p className="text-gray-600">
          Please provide your contact information to complete your booking
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
              First Name *
            </label>
            <input
              type="text"
              id="firstName"
              {...register("firstName")}
              className={`input-field ${formErrors.firstName ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''}`}
              placeholder="John"
              required
            />
            {formErrors.firstName && (
              <p className="text-red-600 text-sm mt-1">{formErrors.firstName.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
              Last Name *
            </label>
            <input
              type="text"
              id="lastName"
              {...register("lastName")}
              className={`input-field ${formErrors.lastName ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''}`}
              placeholder="Doe"
              required
            />
            {formErrors.lastName && (
              <p className="text-red-600 text-sm mt-1">{formErrors.lastName.message}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            {...register("email")}
            className={`input-field ${formErrors.email ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''}`}
            placeholder="john@example.com"
            required
          />
          {formErrors.email && (
            <p className="text-red-600 text-sm mt-1">{formErrors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number *
          </label>
          <input
            type="tel"
            id="phone"
            {...register("phone")}
            className={`input-field ${formErrors.phone ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''}`}
            placeholder="+1 (555) 123-4567"
            required
          />
          {formErrors.phone && (
            <p className="text-red-600 text-sm mt-1">{formErrors.phone.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
            Special Requests (Optional)
          </label>
          <textarea
            id="notes"
            {...register("notes")}
            rows={3}
            className="input-field resize-none"
            placeholder="Any special requests or notes for your appointment..."
          />
        </div>

        {errors.submit && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4">
            <p className="text-red-600 text-sm">{errors.submit}</p>
          </div>
        )}

        <div className="flex space-x-3">
          <button
            type="button"
            onClick={() => setAuthMethod(null)}
            className="btn-secondary flex-1"
          >
            Back
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Processing..." : "Continue to Confirmation"}
          </button>
        </div>
      </form>
    </div>
  );
}
