"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Crosshair, MapPin, Plus, X, Shield, AlertTriangle,
  CheckCircle, Clock, Users
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import { useAuth } from "@/lib/auth-context";

interface PatrolZone {
  id: number;
  name: string;
  description: string | null;
  lat: number;
  lng: number;
  radius: number;
  priority: string;
  assignedOfficerId: number | null;
  active: boolean;
  incidentCount: number;
  createdAt: string;
}

const priorityColors: Record<string, string> = {
  critical: "bg-red-500/10 text-red-400 border-red-500/20",
  high: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  medium: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  low: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
};

export default function PatrolZonesPage() {
  const { isOfficer } = useAuth();
  const [zones, setZones] = useState<PatrolZone[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [newZone, setNewZone] = useState({ name: "", description: "", lat: 40.7128, lng: -74.006, radius: 1, priority: "medium" });

  useEffect(() => {
    fetchZones();
  }, []);

  async function fetchZones() {
    try {
      const res = await fetch("/api/patrol-zones");
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) setZones(data);
      else setZones(getDefaultZones());
    } catch {
      setZones(getDefaultZones());
    }
  }

  function getDefaultZones(): PatrolZone[] {
    return [
      { id: 1, name: "Downtown Core", description: "High-traffic commercial district with elevated theft risk", lat: 40.758, lng: -73.9855, radius: 0.8, priority: "high", assignedOfficerId: null, active: true, incidentCount: 12, createdAt: "2025-01-10" },
      { id: 2, name: "Riverside Park", description: "Residential area with recent burglary spike", lat: 40.7282, lng: -73.9942, radius: 1.2, priority: "critical", assignedOfficerId: null, active: true, incidentCount: 8, createdAt: "2025-01-12" },
      { id: 3, name: "Uptown District", description: "Stable zone, routine patrol recommended", lat: 40.7614, lng: -73.9776, radius: 1.0, priority: "medium", assignedOfficerId: null, active: true, incidentCount: 3, createdAt: "2025-01-14" },
      { id: 4, name: "Westside Industrial", description: "Low activity, overnight surveillance needed", lat: 40.7395, lng: -74.0027, radius: 1.5, priority: "low", assignedOfficerId: null, active: true, incidentCount: 1, createdAt: "2025-01-15" },
    ];
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await fetch("/api/patrol-zones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newZone),
      });
      if (res.ok) {
        setShowAdd(false);
        setNewZone({ name: "", description: "", lat: 40.7128, lng: -74.006, radius: 1, priority: "medium" });
        fetchZones();
      }
    } catch (e) { console.error(e); }
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white mb-1">Patrol Zone Management</h1>
              <p className="text-slate-400">Define, assign, and monitor patrol coverage areas with incident tracking.</p>
            </div>
            <Button onClick={() => setShowAdd(true)} className="bg-gradient-to-r from-blue-600 to-cyan-500">
              <Plus className="w-4 h-4 mr-2" /> Create Zone
            </Button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-2">
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Crosshair className="w-5 h-5 text-blue-400" />
                  Active Patrol Zones
                </CardTitle>
                <CardDescription>{zones.length} zones currently monitored</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {zones.map((zone, i) => (
                  <motion.div key={zone.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }} className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/30 hover:border-slate-600/50 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${zone.priority === "critical" ? "bg-red-500/10" : zone.priority === "high" ? "bg-orange-500/10" : "bg-blue-500/10"}`}>
                          <Crosshair className={`w-5 h-5 ${zone.priority === "critical" ? "text-red-400" : zone.priority === "high" ? "text-orange-400" : "text-blue-400"}`} />
                        </div>
                        <div>
                          <div className="text-white font-medium">{zone.name}</div>
                          <div className="text-xs text-slate-500">{zone.description}</div>
                        </div>
                      </div>
                      <Badge variant="outline" className={priorityColors[zone.priority]}>{zone.priority}</Badge>
                    </div>
                    <div className="flex items-center gap-4 mt-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {zone.lat.toFixed(4)}, {zone.lng.toFixed(4)}</span>
                      <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> {zone.radius} mi radius</span>
                      <span className="flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> {zone.incidentCount} incidents</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {new Date(zone.createdAt).toLocaleDateString()}</span>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <Card className="bg-slate-900/50 border-slate-800 mb-4">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-base">Zone Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { label: "Total Zones", value: zones.length, icon: Crosshair, color: "text-blue-400" },
                  { label: "Critical Priority", value: zones.filter((z) => z.priority === "critical").length, icon: AlertTriangle, color: "text-red-400" },
                  { label: "High Priority", value: zones.filter((z) => z.priority === "high").length, icon: Shield, color: "text-orange-400" },
                  { label: "Total Incidents", value: zones.reduce((a, z) => a + z.incidentCount, 0), icon: AlertTriangle, color: "text-amber-400" },
                ].map((stat) => (
                  <div key={stat.label} className="flex items-center justify-between p-3 rounded-lg bg-slate-800/30">
                    <div className="flex items-center gap-2">
                      <stat.icon className={`w-4 h-4 ${stat.color}`} />
                      <span className="text-sm text-slate-300">{stat.label}</span>
                    </div>
                    <span className="text-white font-semibold">{stat.value}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-base">Coverage Map</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-square rounded-xl bg-slate-800/30 border border-slate-700/30 relative overflow-hidden">
                  <svg viewBox="0 0 300 300" className="w-full h-full">
                    <defs>
                      <pattern id="grid2" width="30" height="30" patternUnits="userSpaceOnUse">
                        <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(51,65,85,0.2)" strokeWidth="0.5" />
                      </pattern>
                    </defs>
                    <rect width="300" height="300" fill="url(#grid2)" />
                    {zones.map((zone, i) => {
                      const cx = 60 + (i % 2) * 180;
                      const cy = 60 + Math.floor(i / 2) * 120;
                      const r = zone.radius * 40;
                      const color = zone.priority === "critical" ? "rgba(239,68,68,0.15)" : zone.priority === "high" ? "rgba(249,115,22,0.15)" : "rgba(59,130,246,0.15)";
                      const stroke = zone.priority === "critical" ? "#ef4444" : zone.priority === "high" ? "#f97316" : "#3b82f6";
                      return (
                        <g key={zone.id}>
                          <circle cx={cx} cy={cy} r={r} fill={color} stroke={stroke} strokeWidth="1.5" strokeDasharray="4 2" />
                          <circle cx={cx} cy={cy} r="5" fill={stroke} />
                          <text x={cx} y={cy - r - 8} textAnchor="middle" fill="#94a3b8" fontSize="8">{zone.name}</text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {showAdd && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="w-full max-w-lg">
            <Card className="bg-slate-900 border-slate-700">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-white">Create Patrol Zone</CardTitle>
                  <button onClick={() => setShowAdd(false)} className="text-slate-500 hover:text-white"><X className="w-5 h-5" /></button>
                </div>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAdd} className="space-y-4">
                  <div>
                    <label className="text-sm text-slate-400 mb-1 block">Zone Name</label>
                    <Input value={newZone.name} onChange={(e) => setNewZone({ ...newZone, name: e.target.value })} placeholder="e.g. Downtown Core" required className="bg-slate-800/50 border-slate-700" />
                  </div>
                  <div>
                    <label className="text-sm text-slate-400 mb-1 block">Description</label>
                    <Input value={newZone.description} onChange={(e) => setNewZone({ ...newZone, description: e.target.value })} placeholder="Brief description of the zone" className="bg-slate-800/50 border-slate-700" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-slate-400 mb-1 block">Latitude</label>
                      <Input type="number" step="0.0001" value={newZone.lat} onChange={(e) => setNewZone({ ...newZone, lat: parseFloat(e.target.value) })} className="bg-slate-800/50 border-slate-700" />
                    </div>
                    <div>
                      <label className="text-sm text-slate-400 mb-1 block">Longitude</label>
                      <Input type="number" step="0.0001" value={newZone.lng} onChange={(e) => setNewZone({ ...newZone, lng: parseFloat(e.target.value) })} className="bg-slate-800/50 border-slate-700" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-slate-400 mb-1 block">Radius (miles)</label>
                      <Input type="number" step="0.1" value={newZone.radius} onChange={(e) => setNewZone({ ...newZone, radius: parseFloat(e.target.value) })} className="bg-slate-800/50 border-slate-700" />
                    </div>
                    <div>
                      <label className="text-sm text-slate-400 mb-1 block">Priority</label>
                      <Select options={[{ value: "low", label: "Low" }, { value: "medium", label: "Medium" }, { value: "high", label: "High" }, { value: "critical", label: "Critical" }]} value={newZone.priority} onChange={(e) => setNewZone({ ...newZone, priority: e.target.value })} className="bg-slate-800/50 border-slate-700" />
                    </div>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <Button type="button" variant="outline" onClick={() => setShowAdd(false)} className="flex-1 border-slate-700">Cancel</Button>
                    <Button type="submit" className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-500">Create Zone</Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
