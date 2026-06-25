"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FolderOpen, Plus, X, Shield, AlertTriangle, Clock,
  CheckCircle, User, FileText, ChevronRight, Download
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";

interface Case {
  id: number;
  caseNumber: string;
  title: string;
  description: string;
  type: string;
  status: string;
  priority: string;
  assignedOfficerId: number | null;
  incidentIds: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

const statusColors: Record<string, string> = {
  open: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  investigating: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  resolved: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  closed: "bg-slate-500/10 text-slate-400 border-slate-500/20",
};

const priorityColors: Record<string, string> = {
  critical: "bg-red-500/10 text-red-400",
  high: "bg-orange-500/10 text-orange-400",
  medium: "bg-amber-500/10 text-amber-400",
  low: "bg-emerald-500/10 text-emerald-400",
};

export default function CasesPage() {
  const [cases, setCases] = useState<Case[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [selectedCase, setSelectedCase] = useState<Case | null>(null);
  const [newCase, setNewCase] = useState({ title: "", description: "", type: "theft", priority: "medium" });

  useEffect(() => {
    fetchCases();
  }, []);

  async function fetchCases() {
    try {
      const res = await fetch("/api/cases");
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) setCases(data);
      else setCases(getDefaultCases());
    } catch {
      setCases(getDefaultCases());
    }
  }

  function getDefaultCases(): Case[] {
    return [
      { id: 1, caseNumber: "CASE-2025-001", title: "Downtown Theft Ring", description: "Organized group targeting vehicles in downtown area. 12 confirmed incidents linked.", type: "theft", status: "investigating", priority: "high", assignedOfficerId: 1, incidentIds: "1,2,5", notes: "Suspect vehicle identified: black sedan, partial plate ABC-***", createdAt: "2025-01-10", updatedAt: "2025-01-15" },
      { id: 2, caseNumber: "CASE-2025-002", title: "Riverside Burglary Series", description: "Series of home invasions in Riverside area. Forced entry pattern consistent across incidents.", type: "burglary", status: "open", priority: "critical", assignedOfficerId: 2, incidentIds: "3", notes: "Forensics collecting DNA evidence from scene 3", createdAt: "2025-01-12", updatedAt: "2025-01-14" },
      { id: 3, caseNumber: "CASE-2025-003", title: "Credit Card Fraud Network", description: "Multi-victim fraud scheme involving cloned cards. Cross-jurisdictional investigation.", type: "fraud", status: "investigating", priority: "high", assignedOfficerId: 1, incidentIds: "6", notes: "FBI notified, joint task force forming", createdAt: "2025-01-14", updatedAt: "2025-01-15" },
      { id: 4, caseNumber: "CASE-2025-004", title: "Vandalism Spree", description: "Graffiti and property damage across 8 locations. Suspects identified via surveillance.", type: "vandalism", status: "resolved", priority: "low", assignedOfficerId: 3, incidentIds: "4", notes: "Two suspects in custody, restitution ordered", createdAt: "2025-01-08", updatedAt: "2025-01-13" },
    ];
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await fetch("/api/cases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newCase),
      });
      if (res.ok) {
        setShowAdd(false);
        setNewCase({ title: "", description: "", type: "theft", priority: "medium" });
        fetchCases();
      }
    } catch (e) { console.error(e); }
  }

  function exportCases() {
    const csv = [
      "Case Number,Title,Type,Status,Priority,Created,Updated",
      ...cases.map((c) => `"${c.caseNumber}","${c.title}","${c.type}","${c.status}","${c.priority}","${c.createdAt}","${c.updatedAt}"`),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "safeguard360-cases.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white mb-1">Case Management</h1>
              <p className="text-slate-400">Track, assign, and manage investigations from open to resolution.</p>
            </div>
            <div className="flex gap-3">
              <Button onClick={exportCases} variant="outline" className="border-slate-700 text-slate-300">
                <Download className="w-4 h-4 mr-2" /> Export CSV
              </Button>
              <Button onClick={() => setShowAdd(true)} className="bg-gradient-to-r from-blue-600 to-cyan-500">
                <Plus className="w-4 h-4 mr-2" /> New Case
              </Button>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Open Cases", value: cases.filter((c) => c.status === "open").length, icon: FolderOpen, color: "text-blue-400" },
            { label: "Investigating", value: cases.filter((c) => c.status === "investigating").length, icon: Clock, color: "text-amber-400" },
            { label: "Resolved", value: cases.filter((c) => c.status === "resolved").length, icon: CheckCircle, color: "text-emerald-400" },
            { label: "Critical", value: cases.filter((c) => c.priority === "critical").length, icon: AlertTriangle, color: "text-red-400" },
          ].map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Card className="bg-slate-900/50 border-slate-800">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <stat.icon className={`w-4 h-4 ${stat.color}`} />
                    <span className="text-xs text-slate-400">{stat.label}</span>
                  </div>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <FolderOpen className="w-5 h-5 text-blue-400" />
                Active Investigations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {cases.map((c, i) => (
                  <motion.div key={c.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.03 * i }} onClick={() => setSelectedCase(c)} className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/30 hover:border-slate-600/50 transition-colors cursor-pointer">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                          <FileText className="w-5 h-5 text-blue-400" />
                        </div>
                        <div>
                          <div className="text-white font-medium">{c.title}</div>
                          <div className="text-xs text-slate-500">{c.caseNumber} &middot; {c.type}</div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Badge variant="outline" className={statusColors[c.status]}>{c.status}</Badge>
                        <Badge variant="outline" className={priorityColors[c.priority]}>{c.priority}</Badge>
                      </div>
                    </div>
                    <p className="text-sm text-slate-400 mb-2">{c.description}</p>
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span className="flex items-center gap-1"><User className="w-3 h-3" /> Officer #{c.assignedOfficerId}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {new Date(c.updatedAt).toLocaleDateString()}</span>
                      {c.incidentIds && <span className="flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> {c.incidentIds.split(",").length} linked incidents</span>}
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {showAdd && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="w-full max-w-lg">
            <Card className="bg-slate-900 border-slate-700">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-white">Create New Case</CardTitle>
                  <button onClick={() => setShowAdd(false)} className="text-slate-500 hover:text-white"><X className="w-5 h-5" /></button>
                </div>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAdd} className="space-y-4">
                  <div>
                    <label className="text-sm text-slate-400 mb-1 block">Case Title</label>
                    <Input value={newCase.title} onChange={(e) => setNewCase({ ...newCase, title: e.target.value })} placeholder="Brief case title" required className="bg-slate-800/50 border-slate-700" />
                  </div>
                  <div>
                    <label className="text-sm text-slate-400 mb-1 block">Description</label>
                    <textarea value={newCase.description} onChange={(e) => setNewCase({ ...newCase, description: e.target.value })} placeholder="Case details..." required rows={3} className="w-full rounded-md border border-slate-700 bg-slate-800/50 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-slate-400 mb-1 block">Type</label>
                      <Select options={[{ value: "theft", label: "Theft" }, { value: "assault", label: "Assault" }, { value: "burglary", label: "Burglary" }, { value: "fraud", label: "Fraud" }, { value: "vandalism", label: "Vandalism" }]} value={newCase.type} onChange={(e) => setNewCase({ ...newCase, type: e.target.value })} className="bg-slate-800/50 border-slate-700" />
                    </div>
                    <div>
                      <label className="text-sm text-slate-400 mb-1 block">Priority</label>
                      <Select options={[{ value: "low", label: "Low" }, { value: "medium", label: "Medium" }, { value: "high", label: "High" }, { value: "critical", label: "Critical" }]} value={newCase.priority} onChange={(e) => setNewCase({ ...newCase, priority: e.target.value })} className="bg-slate-800/50 border-slate-700" />
                    </div>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <Button type="button" variant="outline" onClick={() => setShowAdd(false)} className="flex-1 border-slate-700">Cancel</Button>
                    <Button type="submit" className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-500">Create Case</Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      )}

      {selectedCase && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <Card className="bg-slate-900 border-slate-700">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-white">{selectedCase.title}</CardTitle>
                    <CardDescription className="mt-1">{selectedCase.caseNumber}</CardDescription>
                  </div>
                  <button onClick={() => setSelectedCase(null)} className="text-slate-500 hover:text-white"><X className="w-5 h-5" /></button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className={statusColors[selectedCase.status]}>{selectedCase.status}</Badge>
                  <Badge variant="outline" className={priorityColors[selectedCase.priority]}>{selectedCase.priority}</Badge>
                  <Badge variant="outline" className="text-slate-400">{selectedCase.type}</Badge>
                </div>
                <div className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/30">
                  <h4 className="text-white font-medium text-sm mb-2">Description</h4>
                  <p className="text-slate-400 text-sm">{selectedCase.description}</p>
                </div>
                {selectedCase.notes && (
                  <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20">
                    <h4 className="text-amber-400 font-medium text-sm mb-2 flex items-center gap-2"><FileText className="w-4 h-4" /> Case Notes</h4>
                    <p className="text-slate-400 text-sm">{selectedCase.notes}</p>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="p-3 rounded-lg bg-slate-800/30">
                    <span className="text-slate-500 block text-xs mb-1">Assigned Officer</span>
                    <span className="text-white">Officer #{selectedCase.assignedOfficerId}</span>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-800/30">
                    <span className="text-slate-500 block text-xs mb-1">Linked Incidents</span>
                    <span className="text-white">{selectedCase.incidentIds ? selectedCase.incidentIds.split(",").length : 0}</span>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-800/30">
                    <span className="text-slate-500 block text-xs mb-1">Created</span>
                    <span className="text-white">{new Date(selectedCase.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-800/30">
                    <span className="text-slate-500 block text-xs mb-1">Last Updated</span>
                    <span className="text-white">{new Date(selectedCase.updatedAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
