"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Newspaper, Bell, Shield, AlertTriangle, CloudRain,
  UserSearch, Heart, MessageCircle, Share2, Pin,
  Clock, MapPin, Filter, TrendingUp
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface FeedItem {
  id: number;
  title: string;
  content: string;
  type: string;
  severity: string;
  author: string | null;
  area: string | null;
  pinned: boolean;
  createdAt: string;
}

const typeIcons: Record<string, React.ElementType> = {
  alert: AlertTriangle,
  tip: Shield,
  weather: CloudRain,
  missing: UserSearch,
  announcement: Bell,
  community: Heart,
};

const typeColors: Record<string, string> = {
  alert: "bg-red-500/10 text-red-400",
  tip: "bg-emerald-500/10 text-emerald-400",
  weather: "bg-blue-500/10 text-blue-400",
  missing: "bg-amber-500/10 text-amber-400",
  announcement: "bg-purple-500/10 text-purple-400",
  community: "bg-pink-500/10 text-pink-400",
};

const defaultFeed: FeedItem[] = [
  { id: 1, title: "Theft Alert - Downtown Core", content: "Multiple vehicle break-ins reported in the downtown area between 2-4 AM. Suspect vehicle: black sedan. Avoid leaving valuables visible.", type: "alert", severity: "high", author: "Metro PD", area: "Downtown", pinned: true, createdAt: "2025-01-15T08:00:00Z" },
  { id: 2, title: "Missing Person: Sarah Chen", content: "Last seen near Riverside Park wearing a blue jacket and jeans. Contact Metro PD immediately with any information.", type: "missing", severity: "critical", author: "Metro PD", area: "Riverside", pinned: true, createdAt: "2025-01-15T06:30:00Z" },
  { id: 3, title: "Winter Storm Warning", content: "Heavy snowfall expected tonight. Roads may be hazardous. Drive with caution and keep emergency supplies in your vehicle.", type: "weather", severity: "medium", author: "Emergency Services", area: "Citywide", pinned: false, createdAt: "2025-01-15T10:00:00Z" },
  { id: 4, title: "Community Safety Tip: Package Theft", content: "Package thefts are up 23% this month. Use delivery lockers, require signatures, or install a video doorbell.", type: "tip", severity: "low", author: "SafeGuard360 Team", area: "Citywide", pinned: false, createdAt: "2025-01-14T14:00:00Z" },
  { id: 5, title: "Neighborhood Watch Meeting", content: "Join us this Thursday at 7 PM at the Community Center. We'll discuss recent incidents and safety strategies.", type: "community", severity: "info", author: "Downtown Safety Alliance", area: "Downtown", pinned: false, createdAt: "2025-01-14T09:00:00Z" },
  { id: 6, title: "Police Announcement: DUI Checkpoint", content: "Sobriety checkpoint scheduled for Friday night on Main St. Drive safe, drive sober.", type: "announcement", severity: "info", author: "Metro PD", area: "Main St", pinned: false, createdAt: "2025-01-13T16:00:00Z" },
  { id: 7, title: "Suspicious Activity - Uptown", content: "Individual observed attempting to open car doors on Oak Avenue. Described as male, 5ft 10in, wearing gray hoodie.", type: "alert", severity: "medium", author: "Citizen Report", area: "Uptown", pinned: false, createdAt: "2025-01-13T20:00:00Z" },
  { id: 8, title: "Safety Reminder: Lock Your Doors", content: "40% of burglaries occur through unlocked doors. Always lock up, even when you're home.", type: "tip", severity: "low", author: "SafeGuard360 Team", area: "Citywide", pinned: false, createdAt: "2025-01-12T11:00:00Z" },
];

export default function FeedPage() {
  const [feed, setFeed] = useState<FeedItem[]>(defaultFeed);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    async function fetchFeed() {
      try {
        const res = await fetch("/api/feed");
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) setFeed(data);
      } catch {}
    }
    fetchFeed();
  }, []);

  const filtered = filter === "all" ? feed : feed.filter((f) => f.type === filter);
  const pinned = filtered.filter((f) => f.pinned);
  const regular = filtered.filter((f) => !f.pinned);

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-400 flex items-center justify-center">
              <Newspaper className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Safety Feed</h1>
              <p className="text-slate-400">Real-time alerts, tips, and community updates</p>
            </div>
          </div>
        </motion.div>

        {/* Filter tabs */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex gap-2 mb-6 overflow-x-auto scrollbar-hide pb-2">
          {[
            { value: "all", label: "All", icon: Newspaper },
            { value: "alert", label: "Alerts", icon: AlertTriangle },
            { value: "tip", label: "Tips", icon: Shield },
            { value: "missing", label: "Missing", icon: UserSearch },
            { value: "community", label: "Community", icon: Heart },
            { value: "announcement", label: "Police", icon: Bell },
          ].map((tab) => (
            <button key={tab.value} onClick={() => setFilter(tab.value)} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${filter === tab.value ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" : "bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:text-white"}`}>
              <tab.icon className="w-4 h-4" /> {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Pinned items */}
        {pinned.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Pin className="w-4 h-4 text-amber-400" />
              <span className="text-sm font-medium text-amber-400">Pinned</span>
            </div>
            <div className="space-y-3">
              {pinned.map((item, i) => (
                <FeedCard key={item.id} item={item} index={i} />
              ))}
            </div>
          </div>
        )}

        {/* Regular feed */}
        <div className="space-y-3">
          {regular.map((item, i) => (
            <FeedCard key={item.id} item={item} index={i + pinned.length} />
          ))}
        </div>
      </div>
    </div>
  );
}

function FeedCard({ item, index }: { item: FeedItem; index: number }) {
  const Icon = typeIcons[item.type] || Bell;
  const colorClass = typeColors[item.type] || "bg-slate-500/10 text-slate-400";

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
      <Card className={`bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-colors ${item.pinned ? "border-amber-500/20" : ""}`}>
        <CardContent className="p-5">
          <div className="flex items-start gap-4">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${colorClass}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <h3 className="text-white font-medium">{item.title}</h3>
                {item.pinned && <Pin className="w-3 h-3 text-amber-400" />}
                <Badge variant="outline" className={`text-xs ${item.severity === "critical" ? "bg-red-500/10 text-red-400" : item.severity === "high" ? "bg-orange-500/10 text-orange-400" : "bg-slate-500/10 text-slate-400"}`}>{item.severity}</Badge>
              </div>
              <p className="text-slate-400 text-sm mb-3">{item.content}</p>
              <div className="flex items-center gap-4 text-xs text-slate-500">
                {item.author && <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> {item.author}</span>}
                {item.area && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {item.area}</span>}
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {new Date(item.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
