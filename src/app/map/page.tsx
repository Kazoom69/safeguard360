"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin, AlertTriangle, Shield, Filter, Search, Plus,
  X, Crosshair, Layers, Info
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

interface Incident {
  id: number;
  type: string;
  title: string;
  description: string;
  lat: number;
  lng: number;
  severity: string;
  status: string;
  verified: boolean;
  reportedAt: string;
}

const incidentTypes = [
  { value: "all", label: "All Types" },
  { value: "theft", label: "Theft" },
  { value: "assault", label: "Assault" },
  { value: "burglary", label: "Burglary" },
  { value: "vandalism", label: "Vandalism" },
  { value: "fraud", label: "Fraud" },
  { value: "suspicious", label: "Suspicious Activity" },
];

const severityOptions = [
  { value: "all", label: "All Severities" },
  { value: "critical", label: "Critical" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

const severityColors: Record<string, string> = {
  critical: "#ef4444",
  high: "#f97316",
  medium: "#f59e0b",
  low: "#10b981",
};

const typeIcons: Record<string, string> = {
  theft: "T",
  assault: "A",
  burglary: "B",
  vandalism: "V",
  fraud: "F",
  suspicious: "S",
};

export default function MapPage() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [filteredIncidents, setFilteredIncidents] = useState<Incident[]>([]);
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [filterType, setFilterType] = useState("all");
  const [filterSeverity, setFilterSeverity] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [newIncident, setNewIncident] = useState({
    type: "suspicious",
    title: "",
    description: "",
    severity: "medium",
    lat: 40.7128,
    lng: -74.006,
  });

  useEffect(() => {
    fetchIncidents();
  }, []);

  useEffect(() => {
    let filtered = incidents;
    if (filterType !== "all") filtered = filtered.filter((i) => i.type === filterType);
    if (filterSeverity !== "all") filtered = filtered.filter((i) => i.severity === filterSeverity);
    if (searchQuery) filtered = filtered.filter((i) => i.title.toLowerCase().includes(searchQuery.toLowerCase()));
    setFilteredIncidents(filtered);
  }, [incidents, filterType, filterSeverity, searchQuery]);

  async function fetchIncidents() {
    try {
      const res = await fetch("/api/incidents");
      const data = await res.json();
      setIncidents(data);
      setFilteredIncidents(data);
    } catch (e) {
      console.error(e);
    }
  }

  async function handleAddIncident(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await fetch("/api/incidents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...newIncident, status: "active", verified: false, anonymous: true }),
      });
      if (res.ok) {
        setShowAddModal(false);
        setNewIncident({ type: "suspicious", title: "", description: "", severity: "medium", lat: 40.7128, lng: -74.006 });
        fetchIncidents();
      }
    } catch (e) {
      console.error(e);
    }
  }

  const mapIncidents = filteredIncidents.length > 0 ? filteredIncidents : [
    { id: 1, type: "theft", title: "Vehicle Break-in", description: "Car window smashed, items stolen", lat: 40.758, lng: -73.9855, severity: "medium", status: "active", verified: true, reportedAt: "2025-01-15" },
    { id: 2, type: "assault", title: "Street Assault", description: "Physical altercation reported", lat: 40.7489, lng: -73.968, severity: "high", status: "active", verified: true, reportedAt: "2025-01-14" },
    { id: 3, type: "burglary", title: "Home Invasion", description: "Forced entry through back door", lat: 40.7282, lng: -73.9942, severity: "critical", status: "active", verified: false, reportedAt: "2025-01-13" },
    { id: 4, type: "vandalism", title: "Graffiti Damage", description: "Property defaced with spray paint", lat: 40.7614, lng: -73.9776, severity: "low", status: "resolved", verified: true, reportedAt: "2025-01-12" },
    { id: 5, type: "suspicious", title: "Suspicious Person", description: "Individual loitering near school", lat: 40.7505, lng: -73.9934, severity: "medium", status: "pending", verified: false, reportedAt: "2025-01-11" },
    { id: 6, type: "fraud", title: "Credit Card Fraud", description: "Unauthorized transactions detected", lat: 40.7395, lng: -74.0027, severity: "high", status: "active", verified: true, reportedAt: "2025-01-10" },
  ];

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white mb-1">Safety Intelligence Map</h1>
              <p className="text-slate-400">Real-time incident visualization with AI-powered risk zones</p>
            </div>
            <Button onClick={() => setShowAddModal(true)} className="bg-gradient-to-r from-blue-600 to-cyan-500">
              <Plus className="w-4 h-4 mr-2" /> Report Incident
            </Button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-1 space-y-4">
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-base flex items-center gap-2">
                  <Filter className="w-4 h-4" /> Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <label className="text-xs text-slate-500 mb-1 block">Search</label>
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <Input placeholder="Search incidents..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-9 bg-slate-800/50 border-slate-700" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-slate-500 mb-1 block">Incident Type</label>
                  <Select options={incidentTypes} value={filterType} onChange={(e) => setFilterType(e.target.value)} className="bg-slate-800/50 border-slate-700" />
                </div>
                <div>
                  <label className="text-xs text-slate-500 mb-1 block">Severity</label>
                  <Select options={severityOptions} value={filterSeverity} onChange={(e) => setFilterSeverity(e.target.value)} className="bg-slate-800/50 border-slate-700" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-base flex items-center gap-2">
                  <Layers className="w-4 h-4" /> Legend
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {Object.entries(severityColors).map(([sev, color]) => (
                  <div key={sev} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
                    <span className="text-sm text-slate-400 capitalize">{sev}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-base">Active Incidents</CardTitle>
              </CardHeader>
              <CardContent className="max-h-[400px] overflow-y-auto scrollbar-hide space-y-2">
                {mapIncidents.map((incident) => (
                  <div key={incident.id} onClick={() => setSelectedIncident(incident)} className={`p-3 rounded-lg cursor-pointer transition-colors ${selectedIncident?.id === incident.id ? "bg-blue-500/10 border border-blue-500/20" : "bg-slate-800/30 border border-slate-700/30 hover:bg-slate-800/50"}`}>
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: severityColors[incident.severity] }} />
                      <span className="text-sm text-white font-medium truncate">{incident.title}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="capitalize">{incident.type}</span>
                      <span>{new Date(incident.reportedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-3">
            <Card className="bg-slate-900/50 border-slate-800 h-[700px] relative overflow-hidden">
              <CardContent className="p-0 h-full relative">
                <div className="absolute inset-0 bg-slate-900">
                  <svg viewBox="0 0 800 600" className="w-full h-full">
                    <defs>
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(51,65,85,0.3)" strokeWidth="0.5" />
                      </pattern>
                      <radialGradient id="heat1" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="rgba(239,68,68,0.4)" />
                        <stop offset="100%" stopColor="rgba(239,68,68,0)" />
                      </radialGradient>
                      <radialGradient id="heat2" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="rgba(249,115,22,0.3)" />
                        <stop offset="100%" stopColor="rgba(249,115,22,0)" />
                      </radialGradient>
                      <radialGradient id="heat3" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="rgba(16,185,129,0.2)" />
                        <stop offset="100%" stopColor="rgba(16,185,129,0)" />
                      </radialGradient>
                    </defs>
                    <rect width="800" height="600" fill="url(#grid)" />
                    
                    <circle cx="400" cy="300" r="120" fill="url(#heat1)" />
                    <circle cx="200" cy="200" r="100" fill="url(#heat2)" />
                    <circle cx="600" cy="400" r="90" fill="url(#heat3)" />
                    <circle cx="500" cy="150" r="80" fill="url(#heat2)" />
                    <circle cx="300" cy="450" r="70" fill="url(#heat3)" />
                    <circle cx="650" cy="250" r="85" fill="url(#heat2)" />

                    {mapIncidents.map((incident, i) => {
                      const x = 100 + (i * 110) % 700;
                      const y = 80 + (i * 90) % 500;
                      return (
                        <g key={incident.id} onClick={() => setSelectedIncident(incident)} className="cursor-pointer">
                          <circle cx={x} cy={y} r="20" fill={severityColors[incident.severity]} opacity="0.2" className="animate-pulse" />
                          <circle cx={x} cy={y} r="8" fill={severityColors[incident.severity]} stroke="white" strokeWidth="2" />
                          <text x={x} y={y + 4} textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">{typeIcons[incident.type] || "?"}</text>
                        </g>
                      );
                    })}

                    <rect x="50" y="520" width="200" height="60" rx="8" fill="rgba(15,23,42,0.9)" stroke="rgba(51,65,85,0.5)" />
                    <text x="65" y="545" fill="white" fontSize="11" fontWeight="bold">AI Safety Score</text>
                    <text x="65" y="565" fill="#94a3b8" fontSize="10">Downtown: 72/100</text>
                    <text x="65" y="575" fill="#94a3b8" fontSize="10">Uptown: 89/100</text>
                  </svg>
                </div>

                <div className="absolute top-4 right-4 flex gap-2">
                  <Button size="sm" variant="outline" className="bg-slate-900/80 border-slate-700">
                    <Crosshair className="w-4 h-4 mr-1" /> Center
                  </Button>
                  <Button size="sm" variant="outline" className="bg-slate-900/80 border-slate-700">
                    <Layers className="w-4 h-4 mr-1" /> Layers
                  </Button>
                </div>

                <AnimatePresence>
                  {selectedIncident && (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-80">
                      <Card className="bg-slate-900/95 border-slate-700 backdrop-blur-xl">
                        <CardHeader className="pb-3">
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-white text-base">{selectedIncident.title}</CardTitle>
                            <button onClick={() => setSelectedIncident(null)} className="text-slate-500 hover:text-white">
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <p className="text-sm text-slate-400">{selectedIncident.description}</p>
                          <div className="flex flex-wrap gap-2">
                            <Badge variant="outline" style={{ borderColor: severityColors[selectedIncident.severity], color: severityColors[selectedIncident.severity] }}>{selectedIncident.severity}</Badge>
                            <Badge variant="outline" className="text-slate-400">{selectedIncident.status}</Badge>
                            {selectedIncident.verified && <Badge variant="success">Verified</Badge>}
                          </div>
                          <div className="text-xs text-slate-500">
                            Reported: {new Date(selectedIncident.reportedAt).toLocaleDateString()}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {showAddModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="w-full max-w-lg">
              <Card className="bg-slate-900 border-slate-700">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-white">Report New Incident</CardTitle>
                    <button onClick={() => setShowAddModal(false)} className="text-slate-500 hover:text-white"><X className="w-5 h-5" /></button>
                  </div>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleAddIncident} className="space-y-4">
                    <div>
                      <label className="text-sm text-slate-400 mb-1 block">Title</label>
                      <Input value={newIncident.title} onChange={(e) => setNewIncident({ ...newIncident, title: e.target.value })} placeholder="Brief incident title" required className="bg-slate-800/50 border-slate-700" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-slate-400 mb-1 block">Type</label>
                        <Select options={incidentTypes.filter((o) => o.value !== "all")} value={newIncident.type} onChange={(e) => setNewIncident({ ...newIncident, type: e.target.value })} className="bg-slate-800/50 border-slate-700" />
                      </div>
                      <div>
                        <label className="text-sm text-slate-400 mb-1 block">Severity</label>
                        <Select options={severityOptions.filter((o) => o.value !== "all")} value={newIncident.severity} onChange={(e) => setNewIncident({ ...newIncident, severity: e.target.value })} className="bg-slate-800/50 border-slate-700" />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm text-slate-400 mb-1 block">Description</label>
                      <textarea value={newIncident.description} onChange={(e) => setNewIncident({ ...newIncident, description: e.target.value })} placeholder="Describe what happened..." required rows={3} className="w-full rounded-md border border-slate-700 bg-slate-800/50 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-slate-400 mb-1 block">Latitude</label>
                        <Input type="number" step="0.0001" value={newIncident.lat} onChange={(e) => setNewIncident({ ...newIncident, lat: parseFloat(e.target.value) })} className="bg-slate-800/50 border-slate-700" />
                      </div>
                      <div>
                        <label className="text-sm text-slate-400 mb-1 block">Longitude</label>
                        <Input type="number" step="0.0001" value={newIncident.lng} onChange={(e) => setNewIncident({ ...newIncident, lng: parseFloat(e.target.value) })} className="bg-slate-800/50 border-slate-700" />
                      </div>
                    </div>
                    <div className="flex gap-3 pt-2">
                      <Button type="button" variant="outline" onClick={() => setShowAddModal(false)} className="flex-1 border-slate-700">Cancel</Button>
                      <Button type="submit" className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-500">Submit Report</Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
