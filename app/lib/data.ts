"use client";
import { useEffect, useState } from "react";

export type Method = "UPI" | "Cash";
export type Student = {
  id: number; name: string; phone: string; inst: string; level: string;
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

const make = (
  id: number, name: string, inst: string, level: string, fees: number,
  method: Method | "-", present: boolean,
): Student => ({
  id, name, inst, level, fees, method, present,
  phone: `98765 4321${id - 1}`,
  status: method === "-" ? "Pending" : "Paid",
  drive: "https://drive.google.com",
});

const INITIAL: Student[] = [
  make(1, "Aarav Sharma", "Guitar", "Beginner", 1500, "UPI", true),
  make(2, "Priya Singh", "Piano", "Intermediate", 2000, "-", false),
  make(3, "Rohan Verma", "Tabla", "Advanced", 1800, "Cash", true),
  make(4, "Sneha Gupta", "Vocal", "Beginner", 1200, "-", false),
  make(5, "Kabir Mehta", "Violin", "Intermediate", 2200, "UPI", true),
  make(6, "Ishita Rawat", "Drums", "Beginner", 1500, "Cash", true),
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

const KEY = "music-students";

/** Students ko browser me save rakhta hai */
export function useStudents() {
  const [students, setStudents] = useState<Student[]>(INITIAL);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) setStudents(JSON.parse(saved));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return; // load se pehle save kiya to data overwrite ho jayega
    try {
      localStorage.setItem(KEY, JSON.stringify(students));
    } catch {}
  }, [students, loaded]);

  const update = (id: number, changes: Partial<Student>) =>
    setStudents((list) => list.map((s) => (s.id === id ? { ...s, ...changes } : s)));

  return { students, setStudents, update };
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
