"use client";

import { useState } from "react";
import { ServiceSelector } from "./ServiceSelector";
import { DatePicker } from "./DatePicker";
import { TimeSlotPicker } from "./TimeSlotPicker";
import { CustomerInfoForm } from "./CustomerInfoForm";
import { BookingReview } from "./BookingReview";
import { BookingConfirmation } from "./BookingConfirmation";

interface Service {
  id: string;
  name: string;
  description?: string;
  durationMinutes: number;
  priceCents: number;
  color: string;
  category?: string;
  maxParticipants: number;
  requiresApproval: boolean;
  onlineBookingEnabled: boolean;
}

interface Business {
  name: string;
  description?: string;
  industry?: string;
  avatarUrl?: string;
  locations?: Array<{
    name: string;
    address?: string;
    city?: string;
    state?: string;
    phone?: string;
  }>;
}

interface BookingFlowProps {
  business: Business;
  services: Service[];
  className?: string;
}

type BookingStep = 'service' | 'datetime' | 'customer' | 'review' | 'confirmation';

export function BookingFlow({ business, services, className = "" }: BookingFlowProps) {
  const [currentStep, setCurrentStep] = useState<BookingStep>('service');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [customerInfo, setCustomerInfo] = useState<any>(null);
  const [booking, setBooking] = useState<any>(null);

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
    setCurrentStep('datetime');
  };

  const handleDateTimeSelect = (date: Date, time: string) => {
    setSelectedDate(date);
    setSelectedTime(time);
    setCurrentStep('customer');
  };

  const handleCustomerInfoSubmit = (info: any) => {
    setCustomerInfo(info);
    setCurrentStep('review');
  };

  const handleBookingConfirm = async () => {
    // TODO: Call tRPC mutation to create booking
    const mockBooking = {
      id: `booking_${Date.now()}`,
      service: selectedService,
      date: selectedDate,
      time: selectedTime,
      customer: customerInfo,
      business: business,
    };
    
    setBooking(mockBooking);
    setCurrentStep('confirmation');
  };

  const handleEditStep = (step: 'service' | 'datetime' | 'customer') => {
    switch (step) {
      case 'service':
        setCurrentStep('service');
        break;
      case 'datetime':
        setCurrentStep('datetime');
        break;
      case 'customer':
        setCurrentStep('customer');
        break;
    }
  };

  const handleBookAnother = () => {
    // Reset all state
    setCurrentStep('service');
    setSelectedService(null);
    setSelectedDate(null);
    setSelectedTime(null);
    setCustomerInfo(null);
    setBooking(null);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 'service':
        return (
          <ServiceSelector
            services={services}
            selectedService={selectedService}
            onSelectService={handleServiceSelect}
          />
        );

      case 'datetime':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Select Date & Time</h2>
              <p className="text-gray-600">
                Choose when you'd like your appointment
              </p>
            </div>
            
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <DatePicker
                  selectedDate={selectedDate}
                  onSelectDate={(date) => setSelectedDate(date)}
                />
              </div>
              
              <div>
                <TimeSlotPicker
                  selectedDate={selectedDate}
                  selectedTime={selectedTime}
                  onSelectTime={(time) => {
                    if (selectedDate) {
                      handleDateTimeSelect(selectedDate, time);
                    }
                  }}
                  serviceDuration={selectedService?.durationMinutes}
                />
              </div>
            </div>
          </div>
        );

      case 'customer':
        return (
          <CustomerInfoForm
            onSuccess={handleCustomerInfoSubmit}
          />
        );

      case 'review':
        return (
          <BookingReview
            service={selectedService!}
            selectedDate={selectedDate!}
            selectedTime={selectedTime!}
            customerInfo={customerInfo}
            business={business}
            onConfirm={handleBookingConfirm}
            onEdit={handleEditStep}
          />
        );

      case 'confirmation':
        return (
          <BookingConfirmation
            booking={booking}
            onBookAnother={handleBookAnother}
          />
        );

      default:
        return null;
    }
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 'service':
        return 'Choose Service';
      case 'datetime':
        return 'Select Date & Time';
      case 'customer':
        return 'Your Information';
      case 'review':
        return 'Review Booking';
      case 'confirmation':
        return 'Booking Confirmed';
      default:
        return '';
    }
  };

  const getStepNumber = () => {
    switch (currentStep) {
      case 'service':
        return 1;
      case 'datetime':
        return 2;
      case 'customer':
        return 3;
      case 'review':
        return 4;
      case 'confirmation':
        return 5;
      default:
        return 1;
    }
  };

  return (
    <div className={`max-w-4xl mx-auto ${className}`}>
      {/* Progress Indicator */}
      {currentStep !== 'confirmation' && (
        <div className="mb-8">
          <div className="flex items-center justify-center">
            <div className="flex items-center space-x-4">
              {[1, 2, 3, 4].map((step) => {
                const isCompleted = step < getStepNumber();
                const isCurrent = step === getStepNumber();
                
                return (
                  <div key={step} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      isCompleted 
                        ? 'bg-green-500 text-white' 
                        : isCurrent 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-300 text-gray-600'
                    }`}>
                      {isCompleted ? '✓' : step}
                    </div>
                    {step < 4 && (
                      <div className={`w-8 h-0.5 ${
                        isCompleted ? 'bg-green-500' : 'bg-gray-300'
                      }`}></div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          <div className="text-center mt-4">
            <h1 className="text-xl font-semibold text-gray-900">{getStepTitle()}</h1>
            <p className="text-sm text-gray-600">Step {getStepNumber()} of 4</p>
          </div>
        </div>
      )}

      {/* Step Content */}
      <div className="min-h-[400px]">
        {renderStep()}
      </div>
    </div>
  );
}
