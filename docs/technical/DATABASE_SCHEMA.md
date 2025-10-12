# Database Schema - NajCalendar

## Schema Overview

The NajCalendar database is designed to support multi-tenant booking management with the following core entities:

- **Businesses** - Top-level organizations
- **Locations** - Physical locations within businesses
- **Services** - Bookable services offered at locations
- **Staff** - Service providers
- **Customers** - End users booking services
- **Bookings** - Scheduled appointments
- **Users** - System users (business owners, staff)

## Core Entity Relationships

```
Users ──────┐
            ├──── Businesses ──── Locations ──── Services
            │                          │
            │                          └──── Staff ──── Bookings
            │                                              │
            └──── Customers ─────────────────────────────────┘
```

## Complete Schema Definition

### User Management

```sql
-- System users (business owners, staff members)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255), -- NULL for OAuth-only users
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    avatar_url VARCHAR(500),
    email_verified BOOLEAN DEFAULT false,
    phone VARCHAR(50),
    timezone VARCHAR(50) DEFAULT 'UTC',
    locale VARCHAR(10) DEFAULT 'en',
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- OAuth provider accounts
CREATE TABLE accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL, -- oauth, email, etc.
    provider VARCHAR(50) NOT NULL, -- google, facebook, etc.
    provider_account_id VARCHAR(255) NOT NULL,
    refresh_token TEXT,
    access_token TEXT,
    expires_at BIGINT,
    token_type VARCHAR(50),
    scope VARCHAR(255),
    id_token TEXT,
    session_state VARCHAR(255),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(provider, provider_account_id)
);

-- User sessions
CREATE TABLE sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_token VARCHAR(255) UNIQUE NOT NULL,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    expires TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Email verification tokens
CREATE TABLE verification_tokens (
    identifier VARCHAR(255) NOT NULL, -- email address
    token VARCHAR(255) UNIQUE NOT NULL,
    expires TIMESTAMPTZ NOT NULL,
    PRIMARY KEY (identifier, token)
);
```

### Business Structure

```sql
-- Top-level business entities
CREATE TABLE businesses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL, -- URL-friendly identifier
    description TEXT,
    industry VARCHAR(100), -- beauty, healthcare, fitness, etc.
    website VARCHAR(500),
    phone VARCHAR(50),
    email VARCHAR(255),
    logo_url VARCHAR(500),
    timezone VARCHAR(50) DEFAULT 'UTC',
    currency VARCHAR(3) DEFAULT 'USD',
    subscription_tier VARCHAR(50) DEFAULT 'free', -- free, pro, business
    subscription_expires_at TIMESTAMPTZ,
    settings JSONB DEFAULT '{}', -- booking rules, branding, etc.
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- User access to businesses
CREATE TABLE user_businesses (
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
    role VARCHAR(50) DEFAULT 'owner', -- owner, admin, staff, viewer
    permissions JSONB DEFAULT '{}', -- granular permissions
    invited_by UUID REFERENCES users(id),
    invited_at TIMESTAMPTZ,
    accepted_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (user_id, business_id)
);

-- Business locations/branches
CREATE TABLE locations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    postal_code VARCHAR(20),
    country VARCHAR(2), -- ISO country code
    phone VARCHAR(50),
    email VARCHAR(255),
    timezone VARCHAR(50),
    coordinates POINT, -- PostGIS for location-based features
    settings JSONB DEFAULT '{}', -- location-specific settings
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Services & Staff

```sql
-- Services offered by locations
CREATE TABLE services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    location_id UUID REFERENCES locations(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    duration_minutes INTEGER NOT NULL CHECK (duration_minutes > 0),
    buffer_minutes INTEGER DEFAULT 0, -- time between appointments
    price_cents INTEGER DEFAULT 0,
    deposit_cents INTEGER DEFAULT 0, -- required deposit
    color VARCHAR(7) DEFAULT '#3B82F6', -- hex color for calendar
    category VARCHAR(100),
    max_advance_days INTEGER, -- how far in advance can be booked
    min_advance_hours INTEGER DEFAULT 0, -- minimum notice required
    max_participants INTEGER DEFAULT 1, -- for group services
    requires_approval BOOLEAN DEFAULT false,
    online_booking_enabled BOOLEAN DEFAULT true,
    settings JSONB DEFAULT '{}', -- service-specific settings
    is_active BOOLEAN DEFAULT true,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Staff members who provide services
CREATE TABLE staff (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    location_id UUID REFERENCES locations(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL, -- linked user account
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(50),
    title VARCHAR(100), -- job title
    bio TEXT,
    avatar_url VARCHAR(500),
    color VARCHAR(7) DEFAULT '#10B981', -- calendar color
    hourly_rate_cents INTEGER, -- for payroll/reporting
    commission_rate DECIMAL(5,4), -- 0.0000 to 1.0000
    is_bookable BOOLEAN DEFAULT true, -- can customers book with this staff?
    is_active BOOLEAN DEFAULT true,
    settings JSONB DEFAULT '{}',
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Which staff members can provide which services
CREATE TABLE staff_services (
    staff_id UUID REFERENCES staff(id) ON DELETE CASCADE,
    service_id UUID REFERENCES services(id) ON DELETE CASCADE,
    is_primary BOOLEAN DEFAULT false, -- preferred staff for this service
    price_override_cents INTEGER, -- staff-specific pricing
    created_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (staff_id, service_id)
);
```

### Availability Management

```sql
-- Regular weekly availability patterns
CREATE TABLE availability_rules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    staff_id UUID REFERENCES staff(id) ON DELETE CASCADE,
    day_of_week INTEGER NOT NULL CHECK (day_of_week BETWEEN 0 AND 6), -- 0 = Sunday
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    is_available BOOLEAN DEFAULT true,
    break_start_time TIME, -- optional break period
    break_end_time TIME,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT valid_time_range CHECK (start_time < end_time),
    CONSTRAINT valid_break_time CHECK (
        (break_start_time IS NULL AND break_end_time IS NULL) OR
        (break_start_time IS NOT NULL AND break_end_time IS NOT NULL AND
         break_start_time > start_time AND break_end_time < end_time)
    )
);

-- One-time availability exceptions (holidays, sick days, special hours)
CREATE TABLE availability_exceptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    staff_id UUID REFERENCES staff(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    start_time TIME, -- NULL means unavailable all day
    end_time TIME,
    is_available BOOLEAN DEFAULT false,
    reason VARCHAR(255), -- holiday, sick, vacation, etc.
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT valid_exception_time CHECK (
        (start_time IS NULL AND end_time IS NULL) OR
        (start_time IS NOT NULL AND end_time IS NOT NULL AND start_time < end_time)
    )
);

-- Recurring time blocks (e.g., "first Monday of every month")
CREATE TABLE recurring_blocks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    staff_id UUID REFERENCES staff(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    recurrence_rule VARCHAR(500), -- RRULE format
    duration_minutes INTEGER NOT NULL,
    is_available BOOLEAN DEFAULT false, -- usually blocking time
    color VARCHAR(7) DEFAULT '#EF4444',
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Customer Management

```sql
-- Customer profiles
CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
    email VARCHAR(255),
    phone VARCHAR(50),
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    date_of_birth DATE,
    gender VARCHAR(20),
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    postal_code VARCHAR(20),
    country VARCHAR(2),
    notes TEXT, -- staff notes about customer
    tags VARCHAR(500), -- comma-separated tags
    preferred_language VARCHAR(10) DEFAULT 'en',
    communication_preferences JSONB DEFAULT '{}', -- email, sms, push preferences
    marketing_opt_in BOOLEAN DEFAULT false,
    no_show_count INTEGER DEFAULT 0,
    late_cancellation_count INTEGER DEFAULT 0,
    total_bookings INTEGER DEFAULT 0,
    total_spent_cents INTEGER DEFAULT 0,
    average_rating DECIMAL(3,2), -- 1.00 to 5.00
    last_visit_date DATE,
    referral_source VARCHAR(100),
    custom_fields JSONB DEFAULT '{}', -- business-defined fields
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT customers_contact_check CHECK (email IS NOT NULL OR phone IS NOT NULL)
);

-- Customer preferences and history
CREATE TABLE customer_preferences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    staff_id UUID REFERENCES staff(id) ON DELETE CASCADE, -- preferred staff
    service_id UUID REFERENCES services(id) ON DELETE CASCADE, -- preferred service
    preference_type VARCHAR(50), -- preferred_staff, preferred_time, etc.
    preference_value VARCHAR(255),
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Booking System

```sql
-- Main bookings table
CREATE TABLE bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
    location_id UUID REFERENCES locations(id) ON DELETE CASCADE,
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    service_id UUID REFERENCES services(id) ON DELETE RESTRICT,
    staff_id UUID REFERENCES staff(id) ON DELETE RESTRICT,
    start_time TIMESTAMPTZ NOT NULL,
    end_time TIMESTAMPTZ NOT NULL,
    timezone VARCHAR(50) NOT NULL,
    status VARCHAR(20) DEFAULT 'confirmed' CHECK (
        status IN ('confirmed', 'cancelled', 'completed', 'no_show', 'rescheduled', 'pending')
    ),
    cancellation_reason VARCHAR(255),
    cancelled_at TIMESTAMPTZ,
    cancelled_by UUID REFERENCES users(id),
    price_cents INTEGER DEFAULT 0,
    deposit_paid_cents INTEGER DEFAULT 0,
    payment_status VARCHAR(20) DEFAULT 'pending' CHECK (
        payment_status IN ('pending', 'paid', 'partial', 'refunded', 'failed')
    ),
    booking_source VARCHAR(50) DEFAULT 'online', -- online, phone, walk_in, api
    customer_notes TEXT, -- notes from customer
    staff_notes TEXT, -- internal notes
    reminder_sent_at TIMESTAMPTZ,
    confirmation_sent_at TIMESTAMPTZ,
    rating INTEGER CHECK (rating BETWEEN 1 AND 5),
    review TEXT,
    review_date TIMESTAMPTZ,
    metadata JSONB DEFAULT '{}', -- flexible additional data
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT booking_time_valid CHECK (start_time < end_time)
);

-- Booking history for audit trail
CREATE TABLE booking_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID REFERENCES bookings(id) ON DELETE CASCADE,
    changed_by UUID REFERENCES users(id),
    change_type VARCHAR(50), -- created, updated, cancelled, completed
    old_values JSONB,
    new_values JSONB,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Waitlist for fully booked times
CREATE TABLE waitlist_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    service_id UUID REFERENCES services(id) ON DELETE CASCADE,
    staff_id UUID REFERENCES staff(id) ON DELETE CASCADE,
    preferred_start_time TIMESTAMPTZ,
    preferred_end_time TIMESTAMPTZ,
    flexible_timing BOOLEAN DEFAULT false,
    notification_sent BOOLEAN DEFAULT false,
    expires_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Notifications & Communications

```sql
-- Notification templates
CREATE TABLE notification_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL, -- booking_confirmed, reminder, cancelled, etc.
    channel VARCHAR(20) NOT NULL, -- email, sms, push
    subject VARCHAR(255), -- for email
    template TEXT NOT NULL, -- template with variables
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Notification queue and history
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
    booking_id UUID REFERENCES bookings(id) ON DELETE CASCADE,
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL,
    channel VARCHAR(20) NOT NULL,
    recipient VARCHAR(255) NOT NULL, -- email or phone number
    subject VARCHAR(255),
    message TEXT NOT NULL,
    status VARCHAR(20) DEFAULT 'pending' CHECK (
        status IN ('pending', 'sent', 'delivered', 'failed', 'cancelled')
    ),
    scheduled_at TIMESTAMPTZ,
    sent_at TIMESTAMPTZ,
    delivered_at TIMESTAMPTZ,
    error_message TEXT,
    provider_message_id VARCHAR(255), -- external provider ID
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Analytics & Reporting

```sql
-- Business metrics snapshots
CREATE TABLE business_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    total_bookings INTEGER DEFAULT 0,
    completed_bookings INTEGER DEFAULT 0,
    cancelled_bookings INTEGER DEFAULT 0,
    no_show_bookings INTEGER DEFAULT 0,
    revenue_cents INTEGER DEFAULT 0,
    new_customers INTEGER DEFAULT 0,
    returning_customers INTEGER DEFAULT 0,
    average_booking_value_cents INTEGER DEFAULT 0,
    utilization_rate DECIMAL(5,4), -- 0.0000 to 1.0000
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(business_id, date)
);

-- Service performance tracking
CREATE TABLE service_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    service_id UUID REFERENCES services(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    booking_count INTEGER DEFAULT 0,
    revenue_cents INTEGER DEFAULT 0,
    average_rating DECIMAL(3,2),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(service_id, date)
);
```

## Indexes for Performance

```sql
-- Critical performance indexes
CREATE INDEX idx_bookings_staff_time ON bookings(staff_id, start_time);
CREATE INDEX idx_bookings_customer ON bookings(customer_id);
CREATE INDEX idx_bookings_business_date ON bookings(business_id, start_time);
CREATE INDEX idx_bookings_status ON bookings(status) WHERE status != 'completed';
CREATE INDEX idx_businesses_slug ON businesses(slug);
CREATE INDEX idx_customers_business_contact ON customers(business_id, email, phone);
CREATE INDEX idx_availability_staff_day ON availability_rules(staff_id, day_of_week);
CREATE INDEX idx_notifications_status ON notifications(status) WHERE status IN ('pending', 'failed');
CREATE INDEX idx_staff_location_active ON staff(location_id, is_active);
CREATE INDEX idx_services_location_active ON services(location_id, is_active);

-- Composite indexes for common queries
CREATE INDEX idx_bookings_lookup ON bookings(business_id, start_time, status);
CREATE INDEX idx_customer_history ON bookings(customer_id, start_time DESC);
CREATE INDEX idx_staff_schedule ON bookings(staff_id, start_time, end_time);
```

## Data Partitioning Strategy

```sql
-- Partition large tables by time for better performance
-- Bookings partitioned by month
CREATE TABLE bookings_y2024m01 PARTITION OF bookings
    FOR VALUES FROM ('2024-01-01') TO ('2024-02-01');

CREATE TABLE bookings_y2024m02 PARTITION OF bookings
    FOR VALUES FROM ('2024-02-01') TO ('2024-03-01');

-- Continue monthly partitions...

-- Notifications partitioned by quarter (high volume)
CREATE TABLE notifications_y2024q1 PARTITION OF notifications
    FOR VALUES FROM ('2024-01-01') TO ('2024-04-01');
```

## Data Retention Policies

```sql
-- Clean up old data periodically
-- Delete old verification tokens (1 day retention)
DELETE FROM verification_tokens WHERE expires < NOW() - INTERVAL '1 day';

-- Archive old sessions (30 days)
DELETE FROM sessions WHERE expires < NOW() - INTERVAL '30 days';

-- Archive completed bookings older than 2 years
-- (Move to archive table rather than delete for compliance)
CREATE TABLE bookings_archive AS (
    SELECT * FROM bookings WHERE
        status = 'completed' AND
        start_time < NOW() - INTERVAL '2 years'
);
```

This schema provides a robust foundation for a multi-tenant booking system with proper normalization, performance optimization, and scalability considerations.