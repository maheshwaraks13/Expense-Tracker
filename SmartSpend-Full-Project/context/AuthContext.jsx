"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const refresh = useCallback(async () => {
    const res = await fetch("/api/auth/me", { cache: "no-store" });
    const data = await res.json();
    setUser(data.user || null);
    if (data.user && typeof window !== "undefined") localStorage.setItem("smartspend-currency", data.user.currency || "INR");
    return data.user || null;
  }, []);
  useEffect(() => { refresh().catch(() => setUser(null)).finally(() => setLoading(false)); }, [refresh]);
  const submit = useCallback(async (mode, payload) => {
    setError("");
    const res = await fetch(`/api/auth/${mode}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const data = await res.json();
    if (!res.ok) { setError(data.error || "Authentication failed."); throw new Error(data.error || "Authentication failed."); }
    setUser(data.user);
    if (typeof window !== "undefined") localStorage.setItem("smartspend-currency", data.user.currency || "INR");
    return data.user;
  }, []);
  const logout = useCallback(async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    if (typeof window !== "undefined") localStorage.removeItem("smartspend-currency");
  }, []);
  const updateUser = useCallback((next) => setUser(next), []);
  return <AuthContext.Provider value={{ user, loading, error, setError, login: p => submit("login", p), register: p => submit("register", p), logout, refresh, updateUser }}>{children}</AuthContext.Provider>;
}
export function useAuth() { const value = useContext(AuthContext); if (!value) throw new Error("useAuth must be used inside AuthProvider"); return value; }
