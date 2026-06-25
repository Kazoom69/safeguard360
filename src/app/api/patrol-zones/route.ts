import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { patrolZones } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

export async function GET() {
  try {
    const zones = await db.select().from(patrolZones).orderBy(desc(patrolZones.createdAt));
    return NextResponse.json(zones);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch zones" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = await db.insert(patrolZones).values({
      name: body.name,
      description: body.description,
      lat: body.lat,
      lng: body.lng,
      radius: body.radius || 1.0,
      priority: body.priority || "medium",
      assignedOfficerId: body.assignedOfficerId,
      active: true,
    }).returning();
    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create zone" }, { status: 500 });
  }
}
