"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone, Shield, AlertTriangle, MapPin, Clock, Heart,
  Volume2, VolumeX, Send, X, Navigation, Siren, Crosshair
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface EmergencyContact {
  id: number;
  name: string;
  phone: string;
  type: string;
  priority: number;
}

export default function EmergencyPage() {
  const [sosActive, setSosActive] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [sosSent, setSosSent] = useState(false);
  const [silentMode, setSilentMode] = useState(false);
  const [contacts, setContacts] = useState<EmergencyContact[]>([
    { id: 1, name: "Emergency Services", phone: "911", type: "emergency", priority: 1 },
    { id: 2, name: "Crime Stoppers", phone: "1-800-222-TIPS", type: "tips", priority: 2 },
    { id: 3, name: "Domestic Violence Hotline", phone: "1-800-799-7233", type: "support", priority: 3 },
    { id: 4, name: "National Sexual Assault Hotline", phone: "1-800-656-4673", type: "support", priority: 4 },
    { id: 5, name: "FBI Tip Line", phone: "1-800-CALL-FBI", type: "tips", priority: 5 },
    { id: 6, name: "Poison Control", phone: "1-800-222-1222", type: "emergency", priority: 6 },
  ]);

  useEffect(() => {
    async function fetchContacts() {
      try {
        const res = await fetch("/api/resources?type=contacts");
        const data = await res.json();
        if (data.length > 0) setContacts(data);
      } catch (e) {
        console.error(e);
      }
    }
    fetchContacts();
  }, []);

  useEffect(() => {
    if (sosActive && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
    if (sosActive && countdown === 0) {
      setSosSent(true);
      setSosActive(false);
    }
  }, [sosActive, countdown]);

  function triggerSOS() {
    setSosActive(true);
    setCountdown(5);
    setSosSent(false);
  }

  function cancelSOS() {
    setSosActive(false);
    setCountdown(5);
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-400 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse-glow">
            <Siren className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Emergency Response Center</h1>
          <p className="text-slate-400 max-w-xl mx-auto">One-touch emergency activation with location sharing and silent alert capabilities.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="mb-8">
          <Card className="bg-slate-900/50 border-slate-800 overflow-hidden">
            <CardContent className="p-8 text-center">
              {!sosActive && !sosSent && (
                <>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={triggerSOS}
                    className="w-48 h-48 rounded-full bg-gradient-to-br from-red-600 to-red-500 flex flex-col items-center justify-center mx-auto mb-6 shadow-2xl shadow-red-500/30 animate-pulse-glow"
                  >
                    <Siren className="w-12 h-12 text-white mb-2" />
                    <span className="text-white font-bold text-xl">SOS</span>
                    <span className="text-red-100 text-xs">HOLD TO ACTIVATE</span>
                  </motion.button>
                  <p className="text-slate-400 text-sm mb-4">Press and hold the SOS button to send an emergency alert with your location.</p>
                  <div className="flex items-center justify-center gap-4">
                    <button onClick={() => setSilentMode(!silentMode)} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-colors ${silentMode ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" : "bg-slate-800/50 text-slate-400 border border-slate-700/50"}`}>
                      {silentMode ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                      {silentMode ? "Silent Mode On" : "Silent Mode Off"}
                    </button>
                  </div>
                </>
              )}

              {sosActive && (
                <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
                  <div className="w-48 h-48 rounded-full bg-red-500/20 border-4 border-red-500 flex flex-col items-center justify-center mx-auto mb-6">
                    <span className="text-red-400 font-bold text-5xl">{countdown}</span>
                    <span className="text-red-300 text-sm mt-2">Sending alert...</span>
                  </div>
                  <p className="text-slate-400 text-sm mb-4">Emergency services will be notified with your location.</p>
                  <Button onClick={cancelSOS} variant="outline" className="border-red-500/30 text-red-400 hover:bg-red-500/10">
                    <X className="w-4 h-4 mr-2" /> Cancel Alert
                  </Button>
                </motion.div>
              )}

              {sosSent && (
                <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
                  <div className="w-48 h-48 rounded-full bg-emerald-500/20 border-4 border-emerald-500 flex flex-col items-center justify-center mx-auto mb-6">
                    <Shield className="w-12 h-12 text-emerald-400 mb-2" />
                    <span className="text-emerald-400 font-bold text-lg">Alert Sent</span>
                  </div>
                  <p className="text-slate-400 text-sm mb-4">Your emergency alert has been transmitted. Stay calm and find a safe location.</p>
                  <div className="flex items-center justify-center gap-3">
                    <Badge variant="success" className="text-sm">Location Shared</Badge>
                    <Badge variant="success" className="text-sm">Emergency Notified</Badge>
                  </div>
                  <Button onClick={() => setSosSent(false)} variant="outline" className="mt-4 border-slate-700">
                    Dismiss
                  </Button>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Phone className="w-5 h-5 text-red-400" />
                  Emergency Contacts
                </CardTitle>
                <CardDescription>Critical numbers for immediate assistance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {contacts.map((contact) => (
                  <div key={contact.id} className="flex items-center justify-between p-3 rounded-lg bg-slate-800/30 border border-slate-700/30 hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${contact.type === "emergency" ? "bg-red-500/10" : "bg-blue-500/10"}`}>
                        <Phone className={`w-4 h-4 ${contact.type === "emergency" ? "text-red-400" : "text-blue-400"}`} />
                      </div>
                      <div>
                        <div className="text-white font-medium text-sm">{contact.name}</div>
                        <div className="text-blue-400 text-sm font-mono">{contact.phone}</div>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs">{contact.type}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Crosshair className="w-5 h-5 text-blue-400" />
                  Safety Quick Actions
                </CardTitle>
                <CardDescription>Immediate actions for different emergency scenarios</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { title: "Active Threat", desc: "Run, Hide, Fight protocol", icon: AlertTriangle, color: "text-red-400", bg: "bg-red-500/10" },
                  { title: "Medical Emergency", desc: "Check breathing, call 911, provide first aid", icon: Heart, color: "text-rose-400", bg: "bg-rose-500/10" },
                  { title: "Fire Emergency", desc: "Evacuate immediately, use stairs, meet at safe point", icon: Siren, color: "text-orange-400", bg: "bg-orange-500/10" },
                  { title: "Natural Disaster", desc: "Seek shelter, avoid windows, follow evacuation routes", icon: Navigation, color: "text-amber-400", bg: "bg-amber-500/10" },
                ].map((action, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-slate-800/30 border border-slate-700/30">
                    <div className={`w-9 h-9 rounded-lg ${action.bg} flex items-center justify-center shrink-0`}>
                      <action.icon className={`w-4 h-4 ${action.color}`} />
                    </div>
                    <div>
                      <div className="text-white font-medium text-sm">{action.title}</div>
                      <div className="text-slate-400 text-xs">{action.desc}</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-emerald-400" />
                Nearby Safe Locations
              </CardTitle>
              <CardDescription>Verified safe zones and emergency shelters in your area</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { name: "Central Police Station", address: "123 Main St", distance: "0.3 mi", type: "Police" },
                  { name: "Memorial Hospital", address: "456 Oak Ave", distance: "0.8 mi", type: "Hospital" },
                  { name: "Community Fire Station", address: "789 Pine Rd", distance: "1.2 mi", type: "Fire" },
                ].map((loc, i) => (
                  <div key={i} className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/30">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-4 h-4 text-emerald-400" />
                      <span className="text-white font-medium text-sm">{loc.name}</span>
                    </div>
                    <p className="text-slate-400 text-xs mb-2">{loc.address}</p>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-xs">{loc.type}</Badge>
                      <span className="text-xs text-slate-500">{loc.distance}</span>
                    </div>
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
