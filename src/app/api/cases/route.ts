import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { cases } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

export async function GET() {
  try {
    const allCases = await db.select().from(cases).orderBy(desc(cases.createdAt));
    return NextResponse.json(allCases);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch cases" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const caseNum = `CASE-${Date.now()}`;
    const result = await db.insert(cases).values({
      caseNumber: caseNum,
      title: body.title,
      description: body.description,
      type: body.type,
      status: body.status || "open",
      priority: body.priority || "medium",
      assignedOfficerId: body.assignedOfficerId,
      incidentIds: body.incidentIds || "",
      notes: body.notes || "",
    }).returning();
    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create case" }, { status: 500 });
  }
}
