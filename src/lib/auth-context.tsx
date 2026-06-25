"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
  id: number;
  email: string;
  name: string;
  role: string;
  badgeNumber: string | null;
  department: string | null;
  rank: string | null;
  unit: string | null;
  jurisdiction: string | null;
  verified: boolean;
  trustScore: number;
  academyModulesCompleted: number;
  reportsSubmitted: number;
  reportsVerified: number;
  watchGroupId: number | null;
  language: string;
  phoneVerified: boolean;
  emailVerified: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string) => Promise<void>;
  register: (data: { email: string; name: string; role: string; badgeNumber?: string; department?: string }) => Promise<void>;
  logout: () => void;
  isOfficer: boolean;
  isCitizen: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("safeguard360_user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {}
    }
    setLoading(false);
  }, []);

  async function login(email: string) {
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "login", email }),
    });
    const data = await res.json();
    if (data.user) {
      setUser(data.user);
      localStorage.setItem("safeguard360_user", JSON.stringify(data.user));
    }
  }

  async function register(data: { email: string; name: string; role: string; badgeNumber?: string; department?: string }) {
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "register", ...data }),
    });
    const result = await res.json();
    if (result.user) {
      setUser(result.user);
      localStorage.setItem("safeguard360_user", JSON.stringify(result.user));
    }
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("safeguard360_user");
  }

  return (
    <AuthContext.Provider value={{
      user,
      login,
      register,
      logout,
      isOfficer: user?.role === "officer",
      isCitizen: !user || user?.role === "citizen",
      loading,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
