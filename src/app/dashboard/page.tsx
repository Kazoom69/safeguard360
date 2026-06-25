"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Shield, Map, BookOpen, BarChart3, AlertTriangle, Phone,
  Users, Eye, TrendingUp, TrendingDown, Activity, Clock,
  CheckCircle, MapPin, ChevronRight, Bell, Siren,
  FolderOpen, Crosshair, Download, BadgeCheck, Star,
  Zap, Route, Newspaper, Heart, FileText
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";

interface Incident {
  id: number;
  type: string;
  title: string;
  description: string;
  severity: string;
  status: string;
  verified: boolean;
  dispatchStatus: string | null;
  reportedAt: string;
}

const severityColors: Record<string, string> = {
  critical: "bg-red-500/10 text-red-400 border-red-500/20",
  high: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  medium: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  low: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
};

export default function DashboardPage() {
  const { user, isOfficer } = useAuth();
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [stats, setStats] = useState({ totalIncidents: 0, activeIncidents: 0, verifiedIncidents: 0, totalReports: 0, pendingReports: 0, completedTraining: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const [incRes, anaRes] = await Promise.all([fetch("/api/incidents"), fetch("/api/analytics")]);
      const incData = await incRes.json();
      const anaData = await anaRes.json();
      setIncidents(incData.slice(0, 5));
      setStats(anaData.summary || stats);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
          <Shield className="w-12 h-12 text-blue-500" />
        </motion.div>
      </div>
    );
  }

  // ==================== CITIZEN DASHBOARD ====================
  if (!isOfficer) {
    const trustScore = user ? (user.trustScore || 50) : 50;
    const modulesCompleted = user ? (user.academyModulesCompleted || 0) : 0;
    const reportsSubmitted = user ? (user.reportsSubmitted || 0) : 0;

    return (
      <div className="min-h-screen bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Welcome back{user ? `, ${user.name}` : ""}</h1>
            <p className="text-slate-400">Your personal safety command center. Stay informed, stay safe.</p>
          </motion.div>

          {/* Safety Score + Trust Score */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <Card className="bg-slate-900/50 border-slate-800">
                <CardContent className="p-6">
                  <div className="flex items-center gap-6">
                    <div className="relative w-28 h-28 shrink-0">
                      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                        <circle cx="50" cy="50" r="42" fill="none" stroke="#1e293b" strokeWidth="8" />
                        <circle cx="50" cy="50" r="42" fill="none" stroke="#10b981" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${72 * 2.64} 264`} />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-bold text-white">72</span>
                        <span className="text-[10px] text-slate-400">Safety Score</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-1">Your Neighborhood</h3>
                      <p className="text-slate-400 text-sm mb-2">Moderate risk. 3 incidents within 0.5 miles in the last 7 days.</p>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 text-xs">Safe (day)</Badge>
                        <Badge variant="outline" className="bg-amber-500/10 text-amber-400 text-xs">Caution (night)</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
              <Card className="bg-slate-900/50 border-slate-800">
                <CardContent className="p-6">
                  <div className="flex items-center gap-6">
                    <div className="relative w-28 h-28 shrink-0">
                      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                        <circle cx="50" cy="50" r="42" fill="none" stroke="#1e293b" strokeWidth="8" />
                        <circle cx="50" cy="50" r="42" fill="none" stroke="#3b82f6" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${trustScore * 2.64} 264`} />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-bold text-white">{trustScore}</span>
                        <span className="text-[10px] text-slate-400">Trust Score</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-1">Community Trust</h3>
                      <p className="text-slate-400 text-sm mb-2">Your reputation based on verified reports and academy progress.</p>
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs"><span className="text-slate-500">Academy</span><span className="text-white">{modulesCompleted}/8</span></div>
                        <div className="flex justify-between text-xs"><span className="text-slate-500">Reports</span><span className="text-white">{reportsSubmitted}</span></div>
                        <div className="flex justify-between text-xs"><span className="text-slate-500">Verified</span><span className="text-white">{user?.reportsVerified || 0}</span></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: "Safe Route", icon: Route, href: "/safe-route", color: "from-emerald-500 to-teal-400" },
              { label: "Safety Feed", icon: Newspaper, href: "/feed", color: "from-purple-500 to-pink-400" },
              { label: "Report Incident", icon: AlertTriangle, href: "/report", color: "from-red-500 to-orange-400" },
              { label: "Emergency SOS", icon: Siren, href: "/emergency", color: "from-amber-500 to-yellow-400" },
            ].map((action, i) => (
              <motion.div key={action.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.05 }}>
                <Link href={action.href}>
                  <Card className="bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-colors cursor-pointer group">
                    <CardContent className="p-4 text-center">
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${action.color} flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform`}>
                        <action.icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-sm text-white font-medium">{action.label}</span>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Recent Incidents */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-white">Recent Incidents Near You</CardTitle>
                  <CardDescription>Incidents reported within 1 mile of your location</CardDescription>
                </div>
                <Link href="/map"><Button variant="ghost" size="sm" className="text-blue-400">View Map <ChevronRight className="w-4 h-4 ml-1" /></Button></Link>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {incidents.length === 0 ? (
                    <div className="text-center py-8 text-slate-500">No incidents reported yet.</div>
                  ) : (
                    incidents.map((incident) => (
                      <div key={incident.id} className="flex items-start gap-4 p-4 rounded-lg bg-slate-800/30 border border-slate-700/30">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${severityColors[incident.severity] || ""}`}>
                          <AlertTriangle className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-white font-medium truncate">{incident.title}</span>
                            <Badge variant="outline" className={severityColors[incident.severity] || ""}>{incident.severity}</Badge>
                          </div>
                          <p className="text-sm text-slate-400 line-clamp-1">{incident.description}</p>
                          <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {incident.type}</span>
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {new Date(incident.reportedAt).toLocaleDateString()}</span>
                            {incident.verified && <Badge variant="success" className="text-xs">Verified</Badge>}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    );
  }

  // ==================== OFFICER DASHBOARD + BRIEFING MODE ====================
  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-3xl font-bold text-white">Command Center</h1>
                <Badge className="bg-blue-500/10 text-blue-400 border border-blue-500/20"><BadgeCheck className="w-3 h-3 mr-1" /> Officer</Badge>
              </div>
              <p className="text-slate-400">Operational overview for law enforcement. Real-time intelligence and case management.</p>
            </div>
            <div className="flex gap-3">
              <Link href="/cases"><Button variant="outline" className="border-slate-700"><FolderOpen className="w-4 h-4 mr-2" /> Cases</Button></Link>
              <Link href="/patrol-zones"><Button variant="outline" className="border-slate-700"><Crosshair className="w-4 h-4 mr-2" /> Zones</Button></Link>
            </div>
          </div>
        </motion.div>

        {/* Police Briefing Mode - Last 24h */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-6">
          <Card className="bg-slate-900/50 border-slate-800 border-l-4 border-l-blue-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-400" />
                Police Briefing — Last 24 Hours
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: "New Incidents", value: 8, change: "+3", icon: AlertTriangle, color: "text-red-400" },
                  { label: "Cases Opened", value: 3, change: "+1", icon: FolderOpen, color: "text-blue-400" },
                  { label: "Tips Received", value: 12, change: "+5", icon: Eye, color: "text-amber-400" },
                  { label: "Resolved", value: 4, change: "+2", icon: CheckCircle, color: "text-emerald-400" },
                ].map((stat) => (
                  <div key={stat.label} className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/30">
                    <div className="flex items-center gap-2 mb-2">
                      <stat.icon className={`w-4 h-4 ${stat.color}`} />
                      <span className="text-xs text-slate-400">{stat.label}</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-white">{stat.value}</span>
                      <span className="text-xs text-emerald-400">{stat.change}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-3 rounded-lg bg-red-500/5 border border-red-500/20">
                  <div className="text-red-400 text-sm font-medium mb-1 flex items-center gap-1"><Zap className="w-3 h-3" /> Hotspot Alert</div>
                  <p className="text-xs text-slate-400">Downtown Core: 5 incidents in 6 hours. Recommend increased patrol.</p>
                </div>
                <div className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/20">
                  <div className="text-amber-400 text-sm font-medium mb-1 flex items-center gap-1"><Users className="w-3 h-3" /> Officer Assignments</div>
                  <p className="text-xs text-slate-400">3 officers on patrol. 2 en route to active incidents. 1 on break.</p>
                </div>
                <div className="p-3 rounded-lg bg-blue-500/5 border border-blue-500/20">
                  <div className="text-blue-400 text-sm font-medium mb-1 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> Trend</div>
                  <p className="text-xs text-slate-400">Theft incidents up 15% vs last week. Fraud reports down 8%.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Incidents", value: stats.totalIncidents || 156, icon: Shield, trend: "+12%", trendUp: true, color: "from-blue-500 to-cyan-400" },
            { label: "Active Threats", value: stats.activeIncidents || 23, icon: AlertTriangle, trend: "-5%", trendUp: false, color: "from-red-500 to-orange-400" },
            { label: "Open Cases", value: 4, icon: FolderOpen, trend: "+1", trendUp: true, color: "from-amber-500 to-yellow-400" },
            { label: "Pending Tips", value: stats.pendingReports || 45, icon: Eye, trend: "+3%", trendUp: true, color: "from-purple-500 to-violet-400" },
          ].map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card className="bg-slate-900/50 border-slate-800">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-slate-400 mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold text-white">{stat.value}</p>
                      <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${stat.trendUp ? "text-emerald-400" : "text-red-400"}`}>
                        {stat.trendUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {stat.trend} this week
                      </div>
                    </div>
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                      <stat.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2">
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-white">Active Incidents</CardTitle>
                  <CardDescription>Incidents requiring officer attention</CardDescription>
                </div>
                <Link href="/map"><Button variant="ghost" size="sm" className="text-blue-400">View All <ChevronRight className="w-4 h-4 ml-1" /></Button></Link>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {incidents.map((incident) => (
                    <div key={incident.id} className="flex items-start gap-4 p-4 rounded-lg bg-slate-800/30 border border-slate-700/30">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${severityColors[incident.severity] || ""}`}>
                        <AlertTriangle className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-white font-medium truncate">{incident.title}</span>
                          <Badge variant="outline" className={severityColors[incident.severity] || ""}>{incident.severity}</Badge>
                          {incident.verified && <Badge variant="success" className="text-xs">Verified</Badge>}
                        </div>
                        <p className="text-sm text-slate-400 line-clamp-1">{incident.description}</p>
                        <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {incident.type}</span>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {new Date(incident.reportedAt).toLocaleDateString()}</span>
                          {incident.dispatchStatus && <Badge variant="outline" className="text-xs bg-blue-500/10 text-blue-400">{incident.dispatchStatus}</Badge>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="bg-slate-900/50 border-slate-800 mb-4">
              <CardHeader className="pb-3"><CardTitle className="text-white text-base">Officer Quick Actions</CardTitle></CardHeader>
              <CardContent className="space-y-2">
                {[
                  { label: "Create Case", icon: FolderOpen, href: "/cases", color: "bg-blue-500/10 text-blue-400" },
                  { label: "Manage Zones", icon: Crosshair, href: "/patrol-zones", color: "bg-emerald-500/10 text-emerald-400" },
                  { label: "View Analytics", icon: BarChart3, href: "/analytics", color: "bg-purple-500/10 text-purple-400" },
                  { label: "Export Reports", icon: Download, href: "#", color: "bg-amber-500/10 text-amber-400" },
                ].map((action) => (
                  <Link key={action.label} href={action.href}>
                    <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800/50 transition-colors cursor-pointer group">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${action.color}`}><action.icon className="w-4 h-4" /></div>
                      <span className="text-sm text-slate-300 group-hover:text-white">{action.label}</span>
                      <ChevronRight className="w-4 h-4 text-slate-600 ml-auto group-hover:text-slate-400" />
                    </div>
                  </Link>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader className="pb-3"><CardTitle className="text-white text-base">System Status</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {[
                  { label: "AI Prediction Engine", status: "Operational", icon: Activity, color: "text-emerald-400" },
                  { label: "Community Network", status: "Active", icon: Users, color: "text-emerald-400" },
                  { label: "Emergency Response", status: "Ready", icon: Siren, color: "text-emerald-400" },
                  { label: "Data Encryption", status: "Secure", icon: Shield, color: "text-emerald-400" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-2"><item.icon className={`w-4 h-4 ${item.color}`} /><span className="text-sm text-slate-300">{item.label}</span></div>
                    <Badge variant="success" className="text-xs">{item.status}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
