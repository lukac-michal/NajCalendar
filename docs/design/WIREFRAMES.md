# Wireframes & Interface Mockups - NajCalendar

## Overview

This document provides detailed wireframe specifications for all major interface components of NajCalendar, organized by user type and functionality.

## Business Owner Dashboard

### Main Dashboard Layout

```
┌─────────────────────────────────────────────────────────────┐
│ Header: Logo | Business Name | Search | Notifications | Avatar │
├─────────────────────────────────────────────────────────────┤
│ Sidebar Navigation                │ Main Content Area         │
│ ┌─────────────────────────────────┐│┌─────────────────────────┐│
│ │ • Dashboard                     ││││ Today's Overview        ││
│ │ • Bookings                      ││││                         ││
│ │ • Calendar                      ││││ [Stats Cards Row]       ││
│ │ • Customers                     ││││ Today: 12 | Week: 47    ││
│ │ • Services                      ││││ Revenue: $1,240         ││
│ │ • Staff                         ││││ No-shows: 2             ││
│ │ • Reports                       ││││                         ││
│ │ • Settings                      ││││ [Upcoming Appointments] ││
│ │                                 ││││                         ││
│ │ [Quick Actions]                 ││││ Time | Customer | Service││
│ │ + New Booking                   ││││ 10:00 John D. | Haircut ││
│ │ + Add Customer                  ││││ 11:30 Sarah M. | Color  ││
│ │ + Block Time                    ││││ 2:00  Mike R. | Wash    ││
│ └─────────────────────────────────┘││                         ││
│                                   │└─────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

### Calendar View

```
┌─────────────────────────────────────────────────────────────┐
│ Calendar Header: ◀ March 2024 ▶ | Today | Week | Month | Day │
├─────────────────────────────────────────────────────────────┤
│ Staff Filter: [All Staff ▼] | Service Filter: [All Services ▼]│
├─────────────────────────────────────────────────────────────┤
│ Time │ Sarah Johnson    │ Mike Rodriguez   │ Emily Chen      │
│ ─────┼──────────────────┼──────────────────┼─────────────────┤
│ 9:00 │ [John - Haircut] │                  │                 │
│ 9:30 │ [Continues...]   │ [Walk-in Open]   │ [Sarah - Color] │
│ 10:00│                  │                  │ [Continues...]  │
│ 10:30│ [Available]      │ [Tom - Shave]    │                 │
│ 11:00│                  │                  │ [Available]     │
│ 11:30│ [Lisa - Color]   │ [Available]      │ [Mark - Cut]    │
│ 12:00│ [Continues...]   │                  │                 │
│ 12:30│                  │ [LUNCH BREAK]    │ [Available]     │
│ 1:00 │                  │ [LUNCH BREAK]    │                 │
├─────────────────────────────────────────────────────────────┤
│ Legend: [Booked] [Available] [Break] [Blocked]             │
│ Actions: [+ New Booking] [Block Time] [Staff Schedule]     │
└─────────────────────────────────────────────────────────────┘
```

### Booking Management Interface

```
┌─────────────────────────────────────────────────────────────┐
│ Bookings: Today | This Week | Custom Range | Search [____] │
├─────────────────────────────────────────────────────────────┤
│ Filters: Status [All ▼] Staff [All ▼] Service [All ▼]      │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ John Doe - Haircut with Sarah                           │ │
│ │ Today, 10:00 AM - 11:00 AM | $45 | ✅ Confirmed       │ │
│ │ 📱 +1-555-0123 | ✉ john.doe@email.com                 │ │
│ │ Note: Regular customer, prefers shorter on sides       │ │
│ │ [Edit] [Reschedule] [Cancel] [Complete] [Contact]      │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Sarah Miller - Hair Color with Emily                    │ │
│ │ Today, 11:30 AM - 1:30 PM | $120 | ⏳ In Progress     │ │
│ │ 📱 +1-555-0124 | ✉ sarah.m@email.com                  │ │
│ │ Note: Allergic to ammonia-based products               │ │
│ │ [Edit] [Reschedule] [Cancel] [Complete] [Contact]      │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Mike Roberts - Wash & Cut with Mike                     │ │
│ │ Today, 2:00 PM - 2:45 PM | $35 | ❌ No Show          │ │
│ │ 📱 +1-555-0125 | ✉ mike.r@email.com                   │ │
│ │ Note: Second no-show this month                        │ │
│ │ [Reschedule] [Mark Attended] [Add to Waitlist] [Block] │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### Customer Management

```
┌─────────────────────────────────────────────────────────────┐
│ Customers: All | Recent | VIP | Search [____________] [🔍] │
├─────────────────────────────────────────────────────────────┤
│ Sort by: Name | Last Visit | Total Spent | Bookings Count  │
│ Filter: Tags [All ▼] | City [All ▼] | Staff [All ▼]        │
├─────────────────────────────────────────────────────────────┤
│ ┌────────┬─────────────────────────────────────────────────┐│
│ │  [📷]  │ John Doe                          🌟 VIP      ││
│ │  J.D.  │ john.doe@email.com | +1-555-0123              ││
│ │        │ Last Visit: 2 weeks ago | Total: 23 bookings  ││
│ │        │ Lifetime Value: $1,240 | Avg Rating: 4.8⭐   ││
│ │        │ Tags: Regular, Referrer | Notes: Prefers Sarah ││
│ │        │ [📝] [📧] [📱] [📅 Book] [👁 History]        ││
│ ├────────┼─────────────────────────────────────────────────┤│
│ │  [📷]  │ Sarah Miller                      🆕 New     ││
│ │  S.M.  │ sarah.m@email.com | +1-555-0124               ││
│ │        │ Last Visit: Yesterday | Total: 2 bookings     ││
│ │        │ Lifetime Value: $240 | Avg Rating: 5.0⭐     ││
│ │        │ Tags: New Client | Notes: Allergic to ammonia ││
│ │        │ [📝] [📧] [📱] [📅 Book] [👁 History]        ││
│ └────────┴─────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

## Customer Booking Interface

### Service Selection Page

```
┌─────────────────────────────────────────────────────────────┐
│ Salon Bella - Book an Appointment            [◀ Back]      │
├─────────────────────────────────────────────────────────────┤
│ Choose Your Service                                         │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ 💇‍♀️ HAIR SERVICES                                        │ │
│ │                                                         │ │
│ │ ┌──────────┬────────────────────────────────────────────┐│ │
│ │ │   [🖼️]   │ Women's Haircut                           ││ │
│ │ │   Hair   │ Professional cut and style                ││ │
│ │ │   Cut    │ 45 minutes | $55                          ││ │
│ │ │          │ Available today                           ││ │
│ │ │          │ [SELECT] ─────────────────────────────────►││ │
│ │ └──────────┴────────────────────────────────────────────┘│ │
│ │                                                         │ │
│ │ ┌──────────┬────────────────────────────────────────────┐│ │
│ │ │   [🖼️]   │ Hair Color & Highlights                   ││ │
│ │ │   Color  │ Full color service with professional color ││ │
│ │ │  Service │ 2 hours | $120                            ││ │
│ │ │          │ Next available: Tomorrow 10 AM            ││ │
│ │ │          │ [SELECT] ─────────────────────────────────►││ │
│ │ └──────────┴────────────────────────────────────────────┘│ │
│ │                                                         │ │
│ │ ┌──────────┬────────────────────────────────────────────┐│ │
│ │ │   [🖼️]   │ Wash & Blow Dry                          ││ │
│ │ │   Wash   │ Shampoo, condition, and professional dry   ││ │
│ │ │  & Dry   │ 30 minutes | $35                          ││ │
│ │ │          │ Available today                           ││ │
│ │ │          │ [SELECT] ─────────────────────────────────►││ │
│ │ └──────────┴────────────────────────────────────────────┘│ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### Staff Selection (Optional)

```
┌─────────────────────────────────────────────────────────────┐
│ Choose Your Stylist                           [◀ Back]      │
│ Women's Haircut - 45 min - $55                              │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ ┌─────────┬───────────────────────────────────────────┐ │ │
│ │ │  [📷]   │ Sarah Johnson ⭐ 4.9 (127 reviews)       │ │ │
│ │ │ Profile │ Senior Stylist - 8 years experience      │ │ │
│ │ │  Photo  │ "Specializes in modern cuts & styling"   │ │ │
│ │ │         │ Next available: Today 2:30 PM            │ │ │
│ │ │         │ [SELECT SARAH] ──────────────────────────►│ │ │
│ │ └─────────┴───────────────────────────────────────────┘ │ │
│ │                                                       │ │
│ │ ┌─────────┬───────────────────────────────────────────┐ │ │
│ │ │  [📷]   │ Emily Chen ⭐ 4.8 (89 reviews)           │ │ │
│ │ │ Profile │ Creative Stylist - 5 years experience    │ │ │
│ │ │  Photo  │ "Expert in color and creative cuts"      │ │ │
│ │ │         │ Next available: Today 3:45 PM            │ │ │
│ │ │         │ [SELECT EMILY] ───────────────────────────►│ │ │
│ │ └─────────┴───────────────────────────────────────────┘ │ │
│ │                                                       │ │
│ │ ┌─────────┬───────────────────────────────────────────┐ │ │
│ │ │  [📷]   │ Any Available Stylist                    │ │ │
│ │ │   ANY   │ First available appointment               │ │ │
│ │ │ STYLIST │ Get the earliest time possible            │ │ │
│ │ │         │ Next available: Today 1:15 PM            │ │ │
│ │ │         │ [SELECT ANY] ─────────────────────────────►│ │ │
│ │ └─────────┴───────────────────────────────────────────┘ │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### Date & Time Selection

```
┌─────────────────────────────────────────────────────────────┐
│ Select Date & Time                            [◀ Back]      │
│ Women's Haircut with Sarah Johnson - 45 min - $55          │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────┬─────────────────────────────────┐│
│ │ March 2024              │ Available Times                 ││
│ │ ┌─────┬─────┬─────┬────┐│ │ Thursday, March 14th            ││
│ │ │ Sun │ Mon │ Tue │Wed ││ │                                 ││
│ │ ├─────┼─────┼─────┼────┤│ │ ┌─────────┬─────────┬─────────┐││
│ │ │  3  │  4  │  5  │ 6  ││ │ │ Morning │ Afternoon│ Evening │││
│ │ │ 10  │ 11  │ 12  │ 13 ││ │ ├─────────┼─────────┼─────────┤││
│ │ │ 17  │ 18  │ 19  │[20]││ │ │         │  2:30 PM │  6:00 PM│││
│ │ │ 24  │ 25  │ 26  │ 27 ││ │ │         │  3:15 PM │  7:30 PM│││
│ │ │ 31  │     │     │    ││ │ │         │  4:00 PM │         │││
│ │ └─────┴─────┴─────┴────┘│ │ │         │  4:45 PM │         │││
│ │                         │ │ └─────────┴─────────┴─────────┘││
│ │ Thu │ Fri │ Sat         │ │                                 ││
│ │  7  │  8  │  9          │ │ [◀ Previous Day] [Next Day ▶]  ││
│ │[14] │ 15  │ 16          │ │                                 ││
│ │ 21  │ 22  │ 23          │ │ 💡 Tip: Book on Tuesday for     ││
│ │ 28  │ 29  │ 30          │ │    20% off your service!        ││
│ └─────────────────────────┘ │                                 ││
│                             │ [SELECT 2:30 PM] ───────────────►││
└─────────────────────────────┴─────────────────────────────────┘
```

### Customer Information Form

```
┌─────────────────────────────────────────────────────────────┐
│ Your Information                              [◀ Back]      │
│ Thu, Mar 14 at 2:30 PM - Women's Haircut with Sarah        │
├─────────────────────────────────────────────────────────────┤
│ 👤 Contact Information                                      │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ First Name *                                            │ │
│ │ [________________________]                             │ │
│ │                                                         │ │
│ │ Last Name *                                             │ │
│ │ [________________________]                             │ │
│ │                                                         │ │
│ │ Email Address *                                         │ │
│ │ [________________________]                             │ │
│ │                                                         │ │
│ │ Phone Number *                                          │ │
│ │ [________________________]                             │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ 📝 Additional Information (Optional)                        │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Special Requests or Notes                               │ │
│ │ ┌─────────────────────────────────────────────────────┐ │ │
│ │ │ Any allergies, preferences, or special requests...  │ │ │
│ │ │                                                     │ │ │
│ │ │                                                     │ │ │
│ │ └─────────────────────────────────────────────────────┘ │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ☐ I'd like to receive appointment reminders via text       │
│ ☐ I'd like to receive promotional offers and updates       │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │               [CONFIRM BOOKING] ────────────────────────►│ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### Booking Confirmation

```
┌─────────────────────────────────────────────────────────────┐
│ Booking Confirmed! ✅                                      │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────┐ │
│ │                     🎉 SUCCESS!                        │ │
│ │                                                         │ │
│ │ Your appointment has been confirmed                     │ │
│ │                                                         │ │
│ │ 📅 Thursday, March 14th, 2024                          │ │
│ │ ⏰ 2:30 PM - 3:15 PM (45 minutes)                      │ │
│ │ 💇‍♀️ Women's Haircut                                     │ │
│ │ 👩‍🦰 with Sarah Johnson                                  │ │
│ │ 💰 $55.00                                               │ │
│ │                                                         │ │
│ │ 📧 Confirmation sent to: john.doe@email.com            │ │
│ │ 📱 Reminder will be sent 24 hours before               │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ 🏢 Salon Bella                                             │
│ 📍 123 Main Street, Downtown                               │
│ 📞 (555) 123-4567                                          │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Quick Actions                                           │ │
│ │                                                         │ │
│ │ [📅 Add to Calendar] [📍 Get Directions] [📧 Email]   │ │
│ │                                                         │ │
│ │ [🔄 Reschedule] [❌ Cancel] [🏠 Return Home]          │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ 💡 Need to make changes? You can reschedule or cancel up   │
│    to 24 hours before your appointment without penalty.    │
└─────────────────────────────────────────────────────────────┘
```

## Mobile-Specific Wireframes

### Mobile Dashboard (Business Owner)

```
┌─────────────────────────────────┐
│ ☰  Salon Bella        🔔  👤   │
├─────────────────────────────────┤
│ Today's Overview                │
│ ┌─────────────────────────────┐ │
│ │ 📊 Stats                   │ │
│ │ 12 bookings | $640 revenue │ │
│ │ 2 no-shows | 95% on-time   │ │
│ └─────────────────────────────┘ │
│                                 │
│ Next Appointments               │
│ ┌─────────────────────────────┐ │
│ │ 10:00 AM                    │ │
│ │ John D. - Haircut           │ │
│ │ with Sarah J.               │ │
│ │ [Contact] [Complete]        │ │
│ ├─────────────────────────────┤ │
│ │ 11:30 AM                    │ │
│ │ Lisa M. - Color             │ │
│ │ with Emily C.               │ │
│ │ [Contact] [Complete]        │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │        + NEW BOOKING        │ │
│ └─────────────────────────────┘ │
│                                 │
│ Quick Actions                   │
│ [📅 Calendar] [👥 Customers]   │
│ [⚙️ Settings] [📊 Reports]     │
└─────────────────────────────────┘

Bottom Navigation:
[🏠 Home] [📅 Today] [👥 Customers] [⚙️ More]
```

### Mobile Booking Flow (Customer)

```
Service Selection:
┌─────────────────────────────────┐
│ ← Salon Bella                   │
├─────────────────────────────────┤
│ Choose Service                  │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 💇‍♀️ Women's Haircut         │ │
│ │ 45 min • $55                │ │
│ │ ✅ Available today          │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 🎨 Hair Color               │ │
│ │ 2 hrs • $120                │ │
│ │ ⏰ Tomorrow 10 AM           │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 🧴 Wash & Dry               │ │
│ │ 30 min • $35                │ │
│ │ ✅ Available today          │ │
│ └─────────────────────────────┘ │
└─────────────────────────────────┘

Time Selection:
┌─────────────────────────────────┐
│ ← Select Time                   │
├─────────────────────────────────┤
│ Women's Haircut • Sarah J.      │
│                                 │
│ 📅 Thu, Mar 14                 │
│                                 │
│ Morning                         │
│ No availability                 │
│                                 │
│ Afternoon                       │
│ ┌─────┐ ┌─────┐ ┌─────┐        │
│ │2:30 │ │3:15 │ │4:00 │        │
│ │ PM  │ │ PM  │ │ PM  │        │
│ └─────┘ └─────┘ └─────┘        │
│                                 │
│ Evening                         │
│ ┌─────┐ ┌─────┐                │
│ │6:00 │ │7:30 │                │
│ │ PM  │ │ PM  │                │
│ └─────┘ └─────┘                │
│                                 │
│ ← → Navigate days               │
└─────────────────────────────────┘
```

## Embeddable Widget Wireframes

### Compact Widget

```
┌─────────────────────────────────┐
│ Book an Appointment             │
│                                 │
│ Select Service ▼                │
│ ┌─────────────────────────────┐ │
│ │ Haircut - $55               │ │
│ └─────────────────────────────┘ │
│                                 │
│ Pick Date & Time                │
│ ┌─────────────────────────────┐ │
│ │ Today 2:30 PM              │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │      BOOK NOW              │ │
│ └─────────────────────────────┘ │
│                                 │
│ Powered by NajCalendar          │
└─────────────────────────────────┘
```

### Expanded Widget

```
┌─────────────────────────────────────────────────────────┐
│ Book Your Appointment at Salon Bella                   │
├─────────────────────────────────────────────────────────┤
│ 1. Choose Service                                       │
│ ┌─────────────┬─────────────┬─────────────┬───────────┐ │
│ │ 💇‍♀️ Haircut │ 🎨 Color    │ 🧴 Wash     │ More...   │ │
│ │ 45m • $55   │ 2h • $120   │ 30m • $35   │           │ │
│ └─────────────┴─────────────┴─────────────┴───────────┘ │
│                                                         │
│ 2. Pick Staff (Optional)                                │
│ ┌─────────────┬─────────────┬─────────────────────────┐ │
│ │ Sarah J.    │ Emily C.    │ Any Available           │ │
│ │ ⭐ 4.9       │ ⭐ 4.8       │ Earliest time           │ │
│ └─────────────┴─────────────┴─────────────────────────┘ │
│                                                         │
│ 3. Select Date & Time                                   │
│ ┌─────────────────────────┬─────────────────────────────┐ │
│ │ March 2024              │ Available Times Today       │ │
│ │ S M T W T F S           │ ┌─────┬─────┬─────┬─────┐   │ │
│ │   1 2 3 4 5 6           │ │2:30 │3:15 │4:00 │6:00 │   │ │
│ │ 7 8 9 101112 13         │ │ PM  │ PM  │ PM  │ PM  │   │ │
│ │14151617181920           │ └─────┴─────┴─────┴─────┘   │ │
│ │21222324252627           │                             │ │
│ │282930313233             │ 💡 20% off Tuesday bookings │ │
│ └─────────────────────────┴─────────────────────────────┘ │
│                                                         │
│ ┌─────────────────────────────────────────────────────┐ │
│ │                   CONTINUE                         │ │
│ └─────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

## Responsive Behavior

### Breakpoint Specifications

**Mobile (320px - 639px)**
- Single column layouts
- Bottom navigation tabs
- Collapsible sections
- Touch-optimized controls
- Full-width forms

**Tablet (640px - 1023px)**
- Two-column layouts where appropriate
- Sidebar navigation (collapsible)
- Larger touch targets
- Modal dialogs instead of inline forms

**Desktop (1024px+)**
- Multi-column layouts
- Fixed sidebar navigation
- Hover states and tooltips
- Keyboard shortcuts
- Dense information display

### Component Adaptations

**Calendar View**
- Mobile: Day view default, swipe navigation
- Tablet: Week view default, touch scrolling
- Desktop: Month view default, mouse interactions

**Forms**
- Mobile: Single column, full-width inputs
- Tablet: Two columns where logical
- Desktop: Optimized layout with helper text

**Tables**
- Mobile: Convert to card layout
- Tablet: Horizontal scroll with sticky columns
- Desktop: Full table with all columns visible

This wireframe documentation provides comprehensive visual guidance for implementing the NajCalendar interface across all devices and use cases.