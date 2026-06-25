import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { trainingModules, trainingProgress } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

export async function GET() {
  try {
    const modules = await db.select().from(trainingModules).orderBy(desc(trainingModules.createdAt));
    return NextResponse.json(modules);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch training modules" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = await db.insert(trainingModules).values({
      title: body.title,
      description: body.description,
      content: body.content,
      category: body.category,
      difficulty: body.difficulty,
      duration: body.duration,
    }).returning();
    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create training module" }, { status: 500 });
  }
}
