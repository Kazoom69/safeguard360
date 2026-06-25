"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Shield, User, BadgeCheck, Mail, Lock, ArrowRight,
  ChevronLeft, Eye, EyeOff
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/lib/auth-context";

export default function LoginPage() {
  const router = useRouter();
  const { login, register } = useAuth();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [role, setRole] = useState<"citizen" | "officer">("citizen");
  const [form, setForm] = useState({ email: "", name: "", badgeNumber: "", department: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "login") {
        await login(form.email);
      } else {
        await register({
          email: form.email,
          name: form.name,
          role,
          badgeNumber: role === "officer" ? form.badgeNumber : undefined,
          department: role === "officer" ? form.department : undefined,
        });
      }
      router.push("/dashboard");
    } catch (err) {
      setError("Authentication failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">SafeGuard360</h1>
          <p className="text-slate-400 text-sm">{mode === "login" ? "Sign in to your account" : "Create your account"}</p>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
          <div className="flex gap-2 mb-6 p-1 bg-slate-800/50 rounded-lg">
            <button onClick={() => setMode("login")} className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${mode === "login" ? "bg-blue-500 text-white" : "text-slate-400 hover:text-white"}`}>
              Sign In
            </button>
            <button onClick={() => setMode("register")} className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${mode === "register" ? "bg-blue-500 text-white" : "text-slate-400 hover:text-white"}`}>
              Register
            </button>
          </div>

          {mode === "register" && (
            <div className="flex gap-2 mb-4 p-1 bg-slate-800/30 rounded-lg">
              <button onClick={() => setRole("citizen")} className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors flex items-center justify-center gap-2 ${role === "citizen" ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/20" : "text-slate-400 hover:text-white"}`}>
                <User className="w-4 h-4" /> Citizen
              </button>
              <button onClick={() => setRole("officer")} className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors flex items-center justify-center gap-2 ${role === "officer" ? "bg-blue-500/20 text-blue-400 border border-blue-500/20" : "text-slate-400 hover:text-white"}`}>
                <BadgeCheck className="w-4 h-4" /> Officer
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <div>
                <label className="text-sm text-slate-400 mb-1.5 block">Full Name</label>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="John Doe" required className="bg-slate-800/50 border-slate-700" />
              </div>
            )}
            <div>
              <label className="text-sm text-slate-400 mb-1.5 block">Email</label>
              <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" required className="bg-slate-800/50 border-slate-700" />
            </div>
            {mode === "register" && role === "officer" && (
              <>
                <div>
                  <label className="text-sm text-slate-400 mb-1.5 block">Badge Number</label>
                  <Input value={form.badgeNumber} onChange={(e) => setForm({ ...form, badgeNumber: e.target.value })} placeholder="Badge #12345" required className="bg-slate-800/50 border-slate-700" />
                </div>
                <div>
                  <label className="text-sm text-slate-400 mb-1.5 block">Department</label>
                  <Input value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} placeholder="Metro Police Department" required className="bg-slate-800/50 border-slate-700" />
                </div>
              </>
            )}
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <Button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-blue-600 to-cyan-500">
              {loading ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </form>
        </div>

        <div className="mt-6 text-center">
          <Link href="/" className="text-sm text-slate-500 hover:text-slate-300 flex items-center justify-center gap-1">
            <ChevronLeft className="w-4 h-4" /> Back to home
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
