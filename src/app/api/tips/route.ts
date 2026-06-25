import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { safetyTips } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function GET() {
  try {
    const tips = await db.select().from(safetyTips).orderBy(desc(safetyTips.createdAt));
    return NextResponse.json(tips);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch tips" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = await db.insert(safetyTips).values({
      title: body.title,
      content: body.content,
      category: body.category,
      author: body.author,
    }).returning();
    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create tip" }, { status: 500 });
  }
}
