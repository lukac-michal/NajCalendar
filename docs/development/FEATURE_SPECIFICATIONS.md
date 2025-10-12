# Feature Specifications - NajCalendar

## Feature Overview

This document provides detailed specifications for all major features in NajCalendar, organized by functional area and development priority.

## Core Booking System

### 1. Service Management

**Feature Description**: Allow businesses to create, manage, and configure their bookable services.

**User Stories**:
- As a business owner, I want to create services with duration and pricing so customers can book them
- As a business owner, I want to categorize services so customers can find them easily
- As a business owner, I want to set booking rules so I can control how services are booked

**Functional Requirements**:

**Service Creation**
```typescript
interface Service {
  id: string;
  name: string;
  description?: string;
  durationMinutes: number;
  bufferMinutes?: number; // gap after appointment
  priceCents: number;
  depositCents?: number;
  category?: string;
  color: string; // for calendar display
  isActive: boolean;
  onlineBookingEnabled: boolean;
  maxAdvanceDays?: number; // booking window
  minAdvanceHours?: number; // minimum notice
  maxParticipants: number; // for group services
  requiresApproval: boolean;
  settings: ServiceSettings;
}

interface ServiceSettings {
  cancellationPolicy?: {
    hoursBeforeStart: number;
    penaltyPercent: number;
  };
  reschedulePolicy?: {
    hoursBeforeStart: number;
    maxReschedules: number;
  };
  customFields?: CustomField[];
}
```

**API Endpoints**:
- `service.create(data: CreateServiceInput)` - Create new service
- `service.update(id: string, data: UpdateServiceInput)` - Update service
- `service.list(locationId: string)` - List services for location
- `service.delete(id: string)` - Soft delete service
- `service.reorder(serviceIds: string[])` - Update display order

**Validation Rules**:
- Service name required (1-255 characters)
- Duration must be between 5 and 480 minutes
- Price must be non-negative integer in cents
- Color must be valid hex code
- Buffer time cannot exceed service duration

**Business Rules**:
- Services with existing bookings cannot be deleted, only deactivated
- Duration changes affect only new bookings
- Price changes can optionally update existing pending bookings

### 2. Staff Management & Scheduling

**Feature Description**: Manage staff members and their availability for providing services.

**User Stories**:
- As a business owner, I want to add staff members so they can provide services
- As a business owner, I want to set staff availability so customers only see available times
- As a staff member, I want to manage my own schedule and time off

**Functional Requirements**:

**Staff Profile Management**
```typescript
interface Staff {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  title?: string;
  bio?: string;
  avatarUrl?: string;
  color: string; // calendar color
  isBookable: boolean;
  isActive: boolean;
  services: StaffService[]; // services they can provide
  availability: AvailabilityRule[];
  exceptions: AvailabilityException[];
}

interface StaffService {
  serviceId: string;
  isPrimary: boolean; // preferred staff for this service
  priceOverrideCents?: number; // staff-specific pricing
}

interface AvailabilityRule {
  dayOfWeek: number; // 0-6, Sunday = 0
  startTime: string; // "09:00"
  endTime: string; // "17:00"
  breakStartTime?: string;
  breakEndTime?: string;
}

interface AvailabilityException {
  date: string; // "2024-03-15"
  startTime?: string; // null = unavailable all day
  endTime?: string;
  reason?: string; // "Vacation", "Sick", etc.
}
```

**Availability Calculation Logic**:
```typescript
function getAvailableSlots(
  staff: Staff,
  service: Service,
  date: string,
  timezone: string
): TimeSlot[] {
  // 1. Get base availability for day of week
  const dayRule = staff.availability.find(r => r.dayOfWeek === getDayOfWeek(date));
  if (!dayRule || !dayRule.isAvailable) return [];

  // 2. Check for date-specific exceptions
  const exception = staff.exceptions.find(e => e.date === date);
  if (exception && !exception.isAvailable) return [];

  // 3. Generate time slots
  const slots = generateTimeSlots(
    dayRule,
    service.durationMinutes,
    service.bufferMinutes
  );

  // 4. Filter out existing bookings
  return slots.filter(slot => !hasConflictingBooking(staff.id, slot));
}
```

**Staff Performance Tracking**:
- Booking completion rate
- Customer satisfaction scores
- Revenue generated
- Utilization rate (booked time vs. available time)

### 3. Advanced Booking Engine

**Feature Description**: Core booking system with conflict detection, availability checking, and booking management.

**User Stories**:
- As a customer, I want to see available time slots so I can book when convenient
- As a business owner, I want to prevent double bookings so my schedule stays organized
- As a customer, I want to reschedule appointments so I can change plans when needed

**Functional Requirements**:

**Booking Creation Process**
```typescript
interface BookingRequest {
  customerId: string;
  serviceId: string;
  staffId: string;
  startTime: string; // ISO datetime
  timezone: string;
  customerNotes?: string;
  sendConfirmation?: boolean;
}

// Booking validation pipeline
async function createBooking(request: BookingRequest): Promise<Booking> {
  // 1. Validate service and staff compatibility
  await validateServiceStaffCompatibility(request.serviceId, request.staffId);

  // 2. Check availability
  const isAvailable = await checkAvailability({
    staffId: request.staffId,
    startTime: request.startTime,
    durationMinutes: service.durationMinutes
  });

  if (!isAvailable) {
    throw new Error('Time slot not available');
  }

  // 3. Apply business rules
  await validateBookingRules(request);

  // 4. Create booking with optimistic locking
  const booking = await createBookingWithLock(request);

  // 5. Send confirmation
  if (request.sendConfirmation) {
    await sendBookingConfirmation(booking);
  }

  return booking;
}
```

**Conflict Detection System**:
```typescript
interface ConflictCheck {
  staffId: string;
  startTime: string;
  endTime: string;
  excludeBookingId?: string; // for updates
}

async function checkConflicts(check: ConflictCheck): Promise<Booking[]> {
  return await db.booking.findMany({
    where: {
      staffId: check.staffId,
      status: { in: ['confirmed', 'in_progress'] },
      id: check.excludeBookingId ? { not: check.excludeBookingId } : undefined,
      OR: [
        {
          // New booking starts during existing booking
          startTime: { lte: check.startTime },
          endTime: { gt: check.startTime }
        },
        {
          // New booking ends during existing booking
          startTime: { lt: check.endTime },
          endTime: { gte: check.endTime }
        },
        {
          // New booking contains existing booking
          startTime: { gte: check.startTime },
          endTime: { lte: check.endTime }
        }
      ]
    }
  });
}
```

**Booking State Management**:
```typescript
enum BookingStatus {
  PENDING = 'pending',      // Awaiting approval
  CONFIRMED = 'confirmed',  // Confirmed and active
  IN_PROGRESS = 'in_progress', // Currently happening
  COMPLETED = 'completed',  // Finished successfully
  CANCELLED = 'cancelled',  // Cancelled by customer/business
  NO_SHOW = 'no_show',      // Customer didn't show up
  RESCHEDULED = 'rescheduled' // Moved to different time
}

// State transition validation
const allowedTransitions: Record<BookingStatus, BookingStatus[]> = {
  [BookingStatus.PENDING]: [BookingStatus.CONFIRMED, BookingStatus.CANCELLED],
  [BookingStatus.CONFIRMED]: [BookingStatus.IN_PROGRESS, BookingStatus.CANCELLED, BookingStatus.RESCHEDULED, BookingStatus.NO_SHOW],
  [BookingStatus.IN_PROGRESS]: [BookingStatus.COMPLETED, BookingStatus.CANCELLED],
  [BookingStatus.COMPLETED]: [], // Terminal state
  [BookingStatus.CANCELLED]: [], // Terminal state
  [BookingStatus.NO_SHOW]: [], // Terminal state
  [BookingStatus.RESCHEDULED]: [] // Terminal state (new booking created)
};
```

## Customer Management System

### 4. Customer Profiles & History

**Feature Description**: Comprehensive customer relationship management with booking history and preferences.

**User Stories**:
- As a business owner, I want to track customer information so I can provide personalized service
- As a business owner, I want to see customer booking history so I can understand their preferences
- As a customer, I want my information saved so I don't have to re-enter it each time

**Functional Requirements**:

**Customer Profile System**
```typescript
interface Customer {
  id: string;
  businessId: string;
  email?: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
  dateOfBirth?: string;
  address?: CustomerAddress;
  notes?: string; // staff notes
  tags?: string[]; // categorization
  preferences: CustomerPreferences;
  customFields: Record<string, any>; // business-defined fields

  // Analytics fields
  totalBookings: number;
  totalSpentCents: number;
  averageRating?: number;
  lastVisitDate?: string;
  noShowCount: number;
  lateCancellationCount: number;

  // Communication preferences
  marketingOptIn: boolean;
  preferredContactMethod: 'email' | 'sms' | 'phone';
  reminderPreferences: ReminderPreferences;
}

interface CustomerPreferences {
  preferredStaff?: string[];
  preferredServices?: string[];
  preferredTimes?: PreferredTimeSlot[];
  specialRequests?: string[];
}

interface CustomerAddress {
  street?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
}
```

**Customer Analytics & Segmentation**:
```typescript
interface CustomerSegment {
  id: string;
  name: string;
  criteria: SegmentCriteria;
  customerCount: number;
  lastUpdated: string;
}

interface SegmentCriteria {
  totalBookings?: { min?: number; max?: number };
  totalSpent?: { min?: number; max?: number };
  lastVisitDays?: { min?: number; max?: number };
  averageRating?: { min?: number; max?: number };
  tags?: string[];
  preferredServices?: string[];
  customFields?: Record<string, any>;
}

// Automatic segmentation
const defaultSegments: CustomerSegment[] = [
  {
    name: 'VIP Customers',
    criteria: { totalSpent: { min: 100000 }, totalBookings: { min: 10 } } // $1000+, 10+ bookings
  },
  {
    name: 'New Customers',
    criteria: { totalBookings: { max: 2 }, lastVisitDays: { max: 30 } }
  },
  {
    name: 'At Risk',
    criteria: { lastVisitDays: { min: 90 }, totalBookings: { min: 3 } }
  },
  {
    name: 'Regular Customers',
    criteria: { totalBookings: { min: 5 }, lastVisitDays: { max: 60 } }
  }
];
```

**Customer Communication System**:
```typescript
interface CommunicationTemplate {
  id: string;
  name: string;
  type: 'welcome' | 'booking_reminder' | 'follow_up' | 'promotional';
  channel: 'email' | 'sms';
  subject?: string;
  content: string;
  variables: string[]; // Available template variables
  isActive: boolean;
}

// Automated communication workflows
interface CommunicationWorkflow {
  id: string;
  name: string;
  trigger: WorkflowTrigger;
  steps: WorkflowStep[];
  isActive: boolean;
}

interface WorkflowTrigger {
  event: 'booking_created' | 'booking_completed' | 'customer_created' | 'no_show';
  conditions?: Record<string, any>;
}

interface WorkflowStep {
  delay: string; // ISO duration "PT24H" = 24 hours
  templateId: string;
  conditions?: Record<string, any>;
}
```

### 5. Notification & Communication System

**Feature Description**: Multi-channel notification system with templates and automation.

**User Stories**:
- As a customer, I want to receive booking confirmations so I know my appointment is scheduled
- As a customer, I want appointment reminders so I don't forget my booking
- As a business owner, I want to customize notification templates so they match my brand

**Functional Requirements**:

**Notification Channel Management**
```typescript
interface NotificationChannel {
  type: 'email' | 'sms' | 'push' | 'webhook';
  config: ChannelConfig;
  isEnabled: boolean;
  dailyLimit?: number;
  costPerMessage?: number;
}

interface EmailChannelConfig {
  provider: 'sendgrid' | 'mailgun' | 'ses';
  fromEmail: string;
  fromName: string;
  replyToEmail?: string;
  apiKey: string;
}

interface SMSChannelConfig {
  provider: 'twilio' | 'messagebird';
  fromNumber: string;
  apiKey: string;
  apiSecret?: string;
}
```

**Template System**
```typescript
interface NotificationTemplate {
  id: string;
  businessId: string;
  name: string;
  type: NotificationType;
  channel: 'email' | 'sms';

  // Email specific
  subject?: string;
  htmlContent?: string;

  // SMS specific
  textContent: string;

  // Template variables
  variables: TemplateVariable[];

  // Scheduling
  sendTiming: 'immediate' | 'scheduled';
  scheduleOffset?: string; // ISO duration before/after event

  isActive: boolean;
  isDefault: boolean; // system default template
}

enum NotificationType {
  BOOKING_CONFIRMED = 'booking_confirmed',
  BOOKING_REMINDER = 'booking_reminder',
  BOOKING_CANCELLED = 'booking_cancelled',
  BOOKING_RESCHEDULED = 'booking_rescheduled',
  PAYMENT_RECEIVED = 'payment_received',
  REVIEW_REQUEST = 'review_request',
  PROMOTIONAL = 'promotional'
}

interface TemplateVariable {
  name: string;
  description: string;
  type: 'string' | 'number' | 'date' | 'currency';
  required: boolean;
  defaultValue?: string;
}
```

**Notification Queue & Processing**
```typescript
interface NotificationJob {
  id: string;
  businessId: string;
  customerId?: string;
  bookingId?: string;

  type: NotificationType;
  channel: 'email' | 'sms';

  recipient: string; // email or phone
  subject?: string;
  content: string;

  status: 'pending' | 'sending' | 'sent' | 'failed' | 'cancelled';
  scheduledAt: string;
  sentAt?: string;

  retryCount: number;
  maxRetries: number;

  errorMessage?: string;
  providerMessageId?: string;

  metadata?: Record<string, any>;
}

// Notification processing pipeline
async function processNotificationQueue(): Promise<void> {
  const pendingJobs = await getNotificationJobs({
    status: 'pending',
    scheduledAt: { lte: new Date() },
    limit: 100
  });

  for (const job of pendingJobs) {
    try {
      await sendNotification(job);
      await updateJobStatus(job.id, 'sent');
    } catch (error) {
      await handleNotificationError(job, error);
    }
  }
}
```

**Delivery Tracking & Analytics**
```typescript
interface NotificationAnalytics {
  businessId: string;
  period: { start: string; end: string };

  // Delivery metrics
  totalSent: number;
  deliveryRate: number; // % successfully delivered
  failureRate: number;

  // Engagement metrics (email)
  openRate?: number;
  clickRate?: number;

  // Channel breakdown
  byChannel: Record<'email' | 'sms', {
    sent: number;
    delivered: number;
    failed: number;
    cost: number;
  }>;

  // Type breakdown
  byType: Record<NotificationType, {
    sent: number;
    delivered: number;
    engagement?: number;
  }>;
}
```

## Advanced Features

### 6. AI-Powered Smart Scheduling

**Feature Description**: Machine learning-powered features to optimize booking efficiency and reduce no-shows.

**User Stories**:
- As a business owner, I want AI to predict no-shows so I can take preventive action
- As a customer, I want smart time recommendations so I can find the best appointment times
- As a business owner, I want dynamic pricing so I can maximize revenue during peak times

**Functional Requirements**:

**No-Show Prediction System**
```typescript
interface CustomerRiskProfile {
  customerId: string;
  riskScore: number; // 0-1, higher = more likely to no-show
  factors: RiskFactor[];
  lastUpdated: string;
  predictionConfidence: number;
}

interface RiskFactor {
  name: string;
  weight: number; // contribution to overall score
  value: any;
  description: string;
}

// Risk factors considered
const riskFactors = [
  'historicalNoShowRate', // Past behavior (highest weight)
  'advanceBookingTime', // How far in advance they book
  'timeOfDay', // Certain times have higher no-show rates
  'dayOfWeek', // Weekend vs weekday patterns
  'weatherForecast', // Bad weather increases no-shows
  'seasonalPatterns', // Holiday periods, etc.
  'customerSegment', // New vs returning customers
  'serviceType', // Some services have higher no-show rates
  'communicationResponsiveness' // How they respond to reminders
];

// Prediction model interface
interface NoShowPredictionModel {
  predict(features: CustomerFeatures): Promise<PredictionResult>;
  retrain(trainingData: TrainingExample[]): Promise<void>;
  getFeatureImportance(): Promise<Record<string, number>>;
}

interface PredictionResult {
  riskScore: number;
  confidence: number;
  recommendations: PreventionStrategy[];
}

interface PreventionStrategy {
  strategy: 'require_deposit' | 'additional_reminder' | 'confirmation_call' | 'priority_waitlist';
  impact: number; // Expected reduction in no-show probability
  cost: number; // Cost to implement (time/money)
}
```

**Smart Time Slot Recommendations**
```typescript
interface TimeSlotRecommendation {
  slot: TimeSlot;
  score: number; // 0-1, higher = better recommendation
  reasons: RecommendationReason[];
  alternativeSlots: TimeSlot[];
}

interface RecommendationReason {
  type: 'customer_preference' | 'optimal_pricing' | 'staff_efficiency' | 'low_demand';
  description: string;
  weight: number;
}

async function getRecommendedSlots(
  customerId: string,
  serviceId: string,
  dateRange: { start: string; end: string }
): Promise<TimeSlotRecommendation[]> {
  // 1. Get customer's historical preferences
  const customerPrefs = await getCustomerPreferences(customerId);

  // 2. Get available slots
  const availableSlots = await getAvailableSlots(serviceId, dateRange);

  // 3. Score each slot based on multiple factors
  const scoredSlots = await Promise.all(
    availableSlots.map(slot => scoreTimeSlot(slot, customerPrefs, serviceId))
  );

  // 4. Sort by score and return top recommendations
  return scoredSlots
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);
}

async function scoreTimeSlot(
  slot: TimeSlot,
  customerPrefs: CustomerPreferences,
  serviceId: string
): Promise<TimeSlotRecommendation> {
  const factors = {
    customerTimePreference: calculateTimePreferenceScore(slot, customerPrefs),
    demandLevel: await getDemandLevel(slot), // Lower demand = higher score
    staffEfficiency: await getStaffEfficiencyScore(slot),
    pricingOptimal: calculatePricingScore(slot, serviceId),
    weatherForecast: await getWeatherScore(slot.date)
  };

  const weightedScore = Object.entries(factors).reduce(
    (sum, [factor, value]) => sum + (value * FACTOR_WEIGHTS[factor]), 0
  );

  return {
    slot,
    score: Math.min(1, Math.max(0, weightedScore)),
    reasons: generateReasons(factors),
    alternativeSlots: []
  };
}
```

**Dynamic Pricing Engine**
```typescript
interface PricingRule {
  id: string;
  serviceId: string;
  name: string;
  conditions: PricingCondition[];
  adjustment: PriceAdjustment;
  priority: number;
  isActive: boolean;
}

interface PricingCondition {
  type: 'time_of_day' | 'day_of_week' | 'advance_booking' | 'demand_level' | 'weather' | 'staff_utilization';
  operator: 'equals' | 'greater_than' | 'less_than' | 'between' | 'in';
  value: any;
}

interface PriceAdjustment {
  type: 'percentage' | 'fixed_amount' | 'multiply';
  value: number;
  maxAdjustment?: number; // Cap on total adjustment
  minPrice?: number; // Price floor
  maxPrice?: number; // Price ceiling
}

// Dynamic pricing calculation
async function calculateDynamicPrice(
  serviceId: string,
  slot: TimeSlot,
  customerId?: string
): Promise<PriceCalculation> {
  const basePrice = await getServiceBasePrice(serviceId);
  const applicableRules = await getPricingRules(serviceId);

  let finalPrice = basePrice;
  const appliedRules: string[] = [];

  for (const rule of applicableRules.sort((a, b) => a.priority - b.priority)) {
    if (await evaluatePricingConditions(rule.conditions, slot, customerId)) {
      finalPrice = applyPriceAdjustment(finalPrice, rule.adjustment);
      appliedRules.push(rule.name);
    }
  }

  return {
    basePrice,
    finalPrice: Math.max(finalPrice, 0), // Ensure non-negative
    appliedRules,
    discount: basePrice - finalPrice,
    discountPercentage: ((basePrice - finalPrice) / basePrice) * 100
  };
}

// Example pricing rules
const commonPricingRules: Partial<PricingRule>[] = [
  {
    name: 'Peak Hour Surcharge',
    conditions: [{ type: 'time_of_day', operator: 'between', value: ['17:00', '20:00'] }],
    adjustment: { type: 'percentage', value: 1.2 } // 20% increase
  },
  {
    name: 'Early Bird Discount',
    conditions: [{ type: 'time_of_day', operator: 'less_than', value: '10:00' }],
    adjustment: { type: 'percentage', value: 0.9 } // 10% discount
  },
  {
    name: 'Last Minute Booking',
    conditions: [{ type: 'advance_booking', operator: 'less_than', value: '24h' }],
    adjustment: { type: 'percentage', value: 1.15 } // 15% surcharge
  },
  {
    name: 'High Demand Pricing',
    conditions: [{ type: 'demand_level', operator: 'greater_than', value: 0.8 }],
    adjustment: { type: 'percentage', value: 1.3, maxAdjustment: 50 } // 30% increase, max $50
  }
];
```

### 7. Advanced Analytics & Business Intelligence

**Feature Description**: Comprehensive analytics dashboard with actionable business insights.

**User Stories**:
- As a business owner, I want to see booking trends so I can optimize my schedule
- As a business owner, I want to track revenue by service so I can focus on profitable offerings
- As a business owner, I want to identify my best customers so I can reward them

**Functional Requirements**:

**Analytics Data Collection**
```typescript
// Event tracking system
interface AnalyticsEvent {
  id: string;
  businessId: string;
  type: EventType;
  timestamp: string;
  data: Record<string, any>;
  sessionId?: string;
  userId?: string;
  customerId?: string;
}

enum EventType {
  // Booking events
  BOOKING_CREATED = 'booking_created',
  BOOKING_CONFIRMED = 'booking_confirmed',
  BOOKING_CANCELLED = 'booking_cancelled',
  BOOKING_COMPLETED = 'booking_completed',
  BOOKING_NO_SHOW = 'booking_no_show',

  // Customer events
  CUSTOMER_CREATED = 'customer_created',
  CUSTOMER_UPDATED = 'customer_updated',

  // Business events
  SERVICE_CREATED = 'service_created',
  STAFF_ADDED = 'staff_added',

  // Widget events
  WIDGET_VIEWED = 'widget_viewed',
  WIDGET_SERVICE_SELECTED = 'widget_service_selected',
  WIDGET_TIME_SELECTED = 'widget_time_selected',
  WIDGET_BOOKING_ABANDONED = 'widget_booking_abandoned'
}

// Real-time metrics collection
interface MetricsCollector {
  increment(metric: string, tags?: Record<string, string>): void;
  gauge(metric: string, value: number, tags?: Record<string, string>): void;
  timing(metric: string, duration: number, tags?: Record<string, string>): void;
  histogram(metric: string, value: number, tags?: Record<string, string>): void;
}

// Key business metrics
const businessMetrics = {
  // Revenue metrics
  'revenue.daily': { type: 'gauge', description: 'Daily revenue in cents' },
  'revenue.per_booking': { type: 'histogram', description: 'Revenue per booking' },

  // Booking metrics
  'bookings.created': { type: 'counter', description: 'Total bookings created' },
  'bookings.completion_rate': { type: 'gauge', description: 'Booking completion rate' },
  'bookings.no_show_rate': { type: 'gauge', description: 'No-show rate percentage' },

  // Customer metrics
  'customers.new': { type: 'counter', description: 'New customers acquired' },
  'customers.retention_rate': { type: 'gauge', description: 'Customer retention rate' },
  'customers.lifetime_value': { type: 'histogram', description: 'Customer lifetime value' },

  // Staff metrics
  'staff.utilization': { type: 'gauge', description: 'Staff utilization percentage' },
  'staff.efficiency': { type: 'gauge', description: 'Staff efficiency score' },

  // Widget metrics
  'widget.conversion_rate': { type: 'gauge', description: 'Widget conversion rate' },
  'widget.abandonment_rate': { type: 'gauge', description: 'Booking abandonment rate' }
};
```

**Dashboard & Reporting System**
```typescript
interface AnalyticsDashboard {
  id: string;
  businessId: string;
  name: string;
  widgets: DashboardWidget[];
  layout: DashboardLayout;
  isDefault: boolean;
  createdBy: string;
}

interface DashboardWidget {
  id: string;
  type: WidgetType;
  title: string;
  config: WidgetConfig;
  position: { x: number; y: number; width: number; height: number };
}

enum WidgetType {
  METRIC_CARD = 'metric_card',
  LINE_CHART = 'line_chart',
  BAR_CHART = 'bar_chart',
  PIE_CHART = 'pie_chart',
  TABLE = 'table',
  HEATMAP = 'heatmap',
  FUNNEL = 'funnel'
}

interface WidgetConfig {
  metrics: string[];
  dimensions?: string[];
  filters?: AnalyticsFilter[];
  timeRange: TimeRange;
  aggregation?: 'sum' | 'average' | 'count' | 'min' | 'max';
  compareToLast?: boolean; // Compare to previous period
}

interface AnalyticsFilter {
  field: string;
  operator: 'equals' | 'not_equals' | 'greater_than' | 'less_than' | 'in' | 'not_in';
  value: any;
}

// Pre-built dashboard templates
const dashboardTemplates: Partial<AnalyticsDashboard>[] = [
  {
    name: 'Business Overview',
    widgets: [
      {
        type: WidgetType.METRIC_CARD,
        title: 'Total Revenue',
        config: { metrics: ['revenue.total'], timeRange: { period: 'last_30_days' } }
      },
      {
        type: WidgetType.METRIC_CARD,
        title: 'Total Bookings',
        config: { metrics: ['bookings.total'], timeRange: { period: 'last_30_days' } }
      },
      {
        type: WidgetType.LINE_CHART,
        title: 'Daily Bookings',
        config: {
          metrics: ['bookings.created'],
          dimensions: ['date'],
          timeRange: { period: 'last_30_days' },
          aggregation: 'count'
        }
      },
      {
        type: WidgetType.PIE_CHART,
        title: 'Revenue by Service',
        config: {
          metrics: ['revenue.total'],
          dimensions: ['service_name'],
          timeRange: { period: 'last_30_days' }
        }
      }
    ]
  },
  {
    name: 'Customer Analytics',
    widgets: [
      {
        type: WidgetType.METRIC_CARD,
        title: 'New Customers',
        config: { metrics: ['customers.new'], timeRange: { period: 'last_30_days' } }
      },
      {
        type: WidgetType.METRIC_CARD,
        title: 'Customer Retention',
        config: { metrics: ['customers.retention_rate'], timeRange: { period: 'last_30_days' } }
      },
      {
        type: WidgetType.TABLE,
        title: 'Top Customers',
        config: {
          metrics: ['revenue.total', 'bookings.count'],
          dimensions: ['customer_name'],
          timeRange: { period: 'last_12_months' }
        }
      }
    ]
  }
];
```

**Automated Insights & Recommendations**
```typescript
interface BusinessInsight {
  id: string;
  businessId: string;
  type: InsightType;
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  confidence: number; // 0-1
  recommendations: InsightRecommendation[];
  data: Record<string, any>; // Supporting data
  createdAt: string;
  dismissedAt?: string;
}

enum InsightType {
  REVENUE_OPPORTUNITY = 'revenue_opportunity',
  EFFICIENCY_IMPROVEMENT = 'efficiency_improvement',
  CUSTOMER_RETENTION = 'customer_retention',
  DEMAND_PATTERN = 'demand_pattern',
  PRICING_OPTIMIZATION = 'pricing_optimization',
  STAFF_PERFORMANCE = 'staff_performance',
  SEASONAL_TREND = 'seasonal_trend'
}

interface InsightRecommendation {
  action: string;
  expectedImpact: string;
  difficulty: 'easy' | 'medium' | 'hard';
  timeToImplement: string;
}

// Automated insight generation
async function generateBusinessInsights(businessId: string): Promise<BusinessInsight[]> {
  const insights: BusinessInsight[] = [];

  // Revenue opportunity insights
  const revenueOpportunities = await findRevenueOpportunities(businessId);
  insights.push(...revenueOpportunities);

  // Efficiency improvements
  const efficiencyInsights = await analyzeOperationalEfficiency(businessId);
  insights.push(...efficiencyInsights);

  // Customer retention opportunities
  const retentionInsights = await analyzeCustomerRetention(businessId);
  insights.push(...retentionInsights);

  return insights.sort((a, b) => {
    // Sort by impact and confidence
    const aScore = getInsightScore(a);
    const bScore = getInsightScore(b);
    return bScore - aScore;
  });
}

// Example insight: Peak hour optimization
async function findPeakHourOpportunities(businessId: string): Promise<BusinessInsight[]> {
  const bookingData = await getBookingPatterns(businessId, { last: '90_days' });
  const peakHours = identifyPeakHours(bookingData);
  const currentPricing = await getCurrentPricing(businessId);

  if (peakHours.length > 0 && !currentPricing.hasPeakPricing) {
    return [{
      type: InsightType.REVENUE_OPPORTUNITY,
      title: 'Peak Hour Pricing Opportunity',
      description: `You have consistent high demand during ${peakHours.join(', ')} but aren't using peak pricing. This could increase revenue by an estimated 15-25%.`,
      impact: 'high',
      confidence: 0.85,
      recommendations: [
        {
          action: 'Enable dynamic pricing for peak hours',
          expectedImpact: 'Increase revenue by 15-25% during busy periods',
          difficulty: 'easy',
          timeToImplement: '5 minutes'
        }
      ],
      data: { peakHours, demandData: bookingData }
    }];
  }

  return [];
}
```

This comprehensive feature specification provides the foundation for building a sophisticated booking management system that can compete with and exceed existing solutions in the market.