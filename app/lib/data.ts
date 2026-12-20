"use client";
import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export type Method = "UPI" | "Cash";
export type Student = {
  id: number; name: string; email: string; phone: string; inst: string; level: string;
  fees: number; status: "Paid" | "Pending"; method: Method | "-";
  drive: string; present: boolean;
};

export const UPI_ID = "nitish-music@okhdfcbank";
export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const INSTRUMENTS = [
  { n: "Guitar", e: "🎸", c: "from-orange-400 to-red-400" },
  { n: "Piano", e: "🎹", c: "from-blue-400 to-cyan-400" },
  { n: "Tabla", e: "🥁", c: "from-amber-400 to-yellow-500" },
  { n: "Vocal", e: "🎤", c: "from-pink-400 to-purple-500" },
  { n: "Violin", e: "🎻", c: "from-violet-400 to-purple-600" },
  { n: "Drums", e: "🥁", c: "from-green-400 to-emerald-500" },
];

const slot = (day: string, time: string, inst: string, batch: string, count: number) =>
  ({ day, time, inst, batch, count });

export const TIMETABLE = [
  slot("Mon", "5:00 PM", "Guitar", "Batch A - Beginner", 5),
  slot("Mon", "6:30 PM", "Piano", "Batch B - Intermediate", 3),
  slot("Tue", "5:00 PM", "Tabla", "Batch A - Advanced", 4),
  slot("Tue", "6:30 PM", "Vocal", "Batch A - Beginner", 6),
  slot("Wed", "5:00 PM", "Guitar", "Batch B - Intermediate", 4),
  slot("Thu", "5:00 PM", "Violin", "Batch A", 3),
  slot("Fri", "5:00 PM", "Drums", "Batch A", 4),
  slot("Sat", "10:00 AM", "Vocal", "Weekend Special", 8),
  slot("Sat", "12:00 PM", "Piano", "Weekend Special", 5),
];

export const SYLLABUS: Record<string, string[]> = {
  Guitar: ["Basic Chords", "Barre Chords", "Fingerstyle"],
  Piano: ["Notes", "Scales", "Classical + Bollywood"],
  Tabla: ["Kayda, Teen Taal", "Rela, Tukda", "Lehera, Solo"],
  Vocal: ["Sargam", "Ragas - Yaman", "Bandish, Taal"],
};

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Students Supabase se aate hain; kaun kya dekhe ye database ke rules tay karte hain */
export function useStudents() {
  const [students, setStudents] = useState<Student[]>([]);
  const fail = (message: string) => alert("Save/load nahi hua: " + message);

  useEffect(() => {
    supabase().from("students").select("*").order("id", { ascending: false })
      .then(({ data, error }) => (error ? fail(error.message) : setStudents(data as Student[])));
  }, []);

  const add = async (student: Omit<Student, "id">) => {
    const { data, error } = await supabase().from("students").insert(student).select().single();
    if (error) { fail(error.message); return false; }
    setStudents((list) => [data as Student, ...list]);
    return true;
  };

  /** Excel upload: bahut saare students ek saath (500-500 ke batch me), koi limit nahi */
  const addMany = async (rows: Omit<Student, "id">[]) => {
    const saved: Student[] = [];
    for (let i = 0; i < rows.length; i += 500) {
      const { data, error } = await supabase().from("students").insert(rows.slice(i, i + 500)).select();
      if (error) {
        if (saved.length) setStudents((list) => [...saved.reverse(), ...list]);
        fail(`${error.message} (${saved.length} students save ho chuke the)`);
        return false;
      }
      saved.push(...(data as Student[]));
    }
    setStudents((list) => [...saved.reverse(), ...list]);
    return true;
  };

  const update = async (id: number, changes: Partial<Student>) => {
    const { error } = await supabase().from("students").update(changes).eq("id", id).select().single();
    if (error) return fail(error.message);
    setStudents((list) => list.map((s) => (s.id === id ? { ...s, ...changes } : s)));
  };

  const remove = async (id: number) => {
    const { error } = await supabase().from("students").delete().eq("id", id);
    if (error) return fail(error.message);
    setStudents((list) => list.filter((s) => s.id !== id));
  };

  return { students, add, addMany, update, remove };
}

/** Date sirf browser me padhi jaati hai, isliye prerender error nahi aata */
export function useToday() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);
  return {
    date: now?.toDateString() ?? "",
    day: now ? DAYS[(now.getDay() + 6) % 7] : "",
    month: now?.toLocaleString("en-IN", { month: "long" }) ?? "",
  };
}
