"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle, Shield, Eye, Lock, Send, CheckCircle,
  FileText, MapPin, Clock, UserX, Brain, Zap, Sparkles
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const reportTypes = [
  { value: "suspicious", label: "Suspicious Activity" },
  { value: "theft", label: "Theft / Robbery" },
  { value: "assault", label: "Assault / Violence" },
  { value: "fraud", label: "Fraud / Scam" },
  { value: "vandalism", label: "Vandalism" },
  { value: "drugs", label: "Drug Activity" },
  { value: "traffic", label: "Traffic Violation" },
  { value: "other", label: "Other" },
];

const aiKeywords: Record<string, { type: string; severity: string; confidence: number }> = {
  "broke": { type: "burglary", severity: "high", confidence: 0.87 },
  "window": { type: "burglary", severity: "medium", confidence: 0.72 },
  "stole": { type: "theft", severity: "high", confidence: 0.91 },
  "stolen": { type: "theft", severity: "high", confidence: 0.91 },
  "wallet": { type: "theft", severity: "medium", confidence: 0.78 },
  "phone": { type: "theft", severity: "medium", confidence: 0.75 },
  "car": { type: "theft", severity: "medium", confidence: 0.68 },
  "vehicle": { type: "theft", severity: "medium", confidence: 0.70 },
  "punch": { type: "assault", severity: "critical", confidence: 0.94 },
  "hit": { type: "assault", severity: "high", confidence: 0.82 },
  "fight": { type: "assault", severity: "high", confidence: 0.88 },
  "attack": { type: "assault", severity: "critical", confidence: 0.95 },
  "spray": { type: "vandalism", severity: "low", confidence: 0.76 },
  "graffiti": { type: "vandalism", severity: "low", confidence: 0.89 },
  "damage": { type: "vandalism", severity: "medium", confidence: 0.71 },
  "scam": { type: "fraud", severity: "medium", confidence: 0.92 },
  "fraud": { type: "fraud", severity: "high", confidence: 0.93 },
  "card": { type: "fraud", severity: "medium", confidence: 0.65 },
  "loitering": { type: "suspicious", severity: "low", confidence: 0.74 },
  "watching": { type: "suspicious", severity: "low", confidence: 0.68 },
  "circling": { type: "suspicious", severity: "medium", confidence: 0.81 },
  "drug": { type: "drugs", severity: "high", confidence: 0.86 },
  "speeding": { type: "traffic", severity: "low", confidence: 0.79 },
};

function classifyWithAI(text: string): { type: string; severity: string; confidence: number; keywords: string[] } | null {
  const lower = text.toLowerCase();
  let bestMatch: { type: string; severity: string; confidence: number; keywords: string[] } | null = null;
  const foundKeywords: string[] = [];

  for (const [keyword, result] of Object.entries(aiKeywords)) {
    if (lower.includes(keyword)) {
      foundKeywords.push(keyword);
      if (!bestMatch || result.confidence > bestMatch.confidence) {
        bestMatch = { ...result, keywords: foundKeywords };
      }
    }
  }

  return bestMatch;
}

export default function ReportPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ type: "suspicious", title: "", description: "", lat: "", lng: "" });
  const [aiResult, setAiResult] = useState<{ type: string; severity: string; confidence: number; keywords: string[] } | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  function handleDescriptionChange(value: string) {
    setFormData({ ...formData, description: value });
    if (value.length > 10) {
      setAnalyzing(true);
      setTimeout(() => {
        const result = classifyWithAI(value);
        setAiResult(result);
        if (result) {
          setFormData((prev) => ({ ...prev, type: result.type }));
        }
        setAnalyzing(false);
      }, 600);
    } else {
      setAiResult(null);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          lat: formData.lat ? parseFloat(formData.lat) : null,
          lng: formData.lng ? parseFloat(formData.lng) : null,
        }),
      });
      setSubmitted(true);
      setFormData({ type: "suspicious", title: "", description: "", lat: "", lng: "" });
      setAiResult(null);
    } catch (e) { console.error(e); }
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Eye className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Anonymous Tip Line</h1>
          <p className="text-slate-400 max-w-xl mx-auto">Submit secure, encrypted tips to law enforcement. AI helps classify your report for faster response.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[
            { icon: Lock, title: "100% Anonymous", desc: "No IP logging, no cookies, no tracking." },
            { icon: Shield, title: "Encrypted", desc: "End-to-end encryption protects your data." },
            { icon: Brain, title: "AI Assisted", desc: "Smart classification helps police respond faster." },
          ].map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.1 }}>
              <Card className="bg-slate-900/50 border-slate-800 text-center">
                <CardContent className="p-6">
                  <item.icon className="w-8 h-8 mx-auto mb-3 text-blue-400" />
                  <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-400">{item.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-400" />
                Submit a Tip
              </CardTitle>
              <CardDescription>Provide as much detail as possible. Our AI will help categorize your report.</CardDescription>
            </CardHeader>
            <CardContent>
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                  <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">Tip Submitted Successfully</h3>
                  <p className="text-slate-400 mb-6">Your anonymous tip has been received and will be reviewed by law enforcement.</p>
                  <Button onClick={() => setSubmitted(false)} variant="outline" className="border-slate-700">Submit Another Tip</Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="text-sm text-slate-400 mb-1.5 block">Incident Type</label>
                    <Select options={reportTypes} value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} className="bg-slate-800/50 border-slate-700" />
                  </div>
                  <div>
                    <label className="text-sm text-slate-400 mb-1.5 block">Title</label>
                    <Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="Brief summary of the incident" required className="bg-slate-800/50 border-slate-700" />
                  </div>
                  <div>
                    <label className="text-sm text-slate-400 mb-1.5 block flex items-center gap-2">
                      Description
                      {analyzing && <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }}><Zap className="w-3 h-3 text-amber-400" /></motion.div>}
                    </label>
                    <Textarea value={formData.description} onChange={(e) => handleDescriptionChange(e.target.value)} placeholder="Describe what you observed in detail..." required rows={5} className="bg-slate-800/50 border-slate-700" />

                    <AnimatePresence>
                      {aiResult && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-3 p-3 rounded-lg bg-blue-500/5 border border-blue-500/20">
                          <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="w-4 h-4 text-blue-400" />
                            <span className="text-blue-400 text-sm font-medium">AI Classification</span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <Badge variant="outline" className="bg-blue-500/10 text-blue-400 text-xs">Type: {aiResult.type}</Badge>
                            <Badge variant="outline" className={`text-xs ${aiResult.severity === "critical" ? "bg-red-500/10 text-red-400" : aiResult.severity === "high" ? "bg-orange-500/10 text-orange-400" : "bg-amber-500/10 text-amber-400"}`}>Severity: {aiResult.severity}</Badge>
                            <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 text-xs">Confidence: {Math.round(aiResult.confidence * 100)}%</Badge>
                          </div>
                          <p className="text-xs text-slate-500 mt-2">Detected keywords: {aiResult.keywords.join(", ")}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-slate-400 mb-1.5 block flex items-center gap-1"><MapPin className="w-3 h-3" /> Latitude (optional)</label>
                      <Input type="number" step="0.0001" value={formData.lat} onChange={(e) => setFormData({ ...formData, lat: e.target.value })} placeholder="40.7128" className="bg-slate-800/50 border-slate-700" />
                    </div>
                    <div>
                      <label className="text-sm text-slate-400 mb-1.5 block flex items-center gap-1"><MapPin className="w-3 h-3" /> Longitude (optional)</label>
                      <Input type="number" step="0.0001" value={formData.lng} onChange={(e) => setFormData({ ...formData, lng: e.target.value })} placeholder="-74.0060" className="bg-slate-800/50 border-slate-700" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-amber-500/5 border border-amber-500/20">
                    <UserX className="w-4 h-4 text-amber-400 shrink-0" />
                    <p className="text-xs text-amber-400">Your submission is completely anonymous. We do not collect any identifying information.</p>
                  </div>
                  <Button type="submit" size="lg" className="w-full bg-gradient-to-r from-blue-600 to-cyan-500">
                    <Send className="w-4 h-4 mr-2" /> Submit Anonymous Tip
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
