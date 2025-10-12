# User Flows - NajCalendar

## Overview

This document outlines the key user journeys for both business owners and their customers using the NajCalendar platform.

## Business Owner Flows

### 1. Initial Setup & Onboarding

**Goal**: Get a new business owner from signup to first booking capability

```
Start → Sign Up → Email Verification → Business Setup → Location Setup →
Service Creation → Staff Addition → Availability Setup → Widget Integration →
First Test Booking → Setup Complete
```

#### Detailed Flow

**Step 1: Sign Up**
- **Entry Points**: Homepage, marketing site, referral link
- **User Actions**: Enter email, choose password (optional for magic link)
- **System Actions**: Send verification email, create user account
- **Success Criteria**: User receives verification email

**Step 2: Email Verification**
- **User Actions**: Click email link or enter verification code
- **System Actions**: Verify token, activate account
- **Success Criteria**: User redirected to onboarding

**Step 3: Business Setup**
- **User Actions**:
  - Enter business name
  - Choose industry (dropdown with common types)
  - Select timezone
  - Add phone and email (optional)
- **System Actions**: Create business entity, generate unique slug
- **Success Criteria**: Business profile created

**Step 4: Location Setup**
- **User Actions**:
  - Enter location name (can be same as business)
  - Add address (optional but recommended)
  - Confirm timezone
- **System Actions**: Create location entity
- **Success Criteria**: Default location created

**Step 5: Service Creation**
- **User Actions**:
  - Add first service (name, duration, price)
  - Choose service color for calendar
  - Add description (optional)
- **System Actions**: Create service entity
- **Success Criteria**: At least one bookable service exists

**Step 6: Staff Addition**
- **User Actions**:
  - Add staff member (can be themselves)
  - Assign services to staff
  - Upload photo (optional)
- **System Actions**: Create staff entity, link to services
- **Success Criteria**: Bookable staff member exists

**Step 7: Availability Setup**
- **User Actions**:
  - Set weekly working hours
  - Add any time-off exceptions
  - Confirm availability looks correct
- **System Actions**: Create availability rules
- **Success Criteria**: Staff has bookable time slots

**Step 8: Widget Integration**
- **User Actions**:
  - Copy embed code
  - Test booking widget
  - Customize appearance (optional)
- **System Actions**: Generate widget code with business settings
- **Success Criteria**: Functional booking widget available

**Step 9: First Test Booking**
- **User Actions**: Create a test booking to verify system works
- **System Actions**: Process booking, send confirmations
- **Success Criteria**: Complete booking flow works end-to-end

### 2. Daily Booking Management

**Goal**: Efficiently manage day-to-day bookings and schedule

```
Dashboard Login → Today's Schedule Review → Handle New Bookings →
Manage Cancellations/Changes → Update Availability → End of Day Review
```

#### Key Actions Flow

**Morning Routine**
1. **Login** → Dashboard overview
2. **Review Today's Schedule**
   - Check for new overnight bookings
   - Identify any no-shows from yesterday
   - Review customer notes for today's appointments
3. **Prepare for Day**
   - Update any last-minute availability changes
   - Send additional reminders if needed
   - Review customer profiles for personalized service

**During Day**
1. **Handle Walk-ins**
   - Quick booking creation
   - Check for available slots
   - Add customer information
2. **Manage Changes**
   - Process cancellation requests
   - Handle rescheduling requests
   - Update booking statuses (completed, no-show)
3. **Monitor Schedule**
   - Real-time booking notifications
   - Availability adjustments
   - Staff coordination

**Evening Routine**
1. **Day Wrap-up**
   - Mark appointments as completed
   - Add service notes
   - Update customer records
2. **Plan Tomorrow**
   - Review tomorrow's schedule
   - Prepare for appointments
   - Set any availability changes

### 3. Customer Management

**Goal**: Build and maintain customer relationships

```
Customer Discovery → Profile Creation → Service History → Communication →
Retention Activities → Loyalty Building
```

#### Detailed Flow

**New Customer Intake**
1. **First Contact**
   - Customer books online or calls
   - Basic information collection
   - Service preference identification
2. **Profile Creation**
   - Complete customer details
   - Note preferences and allergies
   - Set communication preferences
3. **Service Delivery**
   - Provide excellent service
   - Document service notes
   - Ask for feedback

**Returning Customer Management**
1. **Pre-Service Preparation**
   - Review customer history
   - Check previous service notes
   - Prepare personalized experience
2. **Service Enhancement**
   - Apply learned preferences
   - Suggest complementary services
   - Build relationship
3. **Post-Service Follow-up**
   - Request reviews/feedback
   - Schedule next appointment
   - Send thank you messages

### 4. Business Analytics & Growth

**Goal**: Use data to improve business performance

```
Data Review → Insight Discovery → Strategy Adjustment → Implementation →
Results Monitoring → Optimization
```

#### Analytics Flow

**Weekly Review**
1. **Performance Metrics**
   - Booking volume trends
   - Revenue analysis
   - Customer retention rates
   - No-show patterns
2. **Identify Opportunities**
   - Peak/slow time analysis
   - Service popularity trends
   - Staff utilization rates
3. **Strategic Planning**
   - Pricing adjustments
   - Service modifications
   - Schedule optimization

**Monthly Analysis**
1. **Business Health Check**
   - Customer lifetime value
   - Acquisition vs retention
   - Profitability by service
2. **Growth Planning**
   - Capacity optimization
   - New service opportunities
   - Staff expansion needs

## Customer Booking Flows

### 1. New Customer Booking

**Goal**: Convert first-time visitor to confirmed booking

```
Service Discovery → Provider Research → Time Selection → Contact Information →
Booking Confirmation → Calendar Integration → Service Preparation
```

#### Detailed Flow

**Step 1: Service Discovery**
- **Entry Points**: Google search, social media, referral, business website
- **User Actions**: Browse services, read descriptions, check prices
- **Decision Factors**: Service type, price, availability, reviews
- **Success Criteria**: User finds desired service

**Step 2: Provider Research**
- **User Actions**:
  - View staff profiles
  - Read reviews and testimonials
  - Check business information
- **Decision Factors**: Staff expertise, business reputation, location
- **Success Criteria**: User trusts provider

**Step 3: Time Selection**
- **User Actions**:
  - Choose preferred date
  - Select from available time slots
  - Optionally specify staff preference
- **System Actions**: Real-time availability checking
- **Success Criteria**: Suitable time slot found

**Step 4: Contact Information**
- **User Actions**:
  - Enter name, phone, email
  - Add any special requests or notes
  - Agree to terms and policies
- **System Actions**: Create or update customer profile
- **Success Criteria**: Valid contact information provided

**Step 5: Booking Confirmation**
- **User Actions**: Review and confirm booking details
- **System Actions**:
  - Create booking record
  - Send confirmation email/SMS
  - Update availability calendar
- **Success Criteria**: Booking successfully created and confirmed

**Step 6: Calendar Integration**
- **User Actions**: Add to personal calendar (optional)
- **System Actions**: Provide calendar file or integration
- **Success Criteria**: Customer has appointment in their calendar

**Step 7: Service Preparation**
- **User Actions**: Follow any pre-service instructions
- **System Actions**: Send reminder notifications
- **Success Criteria**: Customer arrives prepared for service

### 2. Returning Customer Quick Booking

**Goal**: Enable fast, convenient rebooking for existing customers

```
Service Recognition → Quick Authentication → Preference Application →
Fast Time Selection → One-Click Confirmation → Done
```

#### Optimized Flow

**Step 1: Recognition**
- **System Actions**: Recognize returning customer (email/phone)
- **User Experience**: Personalized greeting, service suggestions
- **Prefilled Data**: Previous service preferences, contact details

**Step 2: Quick Selection**
- **User Actions**: Confirm or modify service selection
- **System Suggestions**:
  - "Book your usual haircut with Sarah?"
  - Suggest optimal time based on history
- **Fast Path**: One-click rebooking of exact previous service

**Step 3: Express Confirmation**
- **User Actions**: Confirm time and details
- **System Actions**: Process booking with minimal friction
- **Success Criteria**: Booking completed in <30 seconds

### 3. Group Booking Flow

**Goal**: Enable booking for multiple people simultaneously

```
Group Size Selection → Service Coordination → Time Synchronization →
Contact Collection → Payment Coordination → Group Confirmation
```

#### Complex Flow Management

**Step 1: Group Definition**
- **User Actions**: Specify number of people, relationship
- **Service Coordination**: Select same or different services
- **Special Considerations**: Group discounts, synchronized timing

**Step 2: Scheduling Coordination**
- **Constraint Management**: Find time that works for all participants
- **Staff Allocation**: Ensure adequate staff availability
- **Timing Options**: Simultaneous vs. sequential appointments

**Step 3: Information Collection**
- **Contact Details**: Collect info for each participant
- **Preferences**: Individual service customizations
- **Communication**: Designate primary contact person

### 4. Cancellation & Rescheduling

**Goal**: Handle booking changes with minimal friction

```
Change Request → Authentication → Availability Check → Option Presentation →
Selection → Confirmation → Notification Update
```

#### Change Management Flow

**Cancellation Flow**
1. **Access Method**
   - Email link from confirmation
   - SMS link with booking details
   - Phone call to business
2. **Verification**
   - Verify customer identity
   - Confirm booking details
3. **Cancellation Process**
   - Apply cancellation policy
   - Process any refunds needed
   - Send cancellation confirmation
   - Free up calendar slot

**Rescheduling Flow**
1. **Current Booking Review**
   - Show current booking details
   - Explain any change policies
2. **New Time Selection**
   - Show available alternatives
   - Consider customer preferences
   - Apply any rescheduling fees
3. **Confirmation Process**
   - Update booking record
   - Send new confirmation
   - Update all calendars

## Mobile-Specific Flows

### Mobile Booking Optimization

**Touch-Optimized Interactions**
- Large tap targets (44px minimum)
- Swipe gestures for calendar navigation
- Pull-to-refresh for real-time updates
- Thumb-zone optimization for one-handed use

**Reduced Friction**
- Auto-fill from device contacts
- Calendar integration
- Location services for directions
- Push notifications for reminders

**Progressive Enhancement**
- Works offline for viewing bookings
- Sync when connection restored
- Smart caching of user data
- Background updates

## Error Handling Flows

### Common Error Scenarios

**Booking Conflicts**
```
Conflict Detection → Alternative Suggestion → User Choice →
Resolution → Confirmation
```

**Payment Failures**
```
Failure Detection → Error Explanation → Alternative Methods →
Retry Process → Success Confirmation
```

**System Downtime**
```
Downtime Detection → User Notification → Offline Capability →
Manual Backup Process → Recovery
```

### Recovery Strategies

**Graceful Degradation**
- Core booking functionality always available
- Progressive enhancement for advanced features
- Clear error messages with next steps
- Alternative contact methods provided

**Data Recovery**
- Auto-save form progress
- Session restoration after errors
- Backup booking methods (phone, email)
- Clear recovery instructions

## Performance Optimization

### Loading State Management

**Progressive Loading**
- Critical path prioritization
- Skeleton screens during load
- Incremental data loading
- Background prefetching

**Perceived Performance**
- Optimistic UI updates
- Instant feedback for interactions
- Smooth transitions and animations
- Loading state communication

### Conversion Optimization

**Funnel Analysis**
- Track drop-off points
- A/B testing for improvements
- Personalization opportunities
- Friction reduction strategies

**Success Metrics**
- Booking completion rates
- Time to complete booking
- Customer satisfaction scores
- Return booking rates

This comprehensive flow documentation ensures smooth user experiences across all NajCalendar interactions while maintaining high conversion rates and customer satisfaction.