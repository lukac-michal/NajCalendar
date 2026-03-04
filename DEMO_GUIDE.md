# 🎯 NajCalendar Demo Guide

Your NajCalendar MVP is now running at **http://localhost:3150**

## 🚀 Quick Test Steps

### 1. **Test Basic Functionality**
Visit: **http://localhost:3150/test**
- This page will help you test database connectivity
- Click "Test Business Creation" to verify the API is working
- Click "Test Business List" to see existing businesses

### 2. **Create Your First Business**
Visit: **http://localhost:3150/create-business**
- Fill out the business information form
- Complete the 4-step onboarding wizard:
  1. **Business Info** - Name, description, contact details
  2. **Location Setup** - Address, phone, timezone
  3. **Services Setup** - Add services with pricing and duration
  4. **Availability Setup** - Set your working hours
  5. **Completion** - Get your booking link!

### 3. **Test the Booking Flow**
After creating a business, you'll get a booking link like:
**http://localhost:3150/your-business-slug**

- **Service Selection** - Choose from available services
- **Date & Time** - Pick available slots
- **Customer Info** - Enter contact details (can book as guest)
- **Confirmation** - Complete the booking

### 4. **Use the Admin Dashboard**
Visit: **http://localhost:3150/dashboard**
- View all your businesses
- Click "Manage →" to access business-specific dashboard
- See upcoming bookings and manage your business

## 🎨 What You'll See

### Landing Page Features:
- ✅ Professional hero section
- ✅ Feature highlights
- ✅ Call-to-action buttons
- ✅ Mobile-responsive design

### Business Onboarding:
- ✅ 4-step wizard with progress indicator
- ✅ Service templates for quick setup
- ✅ Availability builder with weekly schedules
- ✅ Booking link generation

### Customer Booking:
- ✅ Service selection with search
- ✅ Interactive date/time picker
- ✅ Guest checkout (no account required)
- ✅ Booking confirmation

### Admin Dashboard:
- ✅ Business overview with stats
- ✅ Upcoming bookings list
- ✅ Quick action buttons
- ✅ Mobile-optimized interface

## 🔧 Troubleshooting

### If the app doesn't load:
1. Check if the server is running: `netstat -an | findstr :3150`
2. Restart the server: `npm run dev`
3. Check for errors in the terminal

### If you see errors:
1. Visit the test page first: **http://localhost:3150/test**
2. Check the browser console for JavaScript errors
3. Verify the database is set up: `npx prisma db push`

### If booking doesn't work:
1. Make sure you've completed the onboarding wizard
2. Check that services are set up
3. Verify availability is configured

## 📱 Mobile Testing

Your app is mobile-optimized! Test on:
- **Phone browsers** (Safari, Chrome)
- **Tablet browsers**
- **Desktop browsers**

## 🎉 Success Indicators

You'll know everything is working when:
- ✅ Landing page loads without errors
- ✅ You can create a business successfully
- ✅ The onboarding wizard completes
- ✅ You get a booking link
- ✅ Customers can book appointments
- ✅ You can manage bookings in the dashboard

## 🚀 Next Steps

Once the demo is working:
1. **Add Google OAuth** for better authentication
2. **Configure email notifications** for booking confirmations
3. **Deploy to production** (Vercel, Railway, etc.)
4. **Add your real business information**
5. **Start accepting real customers!**

---

**Your NajCalendar MVP is ready to handle real customers!** 🎉
