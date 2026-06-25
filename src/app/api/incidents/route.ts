import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { incidents } from "@/db/schema";
import { desc, eq, sql } from "drizzle-orm";

export async function GET() {
  try {
    const allIncidents = await db.select().from(incidents).orderBy(desc(incidents.reportedAt));
    return NextResponse.json(allIncidents);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch incidents" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = await db.insert(incidents).values({
      type: body.type,
      title: body.title,
      description: body.description,
      lat: body.lat,
      lng: body.lng,
      severity: body.severity,
      status: body.status || "active",
      verified: body.verified || false,
      anonymous: body.anonymous ?? true,
    }).returning();
    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create incident" }, { status: 500 });
  }
}
