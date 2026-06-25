"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Shield, Map, BookOpen, BarChart3, AlertTriangle, Phone,
  Users, Brain, Lock, Globe, ChevronRight, Star, TrendingUp,
  Home, Eye, Siren, FolderOpen, Crosshair, BadgeCheck,
  Bell, CheckCircle, ArrowRight, Zap, Download
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const features = [
  { icon: Map, title: "Real-Time Safety Map", description: "Interactive heatmap showing live incident data with AI-powered risk assessment for any location.", color: "from-blue-500 to-cyan-400" },
  { icon: Brain, title: "AI Risk Prediction", description: "Machine learning algorithms analyze patterns to predict and prevent crimes before they happen.", color: "from-purple-500 to-pink-400" },
  { icon: BookOpen, title: "Crime Prevention Academy", description: "Interactive training modules designed by law enforcement experts for citizens and officers.", color: "from-emerald-500 to-teal-400" },
  { icon: Users, title: "Digital Neighborhood Watch", description: "Connect with verified neighbors to build stronger, safer communities through technology.", color: "from-amber-500 to-orange-400" },
  { icon: AlertTriangle, title: "Anonymous Tip Line", description: "Submit secure, encrypted tips to law enforcement without revealing your identity.", color: "from-red-500 to-rose-400" },
  { icon: BarChart3, title: "Law Enforcement Analytics", description: "Comprehensive dashboards with crime trends, predictive insights, and resource allocation data.", color: "from-indigo-500 to-violet-400" },
];

const citizenWorkflow = [
  { step: 1, icon: Home, title: "Open the App", desc: "Launch SafeGuard360 from your home screen. No login required for basic features." },
  { step: 2, icon: Map, title: "Check Your Safety Score", desc: "See your neighborhood's real-time safety rating and any active alerts within 1 mile." },
  { step: 3, icon: Eye, title: "Report What You See", desc: "Tap 'Report' to anonymously submit suspicious activity with photos and GPS location." },
  { step: 4, icon: Bell, title: "Get Safety Alerts", desc: "Receive push notifications when incidents occur near your home, work, or child's school." },
  { step: 5, icon: BookOpen, title: "Learn Prevention", desc: "Complete training modules to learn situational awareness, home security, and self-defense." },
  { step: 6, icon: Siren, title: "Emergency SOS", desc: "One-tap emergency activation sends your location to dispatch and trusted contacts." },
];

const officerWorkflow = [
  { step: 1, icon: BadgeCheck, title: "Officer Login", desc: "Sign in with your badge number and department. Access verified law enforcement tools." },
  { step: 2, icon: BarChart3, title: "Command Center", desc: "View aggregated incident data, crime heatmaps, and AI-generated risk predictions." },
  { step: 3, icon: Crosshair, title: "Manage Patrol Zones", desc: "Create, assign, and monitor patrol coverage areas with real-time incident tracking." },
  { step: 4, icon: FolderOpen, title: "Case Management", desc: "Create cases, link related incidents, assign officers, add notes, and track to resolution." },
  { step: 5, icon: Eye, title: "Review Anonymous Tips", desc: "Review, verify, and act on encrypted citizen tips with location data and evidence." },
  { step: 6, icon: Download, title: "Export Reports", desc: "Generate CSV/PDF reports for court, command briefings, and inter-agency sharing." },
];

const stats = [
  { value: "50K+", label: "Active Users", icon: Users },
  { value: "12K+", label: "Incidents Prevented", icon: Shield },
  { value: "98%", label: "Accuracy Rate", icon: Brain },
  { value: "200+", label: "Cities Covered", icon: Globe },
];

const testimonials = [
  { name: "Chief Sarah Mitchell", role: "Police Chief, Metro PD", content: "SafeGuard360 has transformed how we approach community policing. The predictive analytics have helped us reduce crime by 34% in our district.", rating: 5 },
  { name: "Marcus Johnson", role: "Neighborhood Watch Captain", content: "The digital neighborhood watch feature connected our entire community. We went from 15 members to 400+ active participants in 3 months.", rating: 5 },
  { name: "Dr. Emily Chen", role: "Criminologist, State University", content: "The crime prevention academy is the most comprehensive citizen education program I have seen. It is changing how people think about safety.", rating: 5 },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, delay: 0.2 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-8">
              <Zap className="w-4 h-4" />
              The Future of Crime Prevention is Here
            </motion.div>
            <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-6">
              <span className="bg-gradient-to-r from-white via-blue-200 to-cyan-200 bg-clip-text text-transparent">SafeGuard360</span>
            </h1>
            <p className="text-xl sm:text-2xl text-slate-400 max-w-3xl mx-auto mb-4">The World&apos;s First AI-Powered Crime Prevention Platform</p>
            <p className="text-slate-500 max-w-2xl mx-auto mb-10">Built for citizens. Trusted by law enforcement. One platform that connects communities with police to prevent crime before it happens.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/dashboard">
                <Button size="xl" className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-lg shadow-blue-500/25">
                  <Shield className="w-5 h-5 mr-2" /> Launch App
                </Button>
              </Link>
              <Link href="/login">
                <Button size="xl" variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white">
                  <BadgeCheck className="w-5 h-5 mr-2" /> Officer Login
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 border-y border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-blue-400" />
                <div className="text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-slate-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Citizen Workflow */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 mb-4"><Users className="w-3 h-3 mr-1" /> For Citizens</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">How Citizens Use SafeGuard360</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Open the app. Check your safety. Report what you see. Stay protected.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {citizenWorkflow.map((step, i) => (
              <motion.div key={step.step} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative group">
                <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 text-sm font-bold">{step.step}</div>
                <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 hover:border-emerald-500/30 transition-colors h-full">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Officer Workflow */}
      <section className="py-24 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <Badge variant="outline" className="bg-blue-500/10 text-blue-400 border-blue-500/20 mb-4"><BadgeCheck className="w-3 h-3 mr-1" /> For Law Enforcement</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">How Police Use SafeGuard360</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Log in with your badge. Access intelligence. Manage cases. Protect communities.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {officerWorkflow.map((step, i) => (
              <motion.div key={step.step} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative group">
                <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 text-sm font-bold">{step.step}</div>
                <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 hover:border-blue-500/30 transition-colors h-full">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Everything You Need to Stay Safe</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">A complete ecosystem of crime prevention tools powered by AI and community collaboration.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div key={feature.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -5 }} className="group relative rounded-2xl border border-slate-800 bg-slate-900/50 p-8 hover:border-slate-700 transition-colors">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.description}</p>
                <div className="mt-5 flex items-center text-blue-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Trusted by Law Enforcement & Communities</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">See how SafeGuard360 is making a real difference in communities worldwide.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-5 h-5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 mb-6 leading-relaxed">&ldquo;{t.content}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white font-bold">{t.name[0]}</div>
                  <div>
                    <div className="text-white font-medium">{t.name}</div>
                    <div className="text-sm text-slate-500">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500" />
            <div className="relative px-8 py-16 sm:px-16 sm:py-20 text-center">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Ready to Make Your Community Safer?</h2>
              <p className="text-blue-100 max-w-2xl mx-auto mb-8 text-lg">Join thousands of communities and law enforcement agencies already using SafeGuard360 to prevent crime and protect what matters most.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/dashboard">
                  <Button size="xl" className="bg-white text-blue-600 hover:bg-blue-50 shadow-xl">
                    <TrendingUp className="w-5 h-5 mr-2" /> Get Started Free
                  </Button>
                </Link>
                <Link href="/login">
                  <Button size="xl" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                    <BadgeCheck className="w-5 h-5 mr-2" /> Officer Portal
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">SafeGuard360</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-slate-500">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
              <span>Contact</span>
            </div>
            <div className="text-sm text-slate-600">&copy; 2025 SafeGuard360. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
