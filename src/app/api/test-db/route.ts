import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    // Test database connection by counting users
    const userCount = await db.user.count();
    return NextResponse.json({ 
      success: true, 
      message: `Database connected successfully. Found ${userCount} users.`,
      userCount 
    });
  } catch (error) {
    console.error("Database test error:", error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : "Unknown database error" 
      },
      { status: 500 }
    );
  }
}
