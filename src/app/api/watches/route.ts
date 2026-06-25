import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { neighborhoodWatches } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function GET() {
  try {
    const watches = await db.select().from(neighborhoodWatches).orderBy(desc(neighborhoodWatches.createdAt));
    return NextResponse.json(watches);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch watches" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = await db.insert(neighborhoodWatches).values({
      name: body.name,
      area: body.area,
      lat: body.lat,
      lng: body.lng,
      memberCount: body.memberCount || 1,
    }).returning();
    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create watch" }, { status: 500 });
  }
}
