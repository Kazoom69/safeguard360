"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  FileText, ExternalLink, Shield, Phone, BookOpen,
  Users, AlertTriangle, Heart, Scale, Globe, ChevronRight,
  Download, Video, Newspaper
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Resource {
  id: number;
  title: string;
  description: string;
  category: string;
  url: string | null;
}

interface EmergencyContact {
  id: number;
  name: string;
  phone: string;
  type: string;
  priority: number;
}

const resourceCategories = [
  { value: "all", label: "All Resources", icon: FileText },
  { value: "guide", label: "Guides", icon: BookOpen },
  { value: "legal", label: "Legal", icon: Scale },
  { value: "community", label: "Community", icon: Users },
  { value: "media", label: "Media", icon: Video },
];

const defaultResources: Resource[] = [
  { id: 1, title: "Personal Safety Checklist", description: "A comprehensive checklist for assessing and improving your personal safety in everyday situations.", category: "guide", url: null },
  { id: 2, title: "Home Security Assessment Guide", description: "Step-by-step guide to evaluate and strengthen your home security measures.", category: "guide", url: null },
  { id: 3, title: "Victims' Rights Handbook", description: "Understanding your rights as a crime victim and available support services.", category: "legal", url: null },
  { id: 4, title: "Restraining Order Process", description: "How to obtain and enforce a restraining order for personal protection.", category: "legal", url: null },
  { id: 5, title: "Starting a Neighborhood Watch", description: "Complete toolkit for organizing and maintaining an effective neighborhood watch program.", category: "community", url: null },
  { id: 6, title: "Community Safety Meeting Template", description: "Agenda and materials for conducting productive community safety meetings.", category: "community", url: null },
  { id: 7, title: "Crime Prevention Video Series", description: "Educational video content covering situational awareness and crime prevention strategies.", category: "media", url: null },
  { id: 8, title: "Emergency Preparedness Guide", description: "How to prepare for natural disasters, civil emergencies, and extended crises.", category: "guide", url: null },
];

const defaultContacts: EmergencyContact[] = [
  { id: 1, name: "Emergency Services", phone: "911", type: "emergency", priority: 1 },
  { id: 2, name: "Crime Stoppers", phone: "1-800-222-TIPS", type: "tips", priority: 2 },
  { id: 3, name: "Domestic Violence Hotline", phone: "1-800-799-7233", type: "support", priority: 3 },
  { id: 4, name: "National Sexual Assault Hotline", phone: "1-800-656-4673", type: "support", priority: 4 },
  { id: 5, name: "FBI Tip Line", phone: "1-800-CALL-FBI", type: "tips", priority: 5 },
  { id: 6, name: "Poison Control", phone: "1-800-222-1222", type: "emergency", priority: 6 },
];

export default function ResourcesPage() {
  const [resources, setResources] = useState<Resource[]>(defaultResources);
  const [contacts, setContacts] = useState<EmergencyContact[]>(defaultContacts);
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    fetchResources();
    fetchContacts();
  }, []);

  async function fetchResources() {
    try {
      const res = await fetch("/api/resources");
      const data = await res.json();
      if (data.length > 0) setResources(data);
    } catch (e) {
      console.error(e);
    }
  }

  async function fetchContacts() {
    try {
      const res = await fetch("/api/resources?type=contacts");
      const data = await res.json();
      if (data.length > 0) setContacts(data);
    } catch (e) {
      console.error(e);
    }
  }

  const filteredResources = activeCategory === "all" ? resources : resources.filter((r) => r.category === activeCategory);

  const categoryColors: Record<string, string> = {
    guide: "bg-blue-500/10 text-blue-400",
    legal: "bg-purple-500/10 text-purple-400",
    community: "bg-emerald-500/10 text-emerald-400",
    media: "bg-red-500/10 text-red-400",
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Resource Library</h1>
          <p className="text-slate-400">Comprehensive collection of crime prevention resources, guides, and emergency contacts.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-2">
            <Card className="bg-slate-900/50 border-slate-800 mb-6">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-base">Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {resourceCategories.map((cat) => (
                    <button key={cat.value} onClick={() => setActiveCategory(cat.value)} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeCategory === cat.value ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" : "bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:text-white hover:bg-slate-800"}`}>
                      <cat.icon className="w-4 h-4" />
                      {cat.label}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredResources.map((resource, i) => (
                <motion.div key={resource.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05 }}>
                  <Card className="bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-colors h-full">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                          <FileText className="w-5 h-5 text-blue-400" />
                        </div>
                        <Badge variant="outline" className={categoryColors[resource.category] || "text-slate-400"}>{resource.category}</Badge>
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-2">{resource.title}</h3>
                      <p className="text-sm text-slate-400 mb-4">{resource.description}</p>
                      <Button variant="ghost" size="sm" className="text-blue-400 hover:text-blue-300 p-0">
                        <Download className="w-4 h-4 mr-1" /> Download
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <Card className="bg-slate-900/50 border-slate-800 mb-6">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Phone className="w-5 h-5 text-red-400" />
                  Emergency Contacts
                </CardTitle>
                <CardDescription>Critical numbers for immediate assistance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {contacts.map((contact) => (
                  <div key={contact.id} className="flex items-center justify-between p-3 rounded-lg bg-slate-800/30 border border-slate-700/30">
                    <div>
                      <div className="text-white font-medium text-sm">{contact.name}</div>
                      <div className="text-blue-400 text-sm font-mono">{contact.phone}</div>
                    </div>
                    <Badge variant="outline" className="text-xs">{contact.type}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white text-base">Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {[
                  { label: "Crime Prevention Tips", href: "/training", icon: Shield },
                  { label: "Submit Anonymous Tip", href: "/report", icon: AlertTriangle },
                  { label: "View Safety Map", href: "/map", icon: Globe },
                  { label: "Training Academy", href: "/training", icon: BookOpen },
                ].map((link) => (
                  <Link key={link.label} href={link.href}>
                    <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800/50 transition-colors group">
                      <link.icon className="w-4 h-4 text-slate-400 group-hover:text-blue-400" />
                      <span className="text-sm text-slate-300 group-hover:text-white">{link.label}</span>
                      <ChevronRight className="w-4 h-4 text-slate-600 ml-auto group-hover:text-slate-400" />
                    </div>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
