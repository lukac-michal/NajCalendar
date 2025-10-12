import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create a demo user
  const user = await prisma.user.upsert({
    where: { email: "demo@najcalendar.com" },
    update: {},
    create: {
      email: "demo@najcalendar.com",
      firstName: "Demo",
      lastName: "User",
      emailVerified: true,
    },
  });

  console.log("👤 Created demo user:", user.email);

  // Create a demo business
  const business = await prisma.business.upsert({
    where: { slug: "demo-salon" },
    update: {},
    create: {
      name: "Demo Hair Salon",
      slug: "demo-salon",
      description: "A beautiful hair salon for demonstration",
      industry: "beauty",
      timezone: "America/New_York",
      phone: "+1-555-0123",
      email: "contact@demosalon.com",
      userBusinesses: {
        create: {
          userId: user.id,
          role: "owner",
        },
      },
    },
  });

  console.log("🏢 Created demo business:", business.name);

  // Create a location
  const location = await prisma.location.upsert({
    where: { id: "demo-location" },
    update: {},
    create: {
      id: "demo-location",
      businessId: business.id,
      name: "Main Studio",
      address: "123 Beauty Street",
      city: "New York",
      state: "NY",
      postalCode: "10001",
      country: "US",
      phone: "+1-555-0123",
      timezone: "America/New_York",
    },
  });

  console.log("📍 Created demo location:", location.name);

  // Create staff members
  const sarah = await prisma.staff.create({
    data: {
      locationId: location.id,
      name: "Sarah Johnson",
      email: "sarah@demosalon.com",
      title: "Senior Stylist",
      bio: "Expert in modern cuts and coloring with 8 years of experience",
      color: "#8B5CF6",
      isBookable: true,
      isActive: true,
    },
  });

  const mike = await prisma.staff.create({
    data: {
      locationId: location.id,
      name: "Mike Rodriguez",
      email: "mike@demosalon.com",
      title: "Master Barber",
      bio: "Specializes in classic and modern men's cuts",
      color: "#10B981",
      isBookable: true,
      isActive: true,
    },
  });

  console.log("👥 Created staff members:", sarah.name, mike.name);

  // Create services
  const womensHaircut = await prisma.service.create({
    data: {
      locationId: location.id,
      name: "Women's Haircut",
      description: "Professional cut and styling for women",
      durationMinutes: 45,
      priceCents: 6500, // $65.00
      color: "#F59E0B",
      category: "Hair Services",
      onlineBookingEnabled: true,
      isActive: true,
    },
  });

  const mensHaircut = await prisma.service.create({
    data: {
      locationId: location.id,
      name: "Men's Haircut",
      description: "Classic or modern men's cut",
      durationMinutes: 30,
      priceCents: 4500, // $45.00
      color: "#3B82F6",
      category: "Hair Services",
      onlineBookingEnabled: true,
      isActive: true,
    },
  });

  const hairColor = await prisma.service.create({
    data: {
      locationId: location.id,
      name: "Hair Color",
      description: "Full color service with professional products",
      durationMinutes: 120,
      priceCents: 12000, // $120.00
      color: "#EF4444",
      category: "Color Services",
      onlineBookingEnabled: true,
      isActive: true,
    },
  });

  console.log("✂️ Created services:", womensHaircut.name, mensHaircut.name, hairColor.name);

  // Link staff to services
  await prisma.staffService.createMany({
    data: [
      { staffId: sarah.id, serviceId: womensHaircut.id, isPrimary: true },
      { staffId: sarah.id, serviceId: hairColor.id, isPrimary: true },
      { staffId: mike.id, serviceId: mensHaircut.id, isPrimary: true },
      { staffId: mike.id, serviceId: womensHaircut.id, isPrimary: false },
    ],
  });

  console.log("🔗 Linked staff to services");

  // Create availability rules for staff (Monday-Friday, 9 AM - 6 PM)
  const weekdays = [1, 2, 3, 4, 5]; // Monday to Friday
  for (const staff of [sarah, mike]) {
    for (const dayOfWeek of weekdays) {
      await prisma.availabilityRule.create({
        data: {
          staffId: staff.id,
          dayOfWeek,
          startTime: "09:00",
          endTime: "18:00",
          isAvailable: true,
          breakStartTime: "12:00",
          breakEndTime: "13:00",
        },
      });
    }

    // Saturday (shorter hours)
    await prisma.availabilityRule.create({
      data: {
        staffId: staff.id,
        dayOfWeek: 6, // Saturday
        startTime: "10:00",
        endTime: "16:00",
        isAvailable: true,
      },
    });
  }

  console.log("📅 Created availability rules for staff");

  // Create a few demo customers
  const customers = await prisma.customer.createMany({
    data: [
      {
        businessId: business.id,
        firstName: "John",
        lastName: "Doe",
        email: "john.doe@email.com",
        phone: "+1-555-0101",
        totalBookings: 3,
        totalSpentCents: 19500,
        averageRating: 4.8,
      },
      {
        businessId: business.id,
        firstName: "Jane",
        lastName: "Smith",
        email: "jane.smith@email.com",
        phone: "+1-555-0102",
        totalBookings: 1,
        totalSpentCents: 6500,
        averageRating: 5.0,
      },
      {
        businessId: business.id,
        firstName: "Michael",
        lastName: "Brown",
        email: "michael.brown@email.com",
        phone: "+1-555-0103",
        totalBookings: 2,
        totalSpentCents: 9000,
        averageRating: 4.5,
      },
    ],
  });

  console.log("👥 Created demo customers");

  console.log("✅ Seeding completed successfully!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("❌ Seeding failed:", e);
    await prisma.$disconnect();
    process.exit(1);
  });