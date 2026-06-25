import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { resources, emergencyContacts } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type");
    
    if (type === "contacts") {
      const contacts = await db.select().from(emergencyContacts).orderBy(emergencyContacts.priority);
      return NextResponse.json(contacts);
    }
    
    const allResources = await db.select().from(resources).orderBy(desc(resources.createdAt));
    return NextResponse.json(allResources);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch resources" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = await db.insert(resources).values({
      title: body.title,
      description: body.description,
      category: body.category,
      url: body.url,
    }).returning();
    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create resource" }, { status: 500 });
  }
}
