# API Specification - NajCalendar

## API Overview

NajCalendar provides a type-safe tRPC API for all client-server communication, with REST endpoints available for external integrations and webhook delivery.

### Base URLs
- **Development**: `http://localhost:3000/api/trpc`
- **Production**: `https://najcalendar.com/api/trpc`
- **REST API**: `https://najcalendar.com/api/rest/v1`

### Authentication
- **Internal**: NextAuth.js session-based authentication
- **External**: API key authentication for REST endpoints

## tRPC Router Structure

```typescript
export const appRouter = createTRPCRouter({
  // Authentication & user management
  auth: authRouter,
  user: userRouter,

  // Core business entities
  business: businessRouter,
  location: locationRouter,
  service: serviceRouter,
  staff: staffRouter,
  customer: customerRouter,

  // Booking system
  booking: bookingRouter,
  availability: availabilityRouter,
  waitlist: waitlistRouter,

  // Communications
  notification: notificationRouter,
  template: templateRouter,

  // Analytics and reporting
  analytics: analyticsRouter,
  metrics: metricsRouter,

  // System utilities
  upload: uploadRouter,
  webhook: webhookRouter,
});

export type AppRouter = typeof appRouter;
```

## Authentication API

### auth Router

```typescript
// Sign in with email
auth.signIn.useMutation({
  email: string;
  password?: string; // Optional for passwordless
});

// Sign up new user
auth.signUp.useMutation({
  email: string;
  password?: string;
  firstName?: string;
  lastName?: string;
});

// Verify email token
auth.verifyEmail.useMutation({
  token: string;
});

// Request password reset
auth.requestPasswordReset.useMutation({
  email: string;
});

// Reset password with token
auth.resetPassword.useMutation({
  token: string;
  newPassword: string;
});

// Sign out
auth.signOut.useMutation();
```

### user Router

```typescript
// Get current user profile
user.me.useQuery();

// Update user profile
user.update.useMutation({
  firstName?: string;
  lastName?: string;
  phone?: string;
  timezone?: string;
  locale?: string;
});

// Upload user avatar
user.uploadAvatar.useMutation({
  file: File;
});

// List user's businesses
user.businesses.useQuery();
```

## Business Management API

### business Router

```typescript
// Create new business
business.create.useMutation({
  name: string;
  slug: string;
  industry?: string;
  timezone?: string;
  phone?: string;
  email?: string;
});

// Get business by ID or slug
business.get.useQuery({
  id?: string;
  slug?: string;
});

// Update business
business.update.useMutation({
  id: string;
  name?: string;
  description?: string;
  website?: string;
  phone?: string;
  email?: string;
  settings?: BusinessSettings;
});

// List user's businesses
business.list.useQuery();

// Delete business
business.delete.useMutation({
  id: string;
});

// Invite user to business
business.inviteUser.useMutation({
  businessId: string;
  email: string;
  role: 'admin' | 'staff' | 'viewer';
  permissions?: Record<string, boolean>;
});

// Update user role in business
business.updateUserRole.useMutation({
  businessId: string;
  userId: string;
  role: string;
  permissions?: Record<string, boolean>;
});

// Remove user from business
business.removeUser.useMutation({
  businessId: string;
  userId: string;
});
```

### location Router

```typescript
// Create location
location.create.useMutation({
  businessId: string;
  name: string;
  address?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
  phone?: string;
  timezone?: string;
});

// Get location details
location.get.useQuery({
  id: string;
});

// Update location
location.update.useMutation({
  id: string;
  name?: string;
  address?: string;
  phone?: string;
  settings?: LocationSettings;
});

// List business locations
location.list.useQuery({
  businessId: string;
});

// Delete location
location.delete.useMutation({
  id: string;
});
```

### service Router

```typescript
// Create service
service.create.useMutation({
  locationId: string;
  name: string;
  description?: string;
  durationMinutes: number;
  priceCents?: number;
  depositCents?: number;
  color?: string;
  category?: string;
  maxAdvanceDays?: number;
  minAdvanceHours?: number;
  maxParticipants?: number;
});

// Get service details
service.get.useQuery({
  id: string;
});

// Update service
service.update.useMutation({
  id: string;
  name?: string;
  description?: string;
  durationMinutes?: number;
  priceCents?: number;
  settings?: ServiceSettings;
});

// List location services
service.list.useQuery({
  locationId: string;
  isActive?: boolean;
});

// Delete service
service.delete.useMutation({
  id: string;
});

// Bulk update service order
service.updateOrder.useMutation({
  serviceIds: string[];
});
```

### staff Router

```typescript
// Create staff member
staff.create.useMutation({
  locationId: string;
  name: string;
  email?: string;
  phone?: string;
  title?: string;
  bio?: string;
  hourlyRateCents?: number;
  commissionRate?: number;
  serviceIds?: string[]; // services this staff can provide
});

// Get staff details
staff.get.useQuery({
  id: string;
});

// Update staff
staff.update.useMutation({
  id: string;
  name?: string;
  email?: string;
  phone?: string;
  title?: string;
  bio?: string;
  isBookable?: boolean;
  isActive?: boolean;
});

// List location staff
staff.list.useQuery({
  locationId: string;
  isActive?: boolean;
});

// Update staff services
staff.updateServices.useMutation({
  staffId: string;
  serviceIds: string[];
});

// Delete staff member
staff.delete.useMutation({
  id: string;
});
```

## Availability Management API

### availability Router

```typescript
// Set weekly availability rules
availability.setWeeklyRules.useMutation({
  staffId: string;
  rules: Array<{
    dayOfWeek: number; // 0-6
    startTime: string; // "09:00"
    endTime: string; // "17:00"
    breakStartTime?: string;
    breakEndTime?: string;
    isAvailable: boolean;
  }>;
});

// Add availability exception
availability.addException.useMutation({
  staffId: string;
  date: string; // "2024-01-15"
  startTime?: string;
  endTime?: string;
  isAvailable: boolean;
  reason?: string;
});

// Get staff availability
availability.getStaffAvailability.useQuery({
  staffId: string;
  startDate: string;
  endDate: string;
});

// Check time slot availability
availability.checkSlot.useQuery({
  staffId: string;
  serviceId: string;
  startTime: string; // ISO datetime
  endTime: string;
});

// Get available time slots
availability.getAvailableSlots.useQuery({
  locationId: string;
  serviceId: string;
  staffId?: string;
  date: string;
  timezone: string;
});

// Bulk check availability
availability.checkMultipleSlots.useMutation({
  checks: Array<{
    staffId: string;
    serviceId: string;
    startTime: string;
    endTime: string;
  }>;
});
```

## Customer Management API

### customer Router

```typescript
// Create or update customer
customer.upsert.useMutation({
  businessId: string;
  email?: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
  dateOfBirth?: string;
  address?: string;
  notes?: string;
  tags?: string;
  customFields?: Record<string, any>;
});

// Get customer details
customer.get.useQuery({
  id: string;
});

// Search customers
customer.search.useQuery({
  businessId: string;
  query?: string; // search name, email, phone
  tags?: string[];
  limit?: number;
  offset?: number;
});

// List customers
customer.list.useQuery({
  businessId: string;
  limit?: number;
  offset?: number;
  sortBy?: 'name' | 'lastVisit' | 'totalBookings';
  sortOrder?: 'asc' | 'desc';
});

// Update customer
customer.update.useMutation({
  id: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  notes?: string;
  tags?: string;
  customFields?: Record<string, any>;
});

// Get customer booking history
customer.bookingHistory.useQuery({
  customerId: string;
  limit?: number;
  offset?: number;
});

// Get customer metrics
customer.metrics.useQuery({
  customerId: string;
});

// Delete customer (GDPR compliance)
customer.delete.useMutation({
  id: string;
  reason: string;
});
```

## Booking System API

### booking Router

```typescript
// Create booking
booking.create.useMutation({
  customerId: string;
  serviceId: string;
  staffId: string;
  startTime: string; // ISO datetime
  timezone: string;
  customerNotes?: string;
  sendConfirmation?: boolean;
});

// Get booking details
booking.get.useQuery({
  id: string;
});

// Update booking
booking.update.useMutation({
  id: string;
  startTime?: string;
  staffId?: string;
  customerNotes?: string;
  staffNotes?: string;
  status?: BookingStatus;
});

// Cancel booking
booking.cancel.useMutation({
  id: string;
  reason?: string;
  sendNotification?: boolean;
  refundDeposit?: boolean;
});

// Reschedule booking
booking.reschedule.useMutation({
  id: string;
  newStartTime: string;
  newStaffId?: string;
  sendNotification?: boolean;
});

// Complete booking
booking.complete.useMutation({
  id: string;
  actualEndTime?: string;
  staffNotes?: string;
  noShow?: boolean;
});

// List bookings
booking.list.useQuery({
  businessId?: string;
  locationId?: string;
  staffId?: string;
  customerId?: string;
  startDate: string;
  endDate: string;
  status?: BookingStatus[];
  limit?: number;
  offset?: number;
});

// Get booking conflicts
booking.checkConflicts.useQuery({
  staffId: string;
  startTime: string;
  endTime: string;
  excludeBookingId?: string;
});

// Bulk operations
booking.bulkUpdate.useMutation({
  bookingIds: string[];
  updates: {
    status?: BookingStatus;
    staffNotes?: string;
  };
});

// Get booking statistics
booking.stats.useQuery({
  businessId: string;
  startDate: string;
  endDate: string;
  groupBy?: 'day' | 'week' | 'month';
});
```

### waitlist Router

```typescript
// Add customer to waitlist
waitlist.add.useMutation({
  customerId: string;
  serviceId: string;
  staffId?: string;
  preferredStartTime: string;
  preferredEndTime?: string;
  flexibleTiming?: boolean;
  expiresAt?: string;
});

// Get waitlist entries
waitlist.list.useQuery({
  businessId: string;
  serviceId?: string;
  staffId?: string;
});

// Notify waitlist when slot available
waitlist.notifyAvailable.useMutation({
  waitlistEntryId: string;
  availableSlot: {
    startTime: string;
    endTime: string;
    staffId: string;
  };
});

// Remove from waitlist
waitlist.remove.useMutation({
  id: string;
});
```

## Notification System API

### notification Router

```typescript
// Send notification
notification.send.useMutation({
  businessId: string;
  customerId: string;
  type: NotificationType;
  channel: 'email' | 'sms' | 'push';
  templateData?: Record<string, any>;
  scheduledAt?: string;
});

// Get notification history
notification.list.useQuery({
  businessId: string;
  customerId?: string;
  bookingId?: string;
  type?: NotificationType;
  status?: NotificationStatus;
  limit?: number;
  offset?: number;
});

// Retry failed notification
notification.retry.useMutation({
  id: string;
});

// Cancel scheduled notification
notification.cancel.useMutation({
  id: string;
});

// Get notification statistics
notification.stats.useQuery({
  businessId: string;
  startDate: string;
  endDate: string;
});
```

### template Router

```typescript
// Create notification template
template.create.useMutation({
  businessId: string;
  name: string;
  type: NotificationType;
  channel: 'email' | 'sms';
  subject?: string; // for email
  template: string;
  isActive?: boolean;
});

// Get template
template.get.useQuery({
  id: string;
});

// Update template
template.update.useMutation({
  id: string;
  name?: string;
  subject?: string;
  template?: string;
  isActive?: boolean;
});

// List business templates
template.list.useQuery({
  businessId: string;
  type?: NotificationType;
  channel?: 'email' | 'sms';
});

// Preview template with data
template.preview.useMutation({
  templateId: string;
  sampleData: Record<string, any>;
});

// Delete template
template.delete.useMutation({
  id: string;
});
```

## Analytics & Reporting API

### analytics Router

```typescript
// Get business overview
analytics.overview.useQuery({
  businessId: string;
  startDate: string;
  endDate: string;
});

// Get booking analytics
analytics.bookings.useQuery({
  businessId: string;
  startDate: string;
  endDate: string;
  groupBy: 'day' | 'week' | 'month';
  metrics: ('count' | 'revenue' | 'completion_rate' | 'no_show_rate')[];
});

// Get customer analytics
analytics.customers.useQuery({
  businessId: string;
  startDate: string;
  endDate: string;
  metrics: ('new' | 'returning' | 'retention' | 'lifetime_value')[];
});

// Get service performance
analytics.services.useQuery({
  businessId: string;
  startDate: string;
  endDate: string;
});

// Get staff performance
analytics.staff.useQuery({
  businessId: string;
  startDate: string;
  endDate: string;
  includePayroll?: boolean;
});

// Get revenue analytics
analytics.revenue.useQuery({
  businessId: string;
  startDate: string;
  endDate: string;
  groupBy: 'day' | 'week' | 'month';
  breakdown?: ('service' | 'staff' | 'location')[];
});

// Export analytics data
analytics.export.useMutation({
  businessId: string;
  startDate: string;
  endDate: string;
  format: 'csv' | 'excel' | 'pdf';
  metrics: string[];
});
```

## REST API for External Integrations

### Authentication
```http
POST /api/rest/v1/auth/token
Content-Type: application/json

{
  "api_key": "your_api_key",
  "business_id": "business_uuid"
}

Response:
{
  "access_token": "jwt_token",
  "expires_in": 3600
}
```

### Webhook Endpoints
```http
# Booking webhooks
POST /api/rest/v1/webhooks/booking/created
POST /api/rest/v1/webhooks/booking/updated
POST /api/rest/v1/webhooks/booking/cancelled
POST /api/rest/v1/webhooks/booking/completed

# Customer webhooks
POST /api/rest/v1/webhooks/customer/created
POST /api/rest/v1/webhooks/customer/updated

# Payment webhooks
POST /api/rest/v1/webhooks/payment/completed
POST /api/rest/v1/webhooks/payment/failed
```

### Public Booking Widget API
```http
# Get available time slots (public endpoint)
GET /api/rest/v1/public/availability?business_slug=salon&service_id=uuid&date=2024-01-15

# Create booking (public endpoint)
POST /api/rest/v1/public/bookings
Content-Type: application/json

{
  "business_slug": "salon",
  "service_id": "uuid",
  "staff_id": "uuid",
  "start_time": "2024-01-15T10:00:00Z",
  "customer": {
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "phone": "+1234567890"
  },
  "notes": "First visit"
}
```

## Error Handling

### tRPC Error Format
```typescript
{
  error: {
    code: 'BAD_REQUEST' | 'UNAUTHORIZED' | 'FORBIDDEN' | 'NOT_FOUND' | 'INTERNAL_SERVER_ERROR';
    message: string;
    data?: {
      httpStatus: number;
      path: string;
      stack?: string;
    };
  }
}
```

### REST Error Format
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": [
      {
        "field": "email",
        "message": "Invalid email format"
      }
    ]
  }
}
```

## Rate Limiting

- **Authenticated requests**: 1000 requests/hour per user
- **Public widget API**: 100 requests/hour per IP
- **Webhook endpoints**: 10,000 requests/hour per business

## API Versioning

- tRPC procedures are versioned through router namespaces
- REST API uses URL versioning (`/api/rest/v1/`)
- Breaking changes result in new major versions
- Backward compatibility maintained for at least 12 months

This API specification provides comprehensive access to all NajCalendar functionality while maintaining type safety and performance.