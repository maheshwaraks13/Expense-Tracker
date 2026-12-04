"use client";
import { useEffect, useState } from "react";
import PageHeader from "@/components/common/PageHeader";
import { useAuth } from "@/context/AuthContext";
const currencies = [{ value: "INR", label: "Indian Rupee (₹)" }, { value: "USD", label: "US Dollar ($)" }, { value: "EUR", label: "Euro (€)" }, { value: "GBP", label: "British Pound (£)" }];
export default function SettingsPage() {
  const { user, updateUser, logout } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [currency, setCurrency] = useState(user?.currency || "INR");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => { setName(user?.name || ""); setCurrency(user?.currency || "INR"); }, [user]);
  async function saveProfile(e) {
    e.preventDefault(); setBusy(true); setError(""); setMessage("");
    try {
      const res = await fetch("/api/auth/profile", { method:"PATCH", headers:{"Content-Type":"application/json"}, body:JSON.stringify({name,currency}) });
      const data = await res.json(); if(!res.ok) throw new Error(data.error || "Could not save settings.");
      updateUser(data.user); localStorage.setItem("smartspend-currency", data.user.currency); setMessage("Profile and preferences saved.");
    } catch(err) { setError(err.message); } finally { setBusy(false); }
  }
  async function changePassword(e) {
    e.preventDefault(); setBusy(true); setError(""); setMessage("");
    try {
      const res = await fetch("/api/auth/password", { method:"PATCH", headers:{"Content-Type":"application/json"}, body:JSON.stringify({currentPassword,newPassword}) });
      const data = await res.json(); if(!res.ok) throw new Error(data.error || "Could not change password.");
      setCurrentPassword(""); setNewPassword(""); setMessage("Password changed successfully.");
    } catch(err) { setError(err.message); } finally { setBusy(false); }
  }
  return <>
    <PageHeader title="Settings" subtitle="Manage your profile, password and display preferences."/>
    {message && <p role="status" className="mb-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{message}</p>}
    {error && <p role="alert" className="mb-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="panel p-6"><h2 className="text-lg font-bold">Profile & preferences</h2><p className="mt-1 text-sm text-slate-500">Your email address is used to sign in.</p>
        <form onSubmit={saveProfile} className="mt-5 space-y-4">
          <label className="block text-sm font-medium">Full name<input className="field mt-1" value={name} onChange={e=>setName(e.target.value)} required minLength={2} maxLength={80}/></label>
          <label className="block text-sm font-medium">Email address<input className="field mt-1 bg-slate-50" value={user?.email || ""} readOnly/></label>
          <label className="block text-sm font-medium">Display currency<select className="field mt-1" value={currency} onChange={e=>setCurrency(e.target.value)}>{currencies.map(c=><option key={c.value} value={c.value}>{c.label}</option>)}</select></label>
          <button className="btn" disabled={busy}>Save changes</button>
        </form>
      </section>
      <section className="panel p-6"><h2 className="text-lg font-bold">Change password</h2><p className="mt-1 text-sm text-slate-500">Use at least 8 characters for your new password.</p>
        <form onSubmit={changePassword} className="mt-5 space-y-4">
          <label className="block text-sm font-medium">Current password<input className="field mt-1" type="password" value={currentPassword} onChange={e=>setCurrentPassword(e.target.value)} required autoComplete="current-password"/></label>
          <label className="block text-sm font-medium">New password<input className="field mt-1" type="password" value={newPassword} onChange={e=>setNewPassword(e.target.value)} required minLength={8} autoComplete="new-password"/></label>
          <button className="btn" disabled={busy}>Update password</button>
        </form>
      </section>
    </div>
    <section className="panel mt-6 p-6"><h2 className="font-bold">Account</h2><p className="mt-1 text-sm text-slate-500">You can sign out of SmartSpend on this device.</p><button onClick={logout} className="btn-secondary mt-4">Sign out</button></section>
  </>;
}
