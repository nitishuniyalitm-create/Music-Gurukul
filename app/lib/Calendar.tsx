"use client";
import { useCallback, useEffect, useState } from "react";
import { INSTRUMENTS, type Student } from "./data";
import { supabase } from "./supabase";

type Class = { id: number; date: string; time: string; inst: string };
type Mark = { student_id: number; date: string; present: boolean };

const pad = (n: number) => String(n).padStart(2, "0");
const key = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;
const clock = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}:${pad(m)} ${h < 12 ? "AM" : "PM"}`;
};

/** me diya ho to student view (sirf dekhne ke liye), warna teacher view */
export default function Calendar({ students, me }: { students: Student[]; me?: Student }) {
  const [now] = useState(() => new Date());
  const [view, setView] = useState({ y: now.getFullYear(), m: now.getMonth() });
  const [date, setDate] = useState(key(now.getFullYear(), now.getMonth(), now.getDate()));
  const [classes, setClasses] = useState<Class[]>([]);
  const [marks, setMarks] = useState<Mark[]>([]);
  const [time, setTime] = useState("17:00");
  const [inst, setInst] = useState("Guitar");
  const [weekly, setWeekly] = useState(false);

  const { y, m } = view;
  const days = new Date(y, m + 1, 0).getDate();
  const blanks = (new Date(y, m, 1).getDay() + 6) % 7;

  const load = useCallback(async () => {
    const from = key(y, m, 1), to = key(y, m, days);
    const [c, a] = await Promise.all([
      supabase().from("classes").select("*").gte("date", from).lte("date", to).order("time"),
      supabase().from("attendance").select("*").gte("date", from).lte("date", to),
    ]);
    const error = c.error || a.error;
    if (error) return alert("Calendar load nahi hua: " + error.message);
    setClasses(c.data as Class[]);
    setMarks(a.data as Mark[]);
  }, [y, m, days]);

  useEffect(() => { load(); }, [load]);

  const save = async (query: PromiseLike<{ error: { message: string } | null }>) => {
    const { error } = await query;
    if (error) alert("Save nahi hua: " + error.message);
    await load();
  };

  const addClass = () => {
    const start = Number(date.slice(8));
    const rows = [];
    for (let d = start; d <= (weekly ? days : start); d += 7) rows.push({ date: key(y, m, d), time, inst });
    save(supabase().from("classes").insert(rows));
  };

  const move = (step: number) => {
    const next = new Date(y, m + step, 1);
    setView({ y: next.getFullYear(), m: next.getMonth() });
    setDate(key(next.getFullYear(), next.getMonth(), 1));
  };

  const visible = me ? classes.filter((c) => c.inst === me.inst) : classes;
  const dayClasses = visible.filter((c) => c.date === date);
  const roster = students.filter((s) => dayClasses.some((c) => c.inst === s.inst));
  const mark = (studentId: number, on: string) => marks.find((a) => a.student_id === studentId && a.date === on);

  return (
    <div className="bg-white border rounded-3xl p-4 space-y-3 text-gray-900">
      <div className="flex justify-between items-center">
        <button aria-label="Pichhla mahina" onClick={() => move(-1)} className="px-4 py-2">◀</button>
        <h3 className="font-black">{new Date(y, m, 1).toLocaleString("en-IN", { month: "long", year: "numeric" })}</h3>
        <button aria-label="Agla mahina" onClick={() => move(1)} className="px-4 py-2">▶</button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-sm">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <p key={d} className="text-xs text-gray-500">{d}</p>)}
        {Array.from({ length: blanks }, (_, i) => <span key={`b${i}`} />)}
        {Array.from({ length: days }, (_, i) => {
          const d = key(y, m, i + 1);
          const has = visible.some((c) => c.date === d);
          const a = me && mark(me.id, d);
          const color = a ? (a.present ? "bg-green-200" : "bg-red-200") : has ? "bg-violet-200" : "bg-gray-50";
          return (
            <button key={d} onClick={() => setDate(d)} className={`py-2 rounded-xl font-bold ${color} ${date === d ? "ring-2 ring-violet-700" : ""}`}>
              {i + 1}
            </button>
          );
        })}
      </div>

      <p className="font-black">{date.split("-").reverse().join("-")}</p>
      {dayClasses.length === 0 && <p className="text-sm text-gray-500">Is din koi class nahi hai</p>}
      {dayClasses.map((c) => (
        <div key={c.id} className="flex justify-between bg-violet-50 rounded-xl p-3 text-sm font-bold">
          <span>{clock(c.time)} • {c.inst}</span>
          {!me && <button onClick={() => save(supabase().from("classes").delete().eq("id", c.id))} className="text-red-600">Hatao</button>}
        </div>
      ))}
      {me && mark(me.id, date) && <p className="font-bold">{mark(me.id, date)?.present ? "Present ✅" : "Absent ❌"}</p>}

      {!me && (
        <>
          <div className="flex flex-wrap gap-2 items-center">
            <input aria-label="Time" type="time" value={time} onChange={(e) => setTime(e.target.value)} className="border rounded-xl px-3 py-2" />
            <select aria-label="Instrument" value={inst} onChange={(e) => setInst(e.target.value)} className="border rounded-xl px-3 py-2 bg-white">
              {INSTRUMENTS.map((i) => <option key={i.n}>{i.n}</option>)}
            </select>
            <label className="text-sm"><input type="checkbox" checked={weekly} onChange={(e) => setWeekly(e.target.checked)} /> Har hafte (is mahine)</label>
            <button onClick={addClass} disabled={!time} className="bg-violet-600 text-white px-4 py-2 rounded-xl font-bold">Class Add</button>
          </div>
          {roster.map((s) => (
            <div key={s.id} className="flex justify-between items-center border rounded-xl p-2">
              <span className="text-sm font-bold">{s.name}</span>
              <div className="flex gap-2">
                {[true, false].map((p) => (
                  <button key={String(p)} onClick={() => save(supabase().from("attendance").upsert({ student_id: s.id, date, present: p }))}
                    className={`px-3 py-2 rounded-full text-xs font-bold ${mark(s.id, date)?.present === p ? (p ? "bg-green-600 text-white" : "bg-red-500 text-white") : "bg-gray-100"}`}>
                    {p ? "Present" : "Absent"}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
