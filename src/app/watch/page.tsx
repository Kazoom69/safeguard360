"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users, Shield, MessageCircle, Send, MapPin, Star,
  ChevronRight, UserPlus, Crown, Bell, Heart, CheckCircle,
  BadgeCheck
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/auth-context";

interface WatchGroup {
  id: number;
  name: string;
  area: string;
  lat: number;
  lng: number;
  memberCount: number;
  safetyScore: number;
  leaderId: number | null;
}

interface WatchMessage {
  id: number;
  watchGroupId: number;
  userId: number;
  userName: string;
  message: string;
  createdAt: string;
}

export default function WatchPage() {
  const { user } = useAuth();
  const [groups, setGroups] = useState<WatchGroup[]>([]);
  const [selectedGroup, setSelectedGroup] = useState<WatchGroup | null>(null);
  const [messages, setMessages] = useState<WatchMessage[]>([]);
  const [newMessage, setNewMessage] = useState("");

  useEffect(() => {
    fetchGroups();
  }, []);

  useEffect(() => {
    if (selectedGroup) fetchMessages(selectedGroup.id);
  }, [selectedGroup]);

  async function fetchGroups() {
    try {
      const res = await fetch("/api/watches");
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        setGroups(data);
        setSelectedGroup(data[0]);
      }
    } catch {}
  }

  async function fetchMessages(groupId: number) {
    try {
      const res = await fetch(`/api/watch-messages?groupId=${groupId}`);
      const data = await res.json();
      if (Array.isArray(data)) setMessages(data);
    } catch {}
  }

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!newMessage.trim() || !selectedGroup || !user) return;
    try {
      const res = await fetch("/api/watch-messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          watchGroupId: selectedGroup.id,
          userId: user.id,
          userName: user.name,
          message: newMessage,
        }),
      });
      if (res.ok) {
        setNewMessage("");
        fetchMessages(selectedGroup.id);
      }
    } catch {}
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-400 flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Neighborhood Watch</h1>
              <p className="text-slate-400">Connect with your community. Share updates. Stay safe together.</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Groups List */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <Card className="bg-slate-900/50 border-slate-800 mb-4">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-base flex items-center gap-2"><Shield className="w-4 h-4 text-amber-400" /> Your Watch Groups</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {groups.map((group) => (
                  <div key={group.id} onClick={() => setSelectedGroup(group)} className={`p-3 rounded-lg cursor-pointer transition-colors ${selectedGroup?.id === group.id ? "bg-amber-500/10 border border-amber-500/20" : "bg-slate-800/30 border border-slate-700/30 hover:bg-slate-800/50"}`}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-white font-medium text-sm">{group.name}</span>
                      {group.leaderId === user?.id && <Crown className="w-3 h-3 text-amber-400" />}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {group.area}</span>
                      <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {group.memberCount}</span>
                      <span className="flex items-center gap-1"><Star className="w-3 h-3" /> {group.safetyScore}</span>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full border-slate-700 text-slate-400 hover:text-white mt-2">
                  <UserPlus className="w-4 h-4 mr-2" /> Join New Group
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-base">Group Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {selectedGroup && [
                  { label: "Members", value: selectedGroup.memberCount, icon: Users },
                  { label: "Safety Score", value: selectedGroup.safetyScore, icon: Shield },
                  { label: "Active Alerts", value: 2, icon: Bell },
                ].map((stat) => (
                  <div key={stat.label} className="flex items-center justify-between p-3 rounded-lg bg-slate-800/30">
                    <div className="flex items-center gap-2"><stat.icon className="w-4 h-4 text-amber-400" /><span className="text-sm text-slate-300">{stat.label}</span></div>
                    <span className="text-white font-semibold">{stat.value}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Chat */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2">
            <Card className="bg-slate-900/50 border-slate-800 h-[600px] flex flex-col">
              <CardHeader className="pb-3 border-b border-slate-800">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-white flex items-center gap-2">
                      <MessageCircle className="w-5 h-5 text-amber-400" />
                      {selectedGroup?.name || "Select a Group"}
                    </CardTitle>
                    <CardDescription>{selectedGroup?.area} &middot; {selectedGroup?.memberCount} members</CardDescription>
                  </div>
                  <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400">Online</Badge>
                </div>
              </CardHeader>
              <CardContent className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-hide">
                {messages.length === 0 ? (
                  <div className="text-center py-12 text-slate-500">
                    <MessageCircle className="w-12 h-12 mx-auto mb-3 text-slate-700" />
                    <p>No messages yet. Start the conversation!</p>
                  </div>
                ) : (
                  messages.map((msg) => {
                    const isMe = msg.userId === user?.id;
                    const isOfficer = msg.userName.toLowerCase().includes("officer") || msg.userName.toLowerCase().includes("chief");
                    return (
                      <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                        <div className={`max-w-[80%] p-3 rounded-xl ${isMe ? "bg-blue-500/20 border border-blue-500/20" : "bg-slate-800/50 border border-slate-700/30"}`}>
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-xs font-medium ${isOfficer ? "text-blue-400" : "text-slate-400"}`}>{msg.userName}</span>
                            {isOfficer && <BadgeCheck className="w-3 h-3 text-blue-400" />}
                          </div>
                          <p className="text-sm text-slate-200">{msg.message}</p>
                          <span className="text-[10px] text-slate-600 mt-1 block">{new Date(msg.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </CardContent>
              <div className="p-4 border-t border-slate-800">
                <form onSubmit={sendMessage} className="flex gap-2">
                  <Input value={newMessage} onChange={(e) => setNewMessage(e.target.value)} placeholder="Type a message..." className="bg-slate-800/50 border-slate-700 flex-1" />
                  <Button type="submit" className="bg-gradient-to-r from-amber-500 to-orange-400"><Send className="w-4 h-4" /></Button>
                </form>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
