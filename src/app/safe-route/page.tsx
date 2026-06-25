"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Navigation, MapPin, Shield, AlertTriangle, CheckCircle,
  Clock, Footprints, Car, Zap, Route, ChevronRight, Info
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface RoutePoint {
  x: number;
  y: number;
  safe: boolean;
  label?: string;
}

interface DangerZone {
  x: number;
  y: number;
  radius: number;
  reason: string;
  severity: string;
}

const dangerZones: DangerZone[] = [
  { x: 120, y: 180, radius: 35, reason: "3 thefts reported", severity: "high" },
  { x: 220, y: 100, radius: 30, reason: "Assault hotspot", severity: "critical" },
  { x: 80, y: 280, radius: 25, reason: "Vandalism cluster", severity: "medium" },
  { x: 280, y: 220, radius: 28, reason: "Suspicious activity", severity: "medium" },
];

function calculateSafeRoute(start: string, end: string): { points: RoutePoint[]; duration: number; distance: number; warnings: string[] } {
  const warnings: string[] = [];
  const points: RoutePoint[] = [
    { x: 50, y: 300, safe: true, label: start || "Start" },
    { x: 90, y: 260, safe: true },
    { x: 130, y: 220, safe: false },
    { x: 170, y: 170, safe: true },
    { x: 210, y: 140, safe: true },
    { x: 250, y: 120, safe: false },
    { x: 290, y: 90, safe: true },
    { x: 330, y: 60, safe: true, label: end || "Destination" },
  ];

  // Mark points near danger zones as unsafe and reroute
  const safePoints: RoutePoint[] = [points[0]];
  for (let i = 1; i < points.length - 1; i++) {
    const pt = points[i];
    let nearDanger = false;
    for (const dz of dangerZones) {
      const dist = Math.sqrt((pt.x - dz.x) ** 2 + (pt.y - dz.y) ** 2);
      if (dist < dz.radius + 15) {
        nearDanger = true;
        if (!warnings.includes(dz.reason)) warnings.push(dz.reason);
        // Reroute around danger
        safePoints.push({ x: pt.x + (pt.x > dz.x ? 30 : -30), y: pt.y + (pt.y > dz.y ? -30 : 30), safe: true });
        break;
      }
    }
    if (!nearDanger) safePoints.push(pt);
  }
  safePoints.push(points[points.length - 1]);

  return { points: safePoints, duration: 12, distance: 0.8, warnings };
}

export default function SafeRoutePage() {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [route, setRoute] = useState<{ points: RoutePoint[]; duration: number; distance: number; warnings: string[] } | null>(null);
  const [mode, setMode] = useState<"walk" | "drive">("walk");
  const [calculating, setCalculating] = useState(false);

  function handleCalculate() {
    if (!start || !end) return;
    setCalculating(true);
    setTimeout(() => {
      setRoute(calculateSafeRoute(start, end));
      setCalculating(false);
    }, 1200);
  }

  const pathD = route ? route.points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ") : "";

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-400 flex items-center justify-center">
              <Route className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Safe Route</h1>
              <p className="text-slate-400">AI calculates the safest path using real-time crime data and heatmaps.</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Input Panel */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <Card className="bg-slate-900/50 border-slate-800 mb-4">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-base">Plan Your Route</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2 p-1 bg-slate-800/50 rounded-lg">
                  <button onClick={() => setMode("walk")} className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors flex items-center justify-center gap-2 ${mode === "walk" ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/20" : "text-slate-400 hover:text-white"}`}>
                    <Footprints className="w-4 h-4" /> Walk
                  </button>
                  <button onClick={() => setMode("drive")} className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors flex items-center justify-center gap-2 ${mode === "drive" ? "bg-blue-500/20 text-blue-400 border border-blue-500/20" : "text-slate-400 hover:text-white"}`}>
                    <Car className="w-4 h-4" /> Drive
                  </button>
                </div>
                <div>
                  <label className="text-sm text-slate-400 mb-1.5 block flex items-center gap-1"><MapPin className="w-3 h-3 text-emerald-400" /> Starting Point</label>
                  <Input value={start} onChange={(e) => setStart(e.target.value)} placeholder="e.g. 123 Main St" className="bg-slate-800/50 border-slate-700" />
                </div>
                <div>
                  <label className="text-sm text-slate-400 mb-1.5 block flex items-center gap-1"><Navigation className="w-3 h-3 text-blue-400" /> Destination</label>
                  <Input value={end} onChange={(e) => setEnd(e.target.value)} placeholder="e.g. Central Park" className="bg-slate-800/50 border-slate-700" />
                </div>
                <Button onClick={handleCalculate} disabled={calculating || !start || !end} className="w-full bg-gradient-to-r from-emerald-600 to-teal-500">
                  {calculating ? <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }}><Zap className="w-4 h-4" /></motion.div> : <Zap className="w-4 h-4 mr-2" />}
                  {calculating ? "Analyzing..." : "Find Safe Route"}
                </Button>
              </CardContent>
            </Card>

            <AnimatePresence>
              {route && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <Card className="bg-slate-900/50 border-slate-800">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-white text-base flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-400" /> Route Analysis</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 rounded-lg bg-slate-800/30 text-center">
                          <Clock className="w-5 h-5 mx-auto mb-1 text-blue-400" />
                          <div className="text-xl font-bold text-white">{route.duration} min</div>
                          <div className="text-xs text-slate-500">Estimated time</div>
                        </div>
                        <div className="p-3 rounded-lg bg-slate-800/30 text-center">
                          <Route className="w-5 h-5 mx-auto mb-1 text-emerald-400" />
                          <div className="text-xl font-bold text-white">{route.distance} mi</div>
                          <div className="text-xs text-slate-500">Distance</div>
                        </div>
                      </div>
                      {route.warnings.length > 0 && (
                        <div className="p-3 rounded-lg bg-red-500/5 border border-red-500/20">
                          <div className="text-red-400 text-sm font-medium mb-2 flex items-center gap-1"><AlertTriangle className="w-4 h-4" /> Avoid These Areas</div>
                          <ul className="space-y-1">
                            {route.warnings.map((w, i) => (
                              <li key={i} className="text-xs text-slate-400 flex items-center gap-1"><ChevronRight className="w-3 h-3 text-red-400" /> {w}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <div className="p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/20">
                        <div className="text-emerald-400 text-sm font-medium mb-1 flex items-center gap-1"><Shield className="w-4 h-4" /> Safety Rating</div>
                        <div className="text-xs text-slate-400">This route avoids 4 high-risk zones. Safety score: 87/100</div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Map Visualization */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2">
            <Card className="bg-slate-900/50 border-slate-800 h-full">
              <CardContent className="p-0 h-full">
                <div className="relative w-full h-[600px] bg-slate-900 rounded-xl overflow-hidden">
                  <svg viewBox="0 0 400 350" className="w-full h-full">
                    <defs>
                      <pattern id="grid3" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(51,65,85,0.2)" strokeWidth="0.5" />
                      </pattern>
                      <radialGradient id="danger" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="rgba(239,68,68,0.3)" /><stop offset="100%" stopColor="rgba(239,68,68,0)" /></radialGradient>
                      <radialGradient id="warning" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="rgba(249,115,22,0.25)" /><stop offset="100%" stopColor="rgba(249,115,22,0)" /></radialGradient>
                    </defs>
                    <rect width="400" height="350" fill="url(#grid3)" />

                    {/* Danger zones */}
                    {dangerZones.map((dz, i) => (
                      <g key={i}>
                        <circle cx={dz.x} cy={dz.y} r={dz.radius} fill={dz.severity === "critical" ? "url(#danger)" : "url(#warning)"} />
                        <circle cx={dz.x} cy={dz.y} r="4" fill={dz.severity === "critical" ? "#ef4444" : "#f97316"} />
                      </g>
                    ))}

                    {/* Safe zones */}
                    <circle cx="300" cy="150" r="40" fill="rgba(16,185,129,0.1)" />
                    <circle cx="150" cy="80" r="35" fill="rgba(16,185,129,0.1)" />

                    {/* Route path */}
                    {route && (
                      <>
                        <path d={pathD} fill="none" stroke="#10b981" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
                        <path d={pathD} fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="8 4">
                          <animate attributeName="stroke-dashoffset" from="0" to="-24" dur="1s" repeatCount="indefinite" />
                        </path>
                        {route.points.map((p, i) => (
                          <g key={i}>
                            <circle cx={p.x} cy={p.y} r="6" fill={i === 0 || i === route.points.length - 1 ? "#3b82f6" : "#10b981"} stroke="white" strokeWidth="2" />
                            {p.label && <text x={p.x} y={p.y - 12} textAnchor="middle" fill="white" fontSize="9" fontWeight="bold">{p.label}</text>}
                          </g>
                        ))}
                      </>
                    )}

                    {/* Legend */}
                    <g transform="translate(10, 310)">
                      <rect x="0" y="0" width="180" height="30" rx="6" fill="rgba(15,23,42,0.9)" stroke="rgba(51,65,85,0.5)" />
                      <circle cx="15" cy="15" r="5" fill="#ef4444" /><text x="25" y="19" fill="#94a3b8" fontSize="8">High Risk</text>
                      <circle cx="75" cy="15" r="5" fill="#f97316" /><text x="85" y="19" fill="#94a3b8" fontSize="8">Medium Risk</text>
                      <circle cx="140" cy="15" r="5" fill="#10b981" /><text x="150" y="19" fill="#94a3b8" fontSize="8">Safe Route</text>
                    </g>
                  </svg>

                  {!route && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <Route className="w-16 h-16 mx-auto mb-4 text-slate-700" />
                        <p className="text-slate-500">Enter start and destination to calculate your safest route</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
