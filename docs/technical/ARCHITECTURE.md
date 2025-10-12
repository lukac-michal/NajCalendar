# Technical Architecture - NajCalendar

## System Architecture Overview

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                         │
├─────────────────┬─────────────────┬─────────────────────────┤
│   Web App       │   Mobile Web    │    Booking Widget       │
│   (Dashboard)   │   (Customer)    │    (Embeddable)         │
│   Next.js       │   Next.js       │    React Component      │
└─────────────────┴─────────────────┴─────────────────────────┘
                          │
                    ┌─────▼─────┐
                    │   CDN     │
                    │ (Vercel)  │
                    └─────┬─────┘
                          │
┌─────────────────────────▼─────────────────────────────────────┐
│                   API GATEWAY LAYER                           │
├─────────────────┬─────────────────┬─────────────────────────┤
│   tRPC Router   │   REST API      │    WebSocket Server     │
│   (Type-safe)   │   (External)    │    (Real-time)          │
└─────────────────┴─────────────────┴─────────────────────────┘
                          │
┌─────────────────────────▼─────────────────────────────────────┐
│                  BUSINESS LOGIC LAYER                        │
├─────────────────┬─────────────────┬─────────────────────────┤
│   Booking       │   Notification  │    Analytics            │
│   Engine        │   Service       │    Service              │
└─────────────────┴─────────────────┴─────────────────────────┘
                          │
┌─────────────────────────▼─────────────────────────────────────┐
│                    DATA LAYER                                │
├─────────────────┬─────────────────┬─────────────────────────┤
│   PostgreSQL    │   Redis Cache   │    File Storage         │
│   (Primary DB)  │   (Sessions)    │    (Images/Assets)      │
│   Prisma ORM    │                 │    S3/Vercel Blob      │
└─────────────────┴─────────────────┴─────────────────────────┘
                          │
┌─────────────────────────▼─────────────────────────────────────┐
│                 EXTERNAL SERVICES                            │
├─────────────────┬─────────────────┬─────────────────────────┤
│   Twilio        │   SendGrid      │    Stripe               │
│   (SMS)         │   (Email)       │    (Payments)           │
└─────────────────┴─────────────────┴─────────────────────────┘
```

## Technology Stack

### Frontend Technologies

**Web Application**
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript 5+
- **Styling**: Tailwind CSS 3.4+
- **State Management**: Zustand + React Query (TanStack Query)
- **Component Library**: Headless UI + Radix UI
- **Icons**: Heroicons + Lucide React
- **Charts**: Recharts
- **Forms**: React Hook Form + Zod validation

**Mobile Web Optimization**
- **PWA**: Next.js PWA plugin
- **Offline Support**: Service workers
- **Performance**: Next.js Image optimization
- **Touch**: React Touch gestures

### Backend Technologies

**API Layer**
- **Framework**: Next.js API Routes + tRPC
- **Language**: TypeScript
- **Validation**: Zod schemas
- **Authentication**: NextAuth.js
- **Rate Limiting**: Redis-based limiting

**Database & ORM**
- **Primary Database**: PostgreSQL 15+
- **ORM**: Prisma 5+
- **Migrations**: Prisma Migrate
- **Seeding**: Prisma Seed scripts
- **Connection Pooling**: PgBouncer

**Caching & Sessions**
- **Cache**: Redis 7+
- **Session Store**: Redis-based sessions
- **Query Caching**: React Query + Redis

### Infrastructure & DevOps

**Hosting & Deployment**
- **Frontend**: Vercel (Edge Functions)
- **Database**: Railway/Supabase PostgreSQL
- **Redis**: Upstash Redis
- **File Storage**: Vercel Blob Storage
- **CDN**: Vercel Edge Network

**Development & CI/CD**
- **Version Control**: Git + GitHub
- **CI/CD**: GitHub Actions
- **Testing**: Vitest + Playwright
- **Code Quality**: ESLint + Prettier + Husky
- **Type Checking**: TypeScript strict mode

### External Service Integrations

**Communication Services**
- **SMS**: Twilio SMS API
- **Email**: SendGrid/Resend
- **Push Notifications**: Web Push API
- **WhatsApp**: Twilio WhatsApp API (future)

**Payment Processing**
- **Primary**: Stripe Connect
- **Alternative**: PayPal (future)
- **Cryptocrypto**: (future consideration)

**Analytics & Monitoring**
- **Analytics**: Posthog/Mixpanel
- **Error Tracking**: Sentry
- **Performance**: Vercel Analytics
- **Uptime**: Uptime Robot

## Database Architecture

### Database Schema Design

```sql
-- Core Business Entities
CREATE TABLE businesses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    industry VARCHAR(100),
    timezone VARCHAR(50) DEFAULT 'UTC',
    settings JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE locations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    address TEXT,
    phone VARCHAR(50),
    timezone VARCHAR(50),
    settings JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    location_id UUID REFERENCES locations(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    duration_minutes INTEGER NOT NULL,
    price_cents INTEGER DEFAULT 0,
    color VARCHAR(7) DEFAULT '#3B82F6',
    is_active BOOLEAN DEFAULT true,
    settings JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE staff (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    location_id UUID REFERENCES locations(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(50),
    role VARCHAR(50) DEFAULT 'staff',
    is_active BOOLEAN DEFAULT true,
    settings JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Customer Management
CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
    email VARCHAR(255),
    phone VARCHAR(50),
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    notes TEXT,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT customers_contact_check CHECK (email IS NOT NULL OR phone IS NOT NULL)
);

-- Booking System
CREATE TABLE bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    service_id UUID REFERENCES services(id) ON DELETE RESTRICT,
    staff_id UUID REFERENCES staff(id) ON DELETE RESTRICT,
    start_time TIMESTAMPTZ NOT NULL,
    end_time TIMESTAMPTZ NOT NULL,
    status VARCHAR(20) DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'cancelled', 'completed', 'no_show')),
    notes TEXT,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Staff Availability
CREATE TABLE availability_rules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    staff_id UUID REFERENCES staff(id) ON DELETE CASCADE,
    day_of_week INTEGER CHECK (day_of_week BETWEEN 0 AND 6),
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    is_available BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE availability_exceptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    staff_id UUID REFERENCES staff(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    start_time TIME,
    end_time TIME,
    is_available BOOLEAN DEFAULT false,
    reason VARCHAR(255),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User Management
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255),
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    email_verified BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE user_businesses (
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
    role VARCHAR(50) DEFAULT 'owner',
    permissions JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (user_id, business_id)
);
```

### Database Optimization

**Indexing Strategy**
```sql
-- Performance-critical indexes
CREATE INDEX idx_bookings_staff_time ON bookings(staff_id, start_time);
CREATE INDEX idx_bookings_customer ON bookings(customer_id);
CREATE INDEX idx_bookings_service ON bookings(service_id);
CREATE INDEX idx_businesses_slug ON businesses(slug);
CREATE INDEX idx_customers_business_email ON customers(business_id, email);
CREATE INDEX idx_availability_staff_day ON availability_rules(staff_id, day_of_week);
```

**Partitioning Strategy**
```sql
-- Partition bookings by month for better performance
CREATE TABLE bookings_2024_01 PARTITION OF bookings
    FOR VALUES FROM ('2024-01-01') TO ('2024-02-01');
```

## API Architecture

### tRPC Router Structure

```typescript
// /src/server/api/root.ts
export const appRouter = createTRPCRouter({
  auth: authRouter,
  business: businessRouter,
  booking: bookingRouter,
  customer: customerRouter,
  staff: staffRouter,
  service: serviceRouter,
  analytics: analyticsRouter,
  notification: notificationRouter,
});

// Type-safe API client
export type AppRouter = typeof appRouter;
```

### API Endpoints Structure

**Business Management**
- `business.create` - Create new business
- `business.update` - Update business settings
- `business.list` - List user's businesses
- `business.getBySlug` - Get business by slug

**Booking Management**
- `booking.create` - Create new booking
- `booking.update` - Update booking details
- `booking.cancel` - Cancel booking
- `booking.list` - List bookings with filters
- `booking.availability` - Check availability

**Customer Management**
- `customer.create` - Create/update customer
- `customer.list` - List customers
- `customer.history` - Customer booking history

### Authentication & Authorization

**Authentication Flow**
```typescript
// NextAuth.js configuration
export const authOptions: NextAuthOptions = {
  providers: [
    EmailProvider({
      server: process.env.EMAIL_SERVER,
      from: process.env.EMAIL_FROM,
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  adapter: PrismaAdapter(db),
  session: { strategy: "jwt" },
  callbacks: {
    session: ({ session, token }) => ({
      ...session,
      user: {
        ...session.user,
        id: token.sub,
      },
    }),
  },
};
```

**Authorization Middleware**
```typescript
// Permission-based access control
export const protectedProcedure = publicProcedure.use(
  ({ ctx, next }) => {
    if (!ctx.session?.user) {
      throw new TRPCError({ code: "UNAUTHORIZED" });
    }
    return next({
      ctx: {
        session: { ...ctx.session, user: ctx.session.user },
      },
    });
  }
);
```

## Real-Time Architecture

### WebSocket Implementation

```typescript
// Real-time booking updates
import { Server as SocketIOServer } from 'socket.io';

export const io = new SocketIOServer(httpServer, {
  cors: { origin: process.env.NEXTAUTH_URL },
});

// Real-time events
io.on('connection', (socket) => {
  socket.on('join-business', (businessId) => {
    socket.join(`business-${businessId}`);
  });

  socket.on('booking-created', (booking) => {
    socket.to(`business-${booking.businessId}`)
          .emit('booking-update', booking);
  });
});
```

### Optimistic Updates

```typescript
// Client-side optimistic updates
const createBooking = api.booking.create.useMutation({
  onMutate: async (newBooking) => {
    await utils.booking.list.cancel();

    const previousBookings = utils.booking.list.getData();

    utils.booking.list.setData(undefined, (old) => [
      ...old ?? [],
      { ...newBooking, id: 'temp-' + Date.now() }
    ]);

    return { previousBookings };
  },
  onError: (err, newBooking, context) => {
    utils.booking.list.setData(undefined, context?.previousBookings);
  },
  onSettled: () => {
    utils.booking.list.invalidate();
  },
});
```

## Security Architecture

### Data Protection

**Encryption**
- Database: Encryption at rest (provider-level)
- Transit: HTTPS/TLS 1.3 everywhere
- API: JWT tokens with short expiration
- Sensitive data: Field-level encryption for PII

**Access Control**
- Role-based permissions (RBAC)
- Business-level data isolation
- API rate limiting
- Input validation and sanitization

**Privacy Compliance**
- GDPR compliance by design
- Data retention policies
- Right to deletion implementation
- Audit logging for data access

### Performance Architecture

**Caching Strategy**
```typescript
// Multi-layer caching
const getCachedBusinessData = async (businessId: string) => {
  // 1. React Query (client-side)
  const cached = queryClient.getQueryData(['business', businessId]);
  if (cached) return cached;

  // 2. Redis (server-side)
  const redisCached = await redis.get(`business:${businessId}`);
  if (redisCached) return JSON.parse(redisCached);

  // 3. Database query
  const fresh = await db.business.findUnique({
    where: { id: businessId }
  });

  // Cache for future requests
  await redis.setex(`business:${businessId}`, 300, JSON.stringify(fresh));
  return fresh;
};
```

**Database Performance**
- Connection pooling (PgBouncer)
- Query optimization and indexing
- Read replicas for analytics
- Partitioning for large tables

**CDN & Edge**
- Static assets via Vercel CDN
- Edge functions for geo-distributed logic
- Image optimization and caching
- Progressive loading strategies

This architecture provides a scalable, secure, and performant foundation for the NajCalendar reservation management system.