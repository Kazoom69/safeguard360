import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { safetyReports } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function GET() {
  try {
    const reports = await db.select().from(safetyReports).orderBy(desc(safetyReports.createdAt));
    return NextResponse.json(reports);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch reports" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = await db.insert(safetyReports).values({
      type: body.type,
      title: body.title,
      description: body.description,
      lat: body.lat,
      lng: body.lng,
      status: "pending",
    }).returning();
    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create report" }, { status: 500 });
  }
}
