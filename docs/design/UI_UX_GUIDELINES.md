# UI/UX Design Guidelines - NajCalendar

## Design Philosophy

### Core Principles

**Simplicity First**
- Every interface element should serve a clear purpose
- Remove friction from common user flows
- Progressive disclosure of advanced features
- Clean, uncluttered layouts with generous whitespace

**Mobile-First Excellence**
- Design for mobile devices first, then scale up
- Touch-friendly interactions with 44px minimum tap targets
- Thumb-zone optimization for one-handed use
- Fast loading and offline-ready capabilities

**Accessibility by Design**
- WCAG 2.1 AA compliance minimum
- High contrast ratios (4.5:1 for normal text)
- Keyboard navigation support
- Screen reader optimization
- Multiple ways to accomplish critical tasks

**Professional Trust**
- Consistent, polished visual design
- Clear information hierarchy
- Reliable, predictable interactions
- Error prevention and helpful recovery

## Visual Design System

### Color Palette

**Primary Colors**
```css
--primary-50: #eff6ff;   /* Very light blue */
--primary-100: #dbeafe;  /* Light blue */
--primary-500: #3b82f6;  /* Main brand blue */
--primary-600: #2563eb;  /* Hover states */
--primary-700: #1d4ed8;  /* Active states */
--primary-900: #1e3a8a;  /* Dark blue for text */
```

**Neutral Colors**
```css
--gray-50: #f9fafb;      /* Background light */
--gray-100: #f3f4f6;     /* Background medium */
--gray-200: #e5e7eb;     /* Borders light */
--gray-300: #d1d5db;     /* Borders medium */
--gray-400: #9ca3af;     /* Text muted */
--gray-500: #6b7280;     /* Text secondary */
--gray-900: #111827;     /* Text primary */
```

**Semantic Colors**
```css
--success-50: #ecfdf5;   /* Success background */
--success-500: #10b981;  /* Success primary */
--success-700: #047857;  /* Success dark */

--warning-50: #fffbeb;   /* Warning background */
--warning-500: #f59e0b;  /* Warning primary */
--warning-700: #b45309;  /* Warning dark */

--error-50: #fef2f2;     /* Error background */
--error-500: #ef4444;    /* Error primary */
--error-700: #b91c1c;    /* Error dark */
```

### Typography

**Font Stack**
```css
--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', monospace;
```

**Type Scale**
```css
--text-xs: 0.75rem;      /* 12px - Small labels */
--text-sm: 0.875rem;     /* 14px - Body small */
--text-base: 1rem;       /* 16px - Body text */
--text-lg: 1.125rem;     /* 18px - Large text */
--text-xl: 1.25rem;      /* 20px - Small headings */
--text-2xl: 1.5rem;      /* 24px - Medium headings */
--text-3xl: 1.875rem;    /* 30px - Large headings */
--text-4xl: 2.25rem;     /* 36px - Extra large */
```

**Font Weights**
```css
--font-normal: 400;      /* Regular text */
--font-medium: 500;      /* Emphasized text */
--font-semibold: 600;    /* Subheadings */
--font-bold: 700;        /* Headings */
```

### Spacing System

**Consistent spacing scale based on 4px**
```css
--space-0: 0;           /* 0px */
--space-1: 0.25rem;     /* 4px */
--space-2: 0.5rem;      /* 8px */
--space-3: 0.75rem;     /* 12px */
--space-4: 1rem;        /* 16px */
--space-5: 1.25rem;     /* 20px */
--space-6: 1.5rem;      /* 24px */
--space-8: 2rem;        /* 32px */
--space-10: 2.5rem;     /* 40px */
--space-12: 3rem;       /* 48px */
--space-16: 4rem;       /* 64px */
```

### Component Specifications

**Buttons**
```css
/* Primary Button */
.btn-primary {
  background: var(--primary-500);
  color: white;
  padding: var(--space-3) var(--space-6);
  border-radius: 0.5rem;
  font-weight: var(--font-medium);
  min-height: 44px; /* Touch target */
  transition: all 0.2s ease;
}

.btn-primary:hover {
  background: var(--primary-600);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
}

/* Secondary Button */
.btn-secondary {
  background: white;
  color: var(--gray-700);
  border: 1px solid var(--gray-300);
  padding: var(--space-3) var(--space-6);
  border-radius: 0.5rem;
  font-weight: var(--font-medium);
  min-height: 44px;
}
```

**Input Fields**
```css
.input-field {
  border: 1px solid var(--gray-300);
  border-radius: 0.5rem;
  padding: var(--space-3) var(--space-4);
  font-size: var(--text-base);
  min-height: 44px;
  transition: border-color 0.2s ease;
}

.input-field:focus {
  border-color: var(--primary-500);
  outline: 0;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.input-field.error {
  border-color: var(--error-500);
}
```

**Cards**
```css
.card {
  background: white;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  padding: var(--space-6);
  border: 1px solid var(--gray-200);
}

.card:hover {
  box-shadow: 0 4px 25px rgba(0, 0, 0, 0.15);
}
```

## Layout Guidelines

### Grid System

**Responsive Breakpoints**
```css
--bp-sm: 640px;   /* Small tablets */
--bp-md: 768px;   /* Large tablets */
--bp-lg: 1024px;  /* Small laptops */
--bp-xl: 1280px;  /* Desktops */
```

**Layout Containers**
```css
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--space-4);
}

.container-narrow {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 var(--space-4);
}
```

### Navigation Design

**Top Navigation**
- Fixed header on mobile, sticky on desktop
- Business logo/name on left
- Main navigation in center (desktop only)
- User menu on right
- Hamburger menu for mobile navigation

**Sidebar Navigation (Admin Dashboard)**
- Collapsible on desktop
- Overlay on mobile
- Clear visual hierarchy with icons
- Active state indication

### Form Layout

**Form Structure**
```html
<form class="form-container">
  <div class="form-section">
    <h3 class="section-title">Basic Information</h3>
    <div class="form-grid">
      <div class="form-field">
        <label class="field-label">First Name</label>
        <input type="text" class="input-field" />
        <div class="field-error">Error message</div>
      </div>
    </div>
  </div>
</form>
```

**Form Guidelines**
- Group related fields in sections
- Use 2-column grid on desktop when appropriate
- Stack fields vertically on mobile
- Required field indicators (*)
- Inline validation with helpful error messages
- Progress indicators for multi-step forms

## User Experience Patterns

### Navigation Patterns

**Dashboard Navigation**
- Overview → Bookings → Customers → Services → Staff → Settings
- Breadcrumb navigation for deep pages
- Quick action buttons for common tasks
- Search functionality in navigation bar

**Booking Flow (Customer)**
1. Select Service → Select Staff → Choose Time → Enter Details → Confirm
2. Maximum 5 screens for complete booking
3. Progress indicator throughout flow
4. Clear back/next navigation

**Mobile Navigation**
- Bottom tab bar for primary sections
- Swipe gestures for calendar navigation
- Pull-to-refresh for data updates
- Thumb-zone optimization

### Data Display Patterns

**Calendar Views**
- Month view (default on desktop)
- Week view (mobile primary)
- Day view (detailed scheduling)
- List view (alternative for accessibility)
- Color coding by service/staff
- Clear available/busy/blocked time indicators

**Table Patterns**
- Responsive tables that collapse to cards on mobile
- Sortable columns with clear indicators
- Search and filter capabilities
- Pagination for large datasets
- Row actions (edit, delete, view details)
- Bulk selection for multi-item operations

**Card Patterns**
- Service cards with image, duration, price
- Staff cards with photo, name, specialties
- Booking cards with customer, service, time
- Customer cards with contact info, history

### Interactive Elements

**Loading States**
```html
<!-- Skeleton loading for cards -->
<div class="skeleton-card">
  <div class="skeleton-avatar"></div>
  <div class="skeleton-lines">
    <div class="skeleton-line skeleton-line-75"></div>
    <div class="skeleton-line skeleton-line-50"></div>
  </div>
</div>

<!-- Spinner for actions -->
<button class="btn-primary" disabled>
  <svg class="spinner" />
  Saving...
</button>
```

**Error States**
- Inline field errors with clear messaging
- Page-level error states with recovery actions
- Network error handling with retry options
- 404 pages with helpful navigation

**Empty States**
- Encouraging messages with clear next steps
- Relevant illustrations or icons
- Primary action buttons
- Help links or tutorial access

### Microinteractions

**Button Interactions**
- Subtle hover effects (color change, elevation)
- Loading spinners during async operations
- Success checkmarks after completion
- Disabled states with visual feedback

**Form Interactions**
- Real-time validation feedback
- Focus states with subtle animations
- Auto-save indicators
- Success confirmations

**Calendar Interactions**
- Smooth transitions between views
- Hover states for time slots
- Drag-and-drop for rescheduling
- Visual feedback for conflicts

## Accessibility Guidelines

### Keyboard Navigation

**Tab Order**
- Logical tab sequence following visual layout
- Skip links for main content
- Focus indicators clearly visible
- Keyboard shortcuts for power users

**Focus Management**
- Focus trapping in modals
- Focus restoration after modal close
- Focus movement in single-page apps
- Clear focus indicators (not browser default)

### Screen Reader Support

**Semantic HTML**
```html
<!-- Proper heading hierarchy -->
<h1>Dashboard</h1>
  <h2>Today's Bookings</h2>
    <h3>Morning Appointments</h3>

<!-- Descriptive links -->
<a href="/booking/123">
  View booking for John Doe at 2:00 PM
</a>

<!-- Form labels -->
<label for="email">
  Email Address <span class="required">*</span>
</label>
<input id="email" type="email" required />
```

**ARIA Labels**
```html
<!-- Button descriptions -->
<button aria-label="Delete booking for John Doe">
  <svg>...</svg>
</button>

<!-- Dynamic content -->
<div aria-live="polite" id="status-messages">
  Booking confirmed successfully
</div>

<!-- Complex widgets -->
<div role="tabpanel" aria-labelledby="calendar-tab">
  Calendar content...
</div>
```

### Visual Accessibility

**Color Usage**
- Never use color alone to convey information
- High contrast ratios for all text
- Color-blind friendly palette
- Pattern/shape alternatives to color coding

**Typography**
- Minimum 16px font size on mobile
- 1.5 line height for body text
- Adequate spacing between interactive elements
- Resizable text up to 200% without horizontal scroll

### Motor Accessibility

**Touch Targets**
- Minimum 44×44px touch targets
- Adequate spacing between interactive elements
- Support for switch navigation
- Voice control compatibility

**Interaction Methods**
- Multiple ways to accomplish tasks
- Reduced motion preferences respected
- Timeout extensions available
- Error prevention and correction

## Component Library

### Button Variants

**Primary Button** - Main actions (Save, Create, Confirm)
**Secondary Button** - Secondary actions (Cancel, Back)
**Danger Button** - Destructive actions (Delete, Remove)
**Ghost Button** - Subtle actions (Edit, View Details)
**Icon Button** - Actions with icon only

### Form Components

**Text Input** - Single line text
**Textarea** - Multi-line text
**Select Dropdown** - Single choice from list
**Multi-Select** - Multiple choices
**Date Picker** - Date selection with calendar
**Time Picker** - Time selection with clock
**File Upload** - File selection with drag-drop
**Toggle Switch** - Boolean on/off
**Checkbox** - Multiple selections
**Radio Button** - Single selection from group

### Display Components

**Avatar** - User profile images with fallbacks
**Badge** - Status indicators and counts
**Tag** - Removable labels and categories
**Alert** - Important messages and notifications
**Toast** - Temporary success/error messages
**Modal** - Overlay dialogs and forms
**Tooltip** - Contextual help text
**Progress Bar** - Task completion indicators

### Navigation Components

**Breadcrumb** - Hierarchical navigation
**Pagination** - Page navigation for lists
**Tab Navigation** - Content switching
**Stepper** - Multi-step process navigation
**Menu** - Dropdown action menus

This design system ensures consistency, accessibility, and excellent user experience across all NajCalendar interfaces.