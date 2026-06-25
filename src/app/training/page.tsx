"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen, Clock, Trophy, ChevronRight, Star, Play,
  CheckCircle, Lock, Unlock, X, Brain, Shield, Eye,
  AlertTriangle, Users, FileText, Home
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Module {
  id: number;
  title: string;
  description: string;
  content: string;
  category: string;
  difficulty: string;
  duration: number;
}

const categories = [
  { value: "all", label: "All Categories", icon: BookOpen },
  { value: "personal", label: "Personal Safety", icon: Shield },
  { value: "home", label: "Home Security", icon: Home },
  { value: "digital", label: "Digital Safety", icon: Brain },
  { value: "community", label: "Community", icon: Users },
  { value: "emergency", label: "Emergency", icon: AlertTriangle },
];

const difficultyColors: Record<string, string> = {
  beginner: "bg-emerald-500/10 text-emerald-400",
  intermediate: "bg-amber-500/10 text-amber-400",
  advanced: "bg-red-500/10 text-red-400",
};

export default function TrainingPage() {
  const [modules, setModules] = useState<Module[]>([]);
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [completedModules, setCompletedModules] = useState<number[]>([]);
  const [quizActive, setQuizActive] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  useEffect(() => {
    fetchModules();
  }, []);

  async function fetchModules() {
    try {
      const res = await fetch("/api/training");
      const data = await res.json();
      if (data.length === 0) {
        setModules(getDefaultModules());
      } else {
        setModules(data);
      }
    } catch (e) {
      setModules(getDefaultModules());
    }
  }

  function getDefaultModules(): Module[] {
    return [
      { id: 1, title: "Situational Awareness Basics", description: "Learn to recognize potential threats before they escalate.", content: "Situational awareness is the foundation of personal safety. This module covers: 1) The OODA Loop (Observe, Orient, Decide, Act), 2) Environmental scanning techniques, 3) Recognizing pre-assault indicators, 4) Trusting your intuition, 5) Creating mental checklists for different environments.", category: "personal", difficulty: "beginner", duration: 15 },
      { id: 2, title: "Home Security Fundamentals", description: "Secure your residence with proven crime prevention techniques.", content: "Protecting your home: 1) Layered security approach, 2) Door and window hardening, 3) Lighting strategies, 4) Alarm system optimization, 5) Safe room concepts, 6) Neighborhood communication protocols.", category: "home", difficulty: "beginner", duration: 20 },
      { id: 3, title: "Cybercrime Prevention", description: "Protect yourself from digital threats and online fraud.", content: "Digital safety essentials: 1) Password security and MFA, 2) Phishing identification, 3) Social engineering tactics, 4) Safe browsing practices, 5) Identity theft prevention, 6) Reporting cybercrime.", category: "digital", difficulty: "intermediate", duration: 25 },
      { id: 4, title: "Active Threat Response", description: "Critical skills for responding to active threats in public spaces.", content: "Run, Hide, Fight protocol: 1) Situational assessment under stress, 2) Escape route planning, 3) Barricading techniques, 4) When and how to fight back, 5) Post-incident actions, 6) Supporting others during crisis.", category: "emergency", difficulty: "advanced", duration: 30 },
      { id: 5, title: "Neighborhood Watch Setup", description: "Build an effective digital neighborhood watch program.", content: "Community organizing: 1) Recruiting volunteers, 2) Communication channels, 3) Patrol scheduling, 4) Incident documentation, 5) Working with law enforcement, 6) Technology tools for coordination.", category: "community", difficulty: "intermediate", duration: 20 },
      { id: 6, title: "Self-Defense Principles", description: "Non-lethal self-defense techniques for everyday situations.", content: "Personal protection: 1) De-escalation techniques, 2) Creating distance, 3) Target areas for defense, 4) Using everyday objects, 5) Legal considerations, 6) Post-incident reporting.", category: "personal", difficulty: "intermediate", duration: 25 },
      { id: 7, title: "Fraud Detection & Prevention", description: "Identify and avoid common scams targeting citizens.", content: "Scam awareness: 1) Phone and email scams, 2) Investment fraud, 3) Romance scams, 4) Grandparent scams, 5) Lottery and sweepstakes fraud, 6) Reporting to authorities.", category: "digital", difficulty: "beginner", duration: 18 },
      { id: 8, title: "Emergency Preparedness", description: "Prepare for natural disasters and civil emergencies.", content: "Disaster readiness: 1) Emergency kits, 2) Communication plans, 3) Evacuation routes, 4) Shelter-in-place procedures, 5) First aid basics, 6) Community resource mapping.", category: "emergency", difficulty: "beginner", duration: 22 },
    ];
  }

  const filteredModules = activeCategory === "all" ? modules : modules.filter((m) => m.category === activeCategory);

  const quizQuestions = [
    { question: "What does the OODA Loop stand for?", options: ["Observe, Orient, Decide, Act", "Open, Operate, Detect, Alert", "Organize, Observe, Defend, Act"], correct: 0 },
    { question: "What is the first priority during an active threat?", options: ["Fight the attacker", "Escape the area", "Call 911 immediately", "Hide in place"], correct: 1 },
    { question: "Which is a sign of a phishing email?", options: ["Professional formatting", "Urgent language demanding action", "Company logo present", "Proper grammar"], correct: 1 },
  ];

  function handleQuizSubmit() {
    setQuizScore(2);
    setCompletedModules([...completedModules, selectedModule?.id || 0]);
    setQuizActive(false);
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Crime Prevention Academy</h1>
          <p className="text-slate-400">Expert-designed training modules for citizens and law enforcement professionals.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-1">
            <Card className="bg-slate-900/50 border-slate-800 mb-4">
              <CardContent className="p-6">
                <div className="text-center">
                  <Trophy className="w-12 h-12 mx-auto mb-3 text-amber-400" />
                  <div className="text-3xl font-bold text-white">{completedModules.length}</div>
                  <div className="text-sm text-slate-400">Modules Completed</div>
                  <div className="mt-3 h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-amber-400 to-orange-400 rounded-full transition-all" style={{ width: `${(completedModules.length / modules.length) * 100}%` }} />
                  </div>
                  <div className="text-xs text-slate-500 mt-1">{Math.round((completedModules.length / Math.max(modules.length, 1)) * 100)}% complete</div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-base">Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                {categories.map((cat) => (
                  <button key={cat.value} onClick={() => setActiveCategory(cat.value)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${activeCategory === cat.value ? "bg-blue-500/10 text-blue-400" : "text-slate-400 hover:bg-slate-800/50 hover:text-white"}`}>
                    <cat.icon className="w-4 h-4" />
                    {cat.label}
                    <span className="ml-auto text-xs text-slate-600">{cat.value === "all" ? modules.length : modules.filter((m) => m.category === cat.value).length}</span>
                  </button>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredModules.map((module, i) => (
                <motion.div key={module.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05 }}>
                  <Card className={`bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-colors cursor-pointer group ${completedModules.includes(module.id) ? "border-emerald-500/30" : ""}`} onClick={() => { setSelectedModule(module); setQuizActive(false); }}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${completedModules.includes(module.id) ? "bg-emerald-500/10" : "bg-blue-500/10"}`}>
                          {completedModules.includes(module.id) ? <CheckCircle className="w-5 h-5 text-emerald-400" /> : <BookOpen className="w-5 h-5 text-blue-400" />}
                        </div>
                        <Badge variant="outline" className={difficultyColors[module.difficulty]}>{module.difficulty}</Badge>
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">{module.title}</h3>
                      <p className="text-sm text-slate-400 mb-4">{module.description}</p>
                      <div className="flex items-center gap-4 text-xs text-slate-500">
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {module.duration} min</span>
                        <span className="flex items-center gap-1"><Star className="w-3 h-3" /> {module.category}</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedModule && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="w-full max-w-2xl max-h-[85vh] overflow-y-auto">
              <Card className="bg-slate-900 border-slate-700">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-white text-xl">{selectedModule.title}</CardTitle>
                      <CardDescription className="mt-1">{selectedModule.description}</CardDescription>
                    </div>
                    <button onClick={() => setSelectedModule(null)} className="text-slate-500 hover:text-white"><X className="w-5 h-5" /></button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {!quizActive ? (
                    <>
                      <div className="flex items-center gap-4">
                        <Badge variant="outline" className={difficultyColors[selectedModule.difficulty]}>{selectedModule.difficulty}</Badge>
                        <span className="text-sm text-slate-400 flex items-center gap-1"><Clock className="w-4 h-4" /> {selectedModule.duration} minutes</span>
                        <span className="text-sm text-slate-400 flex items-center gap-1"><BookOpen className="w-4 h-4" /> {selectedModule.category}</span>
                      </div>
                      <div className="prose prose-invert max-w-none">
                        <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
                          <h4 className="text-white font-semibold mb-3 flex items-center gap-2"><FileText className="w-4 h-4 text-blue-400" /> Module Content</h4>
                          <p className="text-slate-300 leading-relaxed whitespace-pre-line">{selectedModule.content}</p>
                        </div>
                      </div>
                      <div className="bg-blue-500/5 rounded-xl p-6 border border-blue-500/20">
                        <h4 className="text-white font-semibold mb-3 flex items-center gap-2"><Brain className="w-4 h-4 text-blue-400" /> Key Takeaways</h4>
                        <ul className="space-y-2">
                          {selectedModule.content.split(". ").slice(0, 3).map((point, i) => (
                            <li key={i} className="text-slate-300 text-sm flex items-start gap-2">
                              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <Button onClick={() => setQuizActive(true)} className="w-full bg-gradient-to-r from-blue-600 to-cyan-500">
                        <Play className="w-4 h-4 mr-2" /> Take Assessment
                      </Button>
                    </>
                  ) : (
                    <div className="space-y-6">
                      <h4 className="text-white font-semibold">Knowledge Check</h4>
                      {quizQuestions.map((q, qi) => (
                        <div key={qi} className="space-y-3">
                          <p className="text-slate-300 font-medium">{qi + 1}. {q.question}</p>
                          <div className="space-y-2">
                            {q.options.map((opt, oi) => (
                              <label key={oi} className="flex items-center gap-3 p-3 rounded-lg bg-slate-800/50 border border-slate-700/50 cursor-pointer hover:bg-slate-800 transition-colors">
                                <input type="radio" name={`q${qi}`} className="w-4 h-4 text-blue-500" />
                                <span className="text-sm text-slate-300">{opt}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      ))}
                      <div className="flex gap-3">
                        <Button variant="outline" onClick={() => setQuizActive(false)} className="flex-1 border-slate-700">Back</Button>
                        <Button onClick={handleQuizSubmit} className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-500">Submit</Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
