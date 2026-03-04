import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST() {
  try {
    // Create a test business directly in the database
    const timestamp = Date.now();
    const testBusiness = await db.business.create({
      data: {
        name: "Test Beauty Salon",
        slug: `test-beauty-salon-${timestamp}`,
        description: "A test beauty salon for demo purposes",
        industry: "Beauty & Wellness",
        phone: "+1 (555) 123-4567",
        email: "contact@testbeautysalon.com",
        website: "https://testbeautysalon.com",
        timezone: "America/New_York",
        isActive: true,
      },
    });

    return NextResponse.json({ 
      success: true, 
      message: "Test business created successfully",
      business: testBusiness
    });
  } catch (error) {
    console.error("Test business creation error:", error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : "Unknown error" 
      },
      { status: 500 }
    );
  }
}
