import { NextResponse } from "next/server";
import { db } from "@/db";
import { incidents, safetyReports, trainingProgress } from "@/db/schema";
import { sql } from "drizzle-orm";

export async function GET() {
  try {
    const totalIncidents = await db.select({ count: sql<number>`count(*)` }).from(incidents);
    const activeIncidents = await db.select({ count: sql<number>`count(*)` }).from(incidents).where(sql`${incidents.status} = 'active'`);
    const verifiedIncidents = await db.select({ count: sql<number>`count(*)` }).from(incidents).where(sql`${incidents.verified} = true`);
    const totalReports = await db.select({ count: sql<number>`count(*)` }).from(safetyReports);
    const pendingReports = await db.select({ count: sql<number>`count(*)` }).from(safetyReports).where(sql`${safetyReports.status} = 'pending'`);
    const completedTraining = await db.select({ count: sql<number>`count(*)` }).from(trainingProgress).where(sql`${trainingProgress.completed} = true`);

    const incidentsByType = await db.select({
      type: incidents.type,
      count: sql<number>`count(*)`,
    }).from(incidents).groupBy(incidents.type);

    const incidentsBySeverity = await db.select({
      severity: incidents.severity,
      count: sql<number>`count(*)`,
    }).from(incidents).groupBy(incidents.severity);

    const monthlyTrend = await db.select({
      month: sql<string>`to_char(${incidents.reportedAt}, 'Mon YYYY')`,
      count: sql<number>`count(*)`,
    }).from(incidents).groupBy(sql`to_char(${incidents.reportedAt}, 'Mon YYYY')`).orderBy(sql`min(${incidents.reportedAt})`);

    return NextResponse.json({
      summary: {
        totalIncidents: totalIncidents[0]?.count || 0,
        activeIncidents: activeIncidents[0]?.count || 0,
        verifiedIncidents: verifiedIncidents[0]?.count || 0,
        totalReports: totalReports[0]?.count || 0,
        pendingReports: pendingReports[0]?.count || 0,
        completedTraining: completedTraining[0]?.count || 0,
      },
      incidentsByType,
      incidentsBySeverity,
      monthlyTrend,
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 });
  }
}
