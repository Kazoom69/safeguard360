import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { action, email, name, role, badgeNumber, department } = body;

    if (action === "register") {
      const existing = await db.select().from(users).where(eq(users.email, email));
      if (existing.length > 0) {
        return NextResponse.json({ error: "User already exists" }, { status: 400 });
      }
      const result = await db.insert(users).values({
        email,
        name,
        role: role || "citizen",
        badgeNumber: badgeNumber || null,
        department: department || null,
        verified: role === "officer" ? false : true,
      }).returning();
      return NextResponse.json({ user: result[0] }, { status: 201 });
    }

    if (action === "login") {
      const user = await db.select().from(users).where(eq(users.email, email));
      if (user.length === 0) {
        return NextResponse.json({ error: "User not found" }, { status: 404 });
      }
      return NextResponse.json({ user: user[0] });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: "Auth failed" }, { status: 500 });
  }
}
