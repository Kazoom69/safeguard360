import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { watchMessages } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const groupId = searchParams.get("groupId");
    if (!groupId) return NextResponse.json([]);
    const messages = await db.select().from(watchMessages).where(eq(watchMessages.watchGroupId, parseInt(groupId))).orderBy(desc(watchMessages.createdAt)).limit(50);
    return NextResponse.json(messages.reverse());
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch messages" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = await db.insert(watchMessages).values({
      watchGroupId: body.watchGroupId,
      userId: body.userId,
      userName: body.userName,
      message: body.message,
    }).returning();
    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
