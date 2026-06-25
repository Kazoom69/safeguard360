import { db } from "./index";
import {
  users, incidents, safetyTips, trainingModules, safetyReports,
  neighborhoodWatches, watchMessages, patrolZones, cases, alerts,
  safetyFeed, auditLogs, resources, emergencyContacts
} from "./schema";

async function seed() {
  console.log("Seeding database...");

  await db.insert(users).values([
    { email: "citizen@demo.com", name: "Jane Citizen", role: "citizen", trustScore: 72, academyModulesCompleted: 3, reportsSubmitted: 2, reportsVerified: 1, verified: true },
    { email: "officer@demo.com", name: "Officer Mike Torres", role: "officer", badgeNumber: "MPD-4521", department: "Metro Police Department", rank: "Sergeant", unit: "Patrol Division", jurisdiction: "Metro City", verified: true, trustScore: 100 },
    { email: "chief@demo.com", name: "Chief Sarah Mitchell", role: "officer", badgeNumber: "MPD-0001", department: "Metro Police Department", rank: "Chief", unit: "Command", jurisdiction: "Metro City", verified: true, trustScore: 100 },
  ]);

  await db.insert(incidents).values([
    { type: "theft", title: "Vehicle Break-in", description: "Car window smashed, items stolen from back seat", lat: 40.758, lng: -73.9855, severity: "medium", status: "active", dispatchStatus: "en_route", verified: true, anonymous: true, assignedOfficerId: 2, caseNumber: "CASE-2025-001" },
    { type: "assault", title: "Street Assault", description: "Physical altercation reported near bus stop", lat: 40.7489, lng: -73.968, severity: "high", status: "active", dispatchStatus: "on_scene", verified: true, anonymous: true, assignedOfficerId: 2, caseNumber: "CASE-2025-001" },
    { type: "burglary", title: "Home Invasion", description: "Forced entry through back door, jewelry taken", lat: 40.7282, lng: -73.9942, severity: "critical", status: "active", dispatchStatus: "unassigned", verified: false, anonymous: true, assignedOfficerId: 3, caseNumber: "CASE-2025-002" },
    { type: "vandalism", title: "Graffiti Damage", description: "Property defaced with spray paint on main street", lat: 40.7614, lng: -73.9776, severity: "low", status: "resolved", dispatchStatus: "resolved", verified: true, anonymous: true, assignedOfficerId: 2, caseNumber: "CASE-2025-004" },
    { type: "suspicious", title: "Suspicious Person", description: "Individual loitering near school entrance for 2 hours", lat: 40.7505, lng: -73.9934, severity: "medium", status: "pending", dispatchStatus: "unassigned", verified: false, anonymous: true },
    { type: "fraud", title: "Credit Card Fraud", description: "Unauthorized transactions detected on multiple accounts", lat: 40.7395, lng: -74.0027, severity: "high", status: "active", dispatchStatus: "investigating", verified: true, anonymous: true, assignedOfficerId: 2, caseNumber: "CASE-2025-003" },
  ]);

  await db.insert(safetyTips).values([
    { title: "Always Lock Your Doors", content: "Whether at home or in your vehicle, always lock your doors even if you are only stepping away for a moment.", category: "home", author: "SafeGuard360 Team" },
    { title: "Be Aware of Your Surroundings", content: "Avoid distractions like phones when walking in public. Keep your head up and trust your instincts.", category: "personal", author: "SafeGuard360 Team" },
    { title: "Secure Your WiFi Network", content: "Use WPA3 encryption, change default router passwords, and disable WPS.", category: "digital", author: "SafeGuard360 Team" },
    { title: "Install Motion Sensor Lights", content: "Outdoor lighting with motion sensors is one of the most effective deterrents against nighttime burglaries.", category: "home", author: "SafeGuard360 Team" },
    { title: "Report Suspicious Activity", content: "If you see something that doesn't feel right, report it. Your observation could prevent a crime.", category: "community", author: "SafeGuard360 Team" },
  ]);

  await db.insert(trainingModules).values([
    { title: "Situational Awareness Basics", description: "Learn to recognize potential threats before they escalate.", content: "Situational awareness covers: 1) The OODA Loop, 2) Environmental scanning, 3) Pre-assault indicators, 4) Trusting intuition, 5) Mental checklists.", category: "personal", difficulty: "beginner", duration: 15 },
    { title: "Home Security Fundamentals", description: "Secure your residence with proven crime prevention techniques.", content: "Protecting your home: 1) Layered security, 2) Door/window hardening, 3) Lighting strategies, 4) Alarm optimization, 5) Safe room concepts.", category: "home", difficulty: "beginner", duration: 20 },
    { title: "Cybercrime Prevention", description: "Protect yourself from digital threats and online fraud.", content: "Digital safety: 1) Password security, 2) Phishing identification, 3) Social engineering, 4) Safe browsing, 5) Identity theft prevention.", category: "digital", difficulty: "intermediate", duration: 25 },
    { title: "Active Threat Response", description: "Critical skills for responding to active threats in public spaces.", content: "Run, Hide, Fight: 1) Situational assessment, 2) Escape routes, 3) Barricading, 4) When to fight, 5) Post-incident actions.", category: "emergency", difficulty: "advanced", duration: 30 },
  ]);

  await db.insert(safetyReports).values([
    { type: "suspicious", title: "Unusual Vehicle Activity", description: "Same vehicle circling neighborhood for past 3 nights between 2-4 AM", lat: 40.755, lng: -73.98, status: "pending" },
    { type: "fraud", title: "Door-to-Door Scam", description: "Individuals claiming to be utility workers asking to enter homes", lat: 40.742, lng: -73.99, status: "pending" },
    { type: "theft", title: "Package Theft Ring", description: "Multiple packages stolen from porches on Elm Street", lat: 40.76, lng: -73.975, status: "active" },
  ]);

  await db.insert(neighborhoodWatches).values([
    { name: "Downtown Safety Alliance", area: "Downtown District", lat: 40.758, lng: -73.9855, memberCount: 45, safetyScore: 72, leaderId: 1 },
    { name: "Riverside Watch Program", area: "Riverside Community", lat: 40.7282, lng: -73.9942, memberCount: 32, safetyScore: 58, leaderId: 2 },
    { name: "Uptown Guardian Network", area: "Uptown Neighborhood", lat: 40.7614, lng: -73.9776, memberCount: 67, safetyScore: 89, leaderId: 3 },
  ]);

  await db.insert(watchMessages).values([
    { watchGroupId: 1, userId: 1, userName: "Jane Citizen", message: "Saw a suspicious person near the park entrance today around 3pm. Male, gray hoodie, kept looking around." },
    { watchGroupId: 1, userId: 2, userName: "Marcus Johnson", message: "Thanks for the heads up Jane. I'll keep an eye out during my evening walk." },
    { watchGroupId: 1, userId: 3, userName: "Officer Mike Torres", message: "Metro PD has increased patrols in the downtown area. Please continue reporting any suspicious activity." },
    { watchGroupId: 1, userId: 1, userName: "Jane Citizen", message: "The new motion lights I installed last week are working great! Caught a raccoon on camera though 😄" },
  ]);

  await db.insert(patrolZones).values([
    { name: "Downtown Core", description: "High-traffic commercial district with elevated theft risk", lat: 40.758, lng: -73.9855, radius: 0.8, priority: "high", active: true, incidentCount: 12 },
    { name: "Riverside Park", description: "Residential area with recent burglary spike", lat: 40.7282, lng: -73.9942, radius: 1.2, priority: "critical", active: true, incidentCount: 8 },
    { name: "Uptown District", description: "Stable zone, routine patrol recommended", lat: 40.7614, lng: -73.9776, radius: 1.0, priority: "medium", active: true, incidentCount: 3 },
    { name: "Westside Industrial", description: "Low activity, overnight surveillance needed", lat: 40.7395, lng: -74.0027, radius: 1.5, priority: "low", active: true, incidentCount: 1 },
  ]);

  await db.insert(cases).values([
    { caseNumber: "CASE-2025-001", title: "Downtown Theft Ring", description: "Organized group targeting vehicles in downtown area. 12 confirmed incidents linked.", type: "theft", status: "investigating", priority: "high", assignedOfficerId: 2, incidentIds: "1,2,5", notes: "Suspect vehicle identified: black sedan, partial plate ABC-***" },
    { caseNumber: "CASE-2025-002", title: "Riverside Burglary Series", description: "Series of home invasions in Riverside area. Forced entry pattern consistent across incidents.", type: "burglary", status: "open", priority: "critical", assignedOfficerId: 3, incidentIds: "3", notes: "Forensics collecting DNA evidence from scene 3" },
    { caseNumber: "CASE-2025-003", title: "Credit Card Fraud Network", description: "Multi-victim fraud scheme involving cloned cards. Cross-jurisdictional investigation.", type: "fraud", status: "investigating", priority: "high", assignedOfficerId: 2, incidentIds: "6", notes: "FBI notified, joint task force forming" },
    { caseNumber: "CASE-2025-004", title: "Vandalism Spree", description: "Graffiti and property damage across 8 locations. Suspects identified via surveillance.", type: "vandalism", status: "resolved", priority: "low", assignedOfficerId: 2, incidentIds: "4", notes: "Two suspects in custody, restitution ordered" },
  ]);

  await db.insert(alerts).values([
    { title: "Theft Alert - Downtown", message: "Multiple vehicle break-ins reported in downtown area. Avoid leaving valuables visible.", type: "alert", severity: "high", area: "Downtown", lat: 40.758, lng: -73.9855, radius: 0.5, active: true },
    { title: "Suspicious Activity - Riverside", message: "Individual observed checking door handles on Elm Street. Report any sightings.", type: "suspicious", severity: "medium", area: "Riverside", lat: 40.7282, lng: -73.9942, radius: 0.3, active: true },
    { title: "Burglary Warning - Westside", message: "Forced entry pattern detected. Ensure all doors and windows are secured.", type: "burglary", severity: "critical", area: "Westside", lat: 40.7395, lng: -74.0027, radius: 0.8, active: true },
  ]);

  await db.insert(safetyFeed).values([
    { title: "Theft Alert - Downtown Core", content: "Multiple vehicle break-ins reported in the downtown area between 2-4 AM. Suspect vehicle: black sedan.", type: "alert", severity: "high", author: "Metro PD", area: "Downtown", pinned: true },
    { title: "Missing Person: Sarah Chen", content: "Last seen near Riverside Park wearing a blue jacket and jeans. Contact Metro PD immediately.", type: "missing", severity: "critical", author: "Metro PD", area: "Riverside", pinned: true },
    { title: "Winter Storm Warning", content: "Heavy snowfall expected tonight. Roads may be hazardous. Drive with caution.", type: "weather", severity: "medium", author: "Emergency Services", area: "Citywide", pinned: false },
    { title: "Community Safety Tip: Package Theft", content: "Package thefts are up 23% this month. Use delivery lockers or install a video doorbell.", type: "tip", severity: "low", author: "SafeGuard360 Team", area: "Citywide", pinned: false },
    { title: "Neighborhood Watch Meeting", content: "Join us this Thursday at 7 PM at the Community Center.", type: "community", severity: "info", author: "Downtown Safety Alliance", area: "Downtown", pinned: false },
    { title: "Police Announcement: DUI Checkpoint", content: "Sobriety checkpoint scheduled for Friday night on Main St.", type: "announcement", severity: "info", author: "Metro PD", area: "Main St", pinned: false },
    { title: "Suspicious Activity - Uptown", content: "Individual observed attempting to open car doors on Oak Avenue.", type: "alert", severity: "medium", author: "Citizen Report", area: "Uptown", pinned: false },
    { title: "Safety Reminder: Lock Your Doors", content: "40% of burglaries occur through unlocked doors. Always lock up.", type: "tip", severity: "low", author: "SafeGuard360 Team", area: "Citywide", pinned: false },
  ]);

  await db.insert(auditLogs).values([
    { userId: 2, userName: "Officer Mike Torres", action: "VIEW", resource: "incidents", details: "Viewed all active incidents" },
    { userId: 2, userName: "Officer Mike Torres", action: "CREATE", resource: "case", details: "Created case CASE-2025-001" },
    { userId: 3, userName: "Chief Sarah Mitchell", action: "VIEW", resource: "analytics", details: "Viewed monthly crime trends" },
    { userId: 1, userName: "Jane Citizen", action: "CREATE", resource: "report", details: "Submitted anonymous tip #1024" },
  ]);

  await db.insert(resources).values([
    { title: "Personal Safety Checklist", description: "Comprehensive checklist for assessing personal safety.", category: "guide", url: null },
    { title: "Home Security Assessment Guide", description: "Step-by-step guide to evaluate home security.", category: "guide", url: null },
    { title: "Victims Rights Handbook", description: "Understanding your rights as a crime victim.", category: "legal", url: null },
    { title: "Starting a Neighborhood Watch", description: "Complete toolkit for organizing neighborhood watch.", category: "community", url: null },
  ]);

  await db.insert(emergencyContacts).values([
    { name: "Emergency Services", phone: "911", type: "emergency", priority: 1 },
    { name: "Crime Stoppers", phone: "1-800-222-TIPS", type: "tips", priority: 2 },
    { name: "Domestic Violence Hotline", phone: "1-800-799-7233", type: "support", priority: 3 },
    { name: "National Sexual Assault Hotline", phone: "1-800-656-4673", type: "support", priority: 4 },
    { name: "FBI Tip Line", phone: "1-800-CALL-FBI", type: "tips", priority: 5 },
    { name: "Poison Control", phone: "1-800-222-1222", type: "emergency", priority: 6 },
  ]);

  console.log("Database seeded successfully!");
}

seed().catch(console.error);
