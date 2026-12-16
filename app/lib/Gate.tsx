"use client";
import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "./supabase";

const field = "w-full border rounded-xl px-3 py-3 bg-white";

export default function Gate({ admin, children }: { admin?: boolean; children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const { data } = supabase().auth.onAuthStateChange((_event, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  const userId = session?.user.id;
  useEffect(() => {
    setIsAdmin(null);
    if (!userId) return;
    supabase().from("admins").select("user_id").eq("user_id", userId).maybeSingle()
      .then(({ data }) => setIsAdmin(Boolean(data)));
  }, [userId]);

  const login = async () => {
    setError("");
    const { error } = await supabase().auth.signInWithPassword({ email: email.trim(), password });
    if (error) setError("Login nahi hua: " + error.message);
  };
  const logout = () => supabase().auth.signOut();

  if (session === undefined || (session && isAdmin === null)) return <p className="p-6">Loading...</p>;

  if (!session)
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-violet-50 text-gray-900">
        <div className="w-full max-w-sm bg-white border rounded-3xl p-5 space-y-3">
          <h1 className="font-black text-xl">🎵 Music Gurukul Login</h1>
          <input className={field} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className={field} type="password" placeholder="Password" value={password}
            onChange={(e) => setPassword(e.target.value)} onKeyDown={(e) => e.key === "Enter" && login()} />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button onClick={login} className="w-full bg-violet-600 text-white py-3 rounded-xl font-bold">Login</button>
        </div>
      </div>
    );

  return (
    <>
      {admin && !isAdmin ? (
        <p className="p-6 font-bold">Ye page sirf teacher ke liye hai. <a href="/Student" className="underline">Student page kholo</a></p>
      ) : (
        children
      )}
      <button onClick={logout} className="fixed bottom-4 right-4 z-40 bg-black text-white px-4 py-2 rounded-full text-sm font-bold">Logout</button>
    </>
  );
}
