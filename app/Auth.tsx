"use client";
import { useEffect, useState } from "react";
import { supabase } from "./lib/supabase";

export type Role = "admin" | "student";

// Supabase login: admin wahi hai jiska email `admins` table me hai, baaki sab student
export function useAuth() {
  const [st, setSt] = useState<{ ready: boolean; role: Role | null }>({ ready: false, role: null });

  useEffect(() => {
    const db = supabase();
    const load = async () => {
      const { data } = await db.auth.getSession();
      if (!data.session) return setSt({ ready: true, role: null });
      const { data: a } = await db.from("app_admins").select("email").maybeSingle();
      setSt({ ready: true, role: a ? "admin" : "student" });
    };
    load();
    const { data: sub } = db.auth.onAuthStateChange(() => { setTimeout(load, 0); });
    return () => sub.subscription.unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    const { error } = await supabase().auth.signInWithPassword({ email: email.trim(), password });
    return error ? "Email ya password galat hai" : "";
  };
  const logout = () => { supabase().auth.signOut(); };
  return { ...st, login, logout };
}

export function Login({ onLogin }: { onLogin: (email: string, password: string) => Promise<string> }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const go = async () => {
    if (!email.trim() || !pass) return setErr("Email aur password daalo");
    setBusy(true); setErr("");
    setErr(await onLogin(email, pass));
    setBusy(false);
  };
  const key = (e: React.KeyboardEvent) => e.key === "Enter" && go();
  const f = "border rounded-xl px-3 py-3 text-sm bg-white w-full mt-3";
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white border rounded-3xl p-6 w-full max-w-sm">
        <h1 className="font-black text-2xl text-violet-700 text-center">🎵 Music Gurukul</h1>
        <p className="text-sm text-gray-500 text-center mt-1">Login karo</p>
        <input value={email} onChange={(e) => setEmail(e.target.value)} onKeyDown={key} type="email" autoComplete="username" placeholder="Email" className={f} />
        <input value={pass} onChange={(e) => setPass(e.target.value)} onKeyDown={key} type="password" autoComplete="current-password" placeholder="Password" className={f} />
        {err && <p className="text-red-500 text-sm font-bold mt-2">{err}</p>}
        <button onClick={go} disabled={busy} className="w-full bg-black text-white py-3 rounded-full font-bold mt-4 disabled:opacity-50">{busy ? "Ruko..." : "Login"}</button>
        <p className="text-xs text-gray-500 text-center mt-3">Password bhool gaye? Teacher se kaho.</p>
      </div>
    </div>
  );
}
