import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { safetyFeed } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

export async function GET() {
  try {
    const items = await db.select().from(safetyFeed).orderBy(desc(safetyFeed.pinned), desc(safetyFeed.createdAt));
    return NextResponse.json(items);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch feed" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = await db.insert(safetyFeed).values({
      title: body.title,
      content: body.content,
      type: body.type,
      severity: body.severity || "info",
      author: body.author,
      area: body.area,
      pinned: body.pinned || false,
    }).returning();
    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create feed item" }, { status: 500 });
  }
}
