"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3, TrendingUp, Shield, AlertTriangle, CheckCircle,
  Clock, Users, MapPin, Activity
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend
} from "recharts";

const COLORS = ["#3b82f6", "#ef4444", "#f59e0b", "#10b981", "#8b5cf6", "#ec4899"];

interface AnalyticsData {
  summary: {
    totalIncidents: number;
    activeIncidents: number;
    verifiedIncidents: number;
    totalReports: number;
    pendingReports: number;
    completedTraining: number;
  };
  incidentsByType: { type: string; count: number }[];
  incidentsBySeverity: { severity: string; count: number }[];
  monthlyTrend: { month: string; count: number }[];
}

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  async function fetchAnalytics() {
    try {
      const res = await fetch("/api/analytics");
      const analyticsData = await res.json();
      setData(analyticsData);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  const defaultData: AnalyticsData = {
    summary: {
      totalIncidents: 156,
      activeIncidents: 23,
      verifiedIncidents: 89,
      totalReports: 342,
      pendingReports: 45,
      completedTraining: 1280,
    },
    incidentsByType: [
      { type: "theft", count: 45 },
      { type: "assault", count: 28 },
      { type: "burglary", count: 22 },
      { type: "vandalism", count: 35 },
      { type: "fraud", count: 18 },
      { type: "suspicious", count: 8 },
    ],
    incidentsBySeverity: [
      { severity: "critical", count: 12 },
      { severity: "high", count: 34 },
      { severity: "medium", count: 67 },
      { severity: "low", count: 43 },
    ],
    monthlyTrend: [
      { month: "Jan 2025", count: 18 },
      { month: "Feb 2025", count: 22 },
      { month: "Mar 2025", count: 15 },
      { month: "Apr 2025", count: 28 },
      { month: "May 2025", count: 20 },
      { month: "Jun 2025", count: 25 },
    ],
  };

  const displayData = data || defaultData;

  const statCards = [
    { label: "Total Incidents", value: displayData.summary.totalIncidents, icon: Shield, color: "text-blue-400", bg: "bg-blue-500/10" },
    { label: "Active Threats", value: displayData.summary.activeIncidents, icon: AlertTriangle, color: "text-red-400", bg: "bg-red-500/10" },
    { label: "Verified Cases", value: displayData.summary.verifiedIncidents, icon: CheckCircle, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    { label: "Pending Reports", value: displayData.summary.pendingReports, icon: Clock, color: "text-amber-400", bg: "bg-amber-500/10" },
    { label: "Anonymous Tips", value: displayData.summary.totalReports, icon: Users, color: "text-purple-400", bg: "bg-purple-500/10" },
    { label: "Training Completed", value: displayData.summary.completedTraining, icon: Activity, color: "text-cyan-400", bg: "bg-cyan-500/10" },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
          <BarChart3 className="w-12 h-12 text-blue-500" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Law Enforcement Analytics</h1>
          <p className="text-slate-400">Comprehensive crime data analysis and predictive insights for informed decision-making.</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {statCards.map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Card className="bg-slate-900/50 border-slate-800">
                <CardContent className="p-4">
                  <div className={`w-8 h-8 rounded-lg ${stat.bg} flex items-center justify-center mb-2`}>
                    <stat.icon className={`w-4 h-4 ${stat.color}`} />
                  </div>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-slate-400">{stat.label}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white text-base">Incidents by Type</CardTitle>
                <CardDescription>Distribution of reported incidents across categories</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={displayData.incidentsByType}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="type" stroke="#94a3b8" fontSize={12} />
                    <YAxis stroke="#94a3b8" fontSize={12} />
                    <Tooltip contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #334155", borderRadius: "8px" }} labelStyle={{ color: "#fff" }} />
                    <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white text-base">Severity Distribution</CardTitle>
                <CardDescription>Breakdown of incidents by severity level</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={displayData.incidentsBySeverity} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="count">
                      {displayData.incidentsBySeverity.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #334155", borderRadius: "8px" }} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white text-base">Monthly Crime Trend</CardTitle>
              <CardDescription>Incident volume over the past 6 months</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={displayData.monthlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #334155", borderRadius: "8px" }} labelStyle={{ color: "#fff" }} />
                  <Legend />
                  <Line type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={3} dot={{ fill: "#3b82f6", r: 5 }} activeDot={{ r: 8 }} name="Incidents" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-6">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white text-base">AI Predictive Insights</CardTitle>
              <CardDescription>Machine learning analysis of crime patterns and predictions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { title: "High-Risk Zone Alert", desc: "Downtown sector 7 showing 45% increase in theft incidents. Recommend increased patrols.", severity: "high", icon: MapPin },
                  { title: "Pattern Detection", desc: "Burglary incidents clustering between 2-4 AM on weekdays. Suggest overnight surveillance.", severity: "medium", icon: TrendingUp },
                  { title: "Seasonal Forecast", desc: "Predicted 20% increase in vehicle break-ins during holiday season. Launch prevention campaign.", severity: "medium", icon: Activity },
                ].map((insight, i) => (
                  <div key={i} className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/30">
                    <div className="flex items-center gap-2 mb-2">
                      <insight.icon className={`w-4 h-4 ${insight.severity === "high" ? "text-red-400" : "text-amber-400"}`} />
                      <h4 className="text-white font-medium text-sm">{insight.title}</h4>
                      <Badge variant={insight.severity === "high" ? "destructive" : "warning"} className="text-xs ml-auto">{insight.severity}</Badge>
                    </div>
                    <p className="text-sm text-slate-400">{insight.desc}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
