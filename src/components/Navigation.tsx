"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield, Map, BookOpen, BarChart3, FileText, Phone,
  Menu, X, Home, AlertTriangle, LogIn, LogOut, User,
  BadgeCheck, Siren, FolderOpen, Crosshair, Route,
  Newspaper, Users, Globe
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth-context";
import { useLanguage } from "@/lib/language-context";

const citizenNav = [
  { href: "/", label: "Home", icon: Home },
  { href: "/dashboard", label: "Dashboard", icon: Shield },
  { href: "/safe-route", label: "Safe Route", icon: Route },
  { href: "/feed", label: "Safety Feed", icon: Newspaper },
  { href: "/map", label: "Safety Map", icon: Map },
  { href: "/training", label: "Academy", icon: BookOpen },
  { href: "/report", label: "Report", icon: AlertTriangle },
  { href: "/resources", label: "Resources", icon: FileText },
  { href: "/emergency", label: "Emergency", icon: Phone },
];

const officerNav = [
  { href: "/", label: "Home", icon: Home },
  { href: "/dashboard", label: "Command Center", icon: Shield },
  { href: "/map", label: "Intel Map", icon: Map },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/cases", label: "Cases", icon: FolderOpen },
  { href: "/patrol-zones", label: "Patrol Zones", icon: Crosshair },
  { href: "/report", label: "Tips", icon: AlertTriangle },
  { href: "/emergency", label: "Dispatch", icon: Siren },
];

export default function Navigation() {
  const pathname = usePathname();
  const { user, logout, isOfficer, loading } = useAuth();
  const { lang, setLang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = isOfficer ? officerNav : citizenNav;

  if (loading) return null;

  return (
    <>
      <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.6 }} className="fixed top-0 left-0 right-0 z-50 bg-slate-950/90 backdrop-blur-xl border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2 group">
              <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }} className="w-9 h-9 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </motion.div>
              <span className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">SafeGuard360</span>
              {isOfficer && <BadgeCheck className="w-4 h-4 text-blue-400" />}
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {navItems.slice(0, 6).map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link key={item.href} href={item.href} className={cn("relative px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5", isActive ? "text-white" : "text-slate-400 hover:text-white hover:bg-slate-800/50")}>
                    <item.icon className="w-4 h-4" />
                    {item.label}
                    {isActive && <motion.div layoutId="activeNav" className="absolute inset-0 bg-slate-800 rounded-lg -z-10" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />}
                  </Link>
                );
              })}
            </div>

            <div className="hidden md:flex items-center gap-3">
              <button onClick={() => setLang(lang === "en" ? "fr" : "en")} className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-sm text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors">
                <Globe className="w-4 h-4" />
                {lang === "en" ? "EN" : "FR"}
              </button>
              {user ? (
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/50 border border-slate-700/50">
                    <User className="w-4 h-4 text-slate-400" />
                    <span className="text-sm text-slate-300">{user.name}</span>
                    {isOfficer && <span className="text-xs text-blue-400 bg-blue-500/10 px-1.5 py-0.5 rounded">Officer</span>}
                  </div>
                  <button onClick={logout} className="p-2 text-slate-400 hover:text-red-400 transition-colors"><LogOut className="w-4 h-4" /></button>
                </div>
              ) : (
                <Link href="/login">
                  <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium hover:bg-blue-500/20 transition-colors">
                    <LogIn className="w-4 h-4" /> Sign In
                  </button>
                </Link>
              )}
            </div>

            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 text-slate-400 hover:text-white">
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="fixed top-16 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-xl border-b border-slate-800 md:hidden">
            <div className="px-4 py-4 space-y-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className={cn("flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors", isActive ? "bg-slate-800 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800/50")}>
                    <item.icon className="w-5 h-5" />
                    {item.label}
                  </Link>
                );
              })}
              <button onClick={() => setLang(lang === "en" ? "fr" : "en")} className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800/50 w-full">
                <Globe className="w-5 h-5" /> {lang === "en" ? "Switch to French" : "Passer en anglais"}
              </button>
              {user ? (
                <button onClick={() => { logout(); setMobileOpen(false); }} className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 w-full">
                  <LogOut className="w-5 h-5" /> Sign Out ({user.name})
                </button>
              ) : (
                <Link href="/login" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-blue-400 hover:bg-blue-500/10">
                  <LogIn className="w-5 h-5" /> Sign In
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
