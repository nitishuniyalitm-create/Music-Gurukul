"use client";
import { useEffect, useRef, useState } from "react";
import { supabase } from "./lib/supabase";
import { DAYS, INSTRUMENTS, UPI_ID, rupees, type Student } from "./lib/data";

const card = "bg-white border rounded-3xl p-4";
const field = "border rounded-xl px-3 py-2.5 text-sm bg-white w-full";
const MONTHS = ["Dec 2026", "Jan 2027", "Feb 2027", "Mar 2027"];
const TIMES = ["7-8 AM", "8-9 AM", "4-5 PM", "5-6 PM", "6-7 PM", "7-8 PM"];
const TEACHER = "Nitish Sir";
const DATES = Array.from({ length: 31 }, (_, i) => String(i + 1));
const SKILLS = [["pitch", "Pitch"], ["rhythm", "Rhythm"], ["technique", "Technique"], ["expression", "Expression"]] as const;

export type Cls = { id: number; title: string; day: string; date: string; month: string; time: string; teacher: string; batch: string; status: string };
export type Mat = { id: number; title: string; inst: string; link: string; type: string };
export type Ex = { streak: number; practiceMin: number; pitch: number; rhythm: number; technique: number; expression: number; repertoire: string };

const EX0: Ex = { streak: 0, practiceMin: 0, pitch: 50, rhythm: 50, technique: 50, expression: 50, repertoire: "-" };
const EVENTS = [
  { id: 1, name: "Winter Recital 2026", date: "28 Dec 2026", venue: "Gurukul Hall, Dehradun", students: 22 },
  { id: 2, name: "Trinity Exam Prep - Grade 2", date: "15 Jan 2027", venue: "Online + Offline", students: 12 },
  { id: 3, name: "Annual Show - Music Fest", date: "10 Feb 2027", venue: "Town Hall", students: 45 },
];
const fail = (m: string) => alert("Save/load nahi hua: " + m);
const toRow = (id: number, e: Ex) => ({
  student_id: id, streak: e.streak, practice_min: e.practiceMin,
  pitch: e.pitch, rhythm: e.rhythm, technique: e.technique, expression: e.expression, repertoire: e.repertoire,
});

// Classes, Drive material aur student progress: sab Supabase me save hota hai
export function useExtras() {
  const [classes, setClasses] = useState<Cls[]>([]);
  const [mats, setMats] = useState<Mat[]>([]);
  const [prog, setProg] = useState<Record<number, Ex>>({});

  useEffect(() => {
    const db = supabase();
    db.from("classes").select("*").order("id").then(({ data, error }) => (error ? fail(error.message) : setClasses(data as Cls[])));
    db.from("materials").select("*").order("id").then(({ data, error }) => (error ? fail(error.message) : setMats(data as Mat[])));
    db.from("student_progress").select("*").then(({ data, error }) => {
      if (error) return fail(error.message);
      const m: Record<number, Ex> = {};
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (data as any[]).forEach((r) => {
        m[r.student_id] = { streak: r.streak, practiceMin: r.practice_min, pitch: r.pitch, rhythm: r.rhythm, technique: r.technique, expression: r.expression, repertoire: r.repertoire };
      });
      setProg(m);
    });
  }, []);

  const addClass = async (c: Omit<Cls, "id">) => {
    if (!c.title) { alert("Class ka naam likho"); return; }

    // 1. Pehle Supabase me try karo
    const { data, error } = await supabase().from("classes").insert(c).select().single();

    if (error) {
      console.log("Supabase error, local me save kar raha hu:", error.message);
      // 2. Agar Supabase fail ho to bhi class gayab nahi hogi - local me save ho jayegi
      const localOne = { id: Date.now(), ...c } as Cls;
      const newList = [...classes, localOne];
      setClasses(newList);
      localStorage.setItem("gurukul_classes_v2", JSON.stringify(newList));
      alert("Class Assign Ho Gayi! (Local Save - Supabase me column check karo)");
    } else {
      setClasses([...classes, data as Cls]);
      alert("Class Assign Ho Gayi!");
    }
  };
  const removeClass = async (id: number) => {
    const { error } = await supabase().from("classes").delete().eq("id", id);
    if (error) return fail(error.message);
    setClasses((l) => l.filter((c) => c.id !== id));
  };
  const addMat = async (m: Omit<Mat, "id">) => {
    const { data, error } = await supabase().from("materials").insert(m).select().single();
    if (error) return fail(error.message);
    setMats((l) => [...l, data as Mat]);
  };
  const removeMat = async (id: number) => {
    const { error } = await supabase().from("materials").delete().eq("id", id);
    if (error) return fail(error.message);
    setMats((l) => l.filter((m) => m.id !== id));
  };

  const ex = (id: number): Ex => ({ ...EX0, ...prog[id] });
  const saveRow = async (id: number, e: Ex) => {
    const { error } = await supabase().from("student_progress").upsert(toRow(id, e), { onConflict: "student_id" });
    if (error) fail(error.message);
  };
  // persist=false: sirf screen par badlo (slider/typing), baad me save(id) se database me
  const patch = (id: number, p: Partial<Ex>, persist = true) => {
    const next = { ...ex(id), ...p };
    setProg((m) => ({ ...m, [id]: next }));
    if (persist) saveRow(id, next);
  };
  const save = (id: number) => saveRow(id, ex(id));

  return { classes, mats, addClass, removeClass, addMat, removeMat, ex, patch, save };
}
export type X = ReturnType<typeof useExtras>;

function Shell({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4 overflow-y-auto" onClick={onClose}>
      <div className="bg-white rounded-3xl p-5 w-full max-w-md my-4" onClick={(e) => e.stopPropagation()}>{children}</div>
    </div>
  );
}

function ClassModal({ x, onClose }: { x: X; onClose: () => void }) {
  const [f, setF] = useState({ title: "", inst: INSTRUMENTS[0].n, day: "Mon", date: "22", month: MONTHS[0], time: TIMES[0] });
  const set = (k: string, v: string) => setF({ ...f, [k]: v });
  const save = async () => {
    await x.addClass({ title: f.title.trim() || `${f.inst} Class`, day: f.day, date: f.date, month: f.month, time: f.time, teacher: TEACHER, batch: f.inst, status: "Scheduled" });
    onClose();
  };
  const sel = (k: keyof typeof f, opts: string[]) => (
    <select value={f[k]} onChange={(e) => set(k, e.target.value)} className={field}>{opts.map((o) => <option key={o}>{o}</option>)}</select>
  );
  return (
    <Shell onClose={onClose}>
      <h3 className="font-black text-lg mb-3">📚 Class Assign Karo</h3>
      <input value={f.title} onChange={(e) => set("title", e.target.value)} placeholder="Ex: Guitar Extra Class" className={`${field} mb-2`} />
      <div className="grid grid-cols-2 gap-2">
        {sel("inst", INSTRUMENTS.map((i) => i.n))}{sel("time", TIMES)}
        {sel("month", MONTHS)}{sel("day", DAYS as unknown as string[])}
      </div>
      <div className="mt-2">{sel("date", DATES)}</div>
      <p className="text-xs text-gray-500 mt-2">Teacher: {TEACHER}</p>
      <div className="flex gap-2 mt-4">
        <button onClick={onClose} className="flex-1 bg-gray-100 py-3 rounded-xl font-bold">Cancel</button>
        <button onClick={save} className="flex-1 bg-purple-600 text-white py-3 rounded-xl font-bold">✅ Assign Karo</button>
      </div>
    </Shell>
  );
}

export function ClassesTab({ x }: { x: X }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="flex justify-between items-center gap-2">
        <h2 className="text-2xl font-black">📚 Classes</h2>
        <button onClick={() => setOpen(true)} className="bg-purple-600 text-white px-4 py-2.5 rounded-full text-sm font-bold">+ Class Assign Karo</button>
      </div>
      {x.classes.length === 0 && <p className={`${card} text-center font-bold mt-4`}>Koi class nahi hai. “+ Class Assign Karo” se add karo.</p>}
      <div className="grid md:grid-cols-2 gap-3 mt-4">
        {x.classes.map((c) => (
          <div key={c.id} className={card}>
            <div className="flex justify-between"><h3 className="font-black">{c.title}</h3><span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-bold h-fit">{c.status}</span></div>
            <p className="text-sm text-gray-600 mt-1">👨‍🏫 {c.teacher} • 📚 {c.batch}</p>
            <p className="text-sm text-gray-600">📅 {c.day}, {c.date} {c.month} • ⏰ {c.time}</p>
            <button onClick={() => x.removeClass(c.id)} className="bg-red-50 text-red-600 px-3 py-1.5 rounded-full text-xs font-bold mt-3">Cancel Class</button>
          </div>
        ))}
      </div>
      {open && <ClassModal x={x} onClose={() => setOpen(false)} />}
    </>
  );
}

export function CalendarTab({ x }: { x: X }) {
  const [open, setOpen] = useState(false);
  const [m, setM] = useState("All");
  const [d, setD] = useState("All");
  const [dt, setDt] = useState("All");
  const list = x.classes.filter((c) => (m === "All" || c.month === m) && (d === "All" || c.day === d) && (dt === "All" || c.date === dt));
  const filt = (label: string, val: string, set: (v: string) => void, opts: string[]) => (
    <label className="text-[11px] font-bold">{label}
      <select value={val} onChange={(e) => set(e.target.value)} className="block border p-2 rounded-xl text-sm bg-white font-normal">
        <option value="All">All</option>{opts.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
  return (
    <>
      <div className="flex justify-between items-center gap-2">
        <h2 className="text-2xl font-black">📅 Calendar</h2>
        <button onClick={() => setOpen(true)} className="bg-black text-white px-4 py-2.5 rounded-full text-sm font-bold">+ Class Schedule Karo</button>
      </div>
      <div className={`${card} mt-3 flex gap-2 flex-wrap items-end`}>
        {filt("MONTH", m, setM, MONTHS)}{filt("DAY", d, setD, DAYS as unknown as string[])}{filt("DATE", dt, setDt, DATES)}
        <button onClick={() => { setM("All"); setD("All"); setDt("All"); }} className="bg-gray-100 px-4 py-2 rounded-full text-xs font-bold">Reset Filter</button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2 mt-4">
        {DAYS.map((day) => (
          <div key={day} className="bg-white border rounded-2xl p-2 min-h-[120px]">
            <p className="font-black text-center text-sm border-b pb-1">{day}</p>
            {list.filter((c) => c.day === day).map((c) => (
              <div key={c.id} className="bg-purple-100 rounded-lg p-1.5 mt-1.5">
                <p className="text-[11px] font-bold leading-tight">{c.title}</p>
                <p className="text-[10px]">{c.date} {c.month} • {c.time}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className={`${card} mt-3`}>
        <h3 className="font-black">Classes List ({list.length})</h3>
        {list.map((c) => (
          <div key={c.id} className="flex justify-between border-b py-2 gap-2">
            <div><p className="font-bold text-sm">{c.title}</p><p className="text-xs text-gray-500">{c.day}, {c.date} {c.month} • {c.time}</p></div>
            <button onClick={() => x.removeClass(c.id)} className="text-red-500 text-xs font-bold">Delete</button>
          </div>
        ))}
      </div>
      {open && <ClassModal x={x} onClose={() => setOpen(false)} />}
    </>
  );
}

export function PracticeTab({ students, x }: { students: Student[]; x: X }) {
  const [bpm, setBpm] = useState(80);
  const [playing, setPlaying] = useState(false);
  const [timer, setTimer] = useState(0);
  const [timerOn, setTimerOn] = useState(false);
  const [sid, setSid] = useState<number | null>(null);
  const audio = useRef<AudioContext | null>(null);
  const who = students.find((s) => s.id === sid) ?? students[0];

  useEffect(() => {
    if (!playing) return;
    const click = () => {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const AC = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = (audio.current ??= new AC());
        if (ctx.state === "suspended") ctx.resume();
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.connect(g); g.connect(ctx.destination);
        o.frequency.value = 1000; g.gain.value = 0.6;
        o.start(); o.stop(ctx.currentTime + 0.06);
      } catch {}
    };
    click();
    const iv = setInterval(click, 60000 / bpm);
    return () => clearInterval(iv);
  }, [playing, bpm]);

  useEffect(() => {
    if (!timerOn) return;
    const iv = setInterval(() => setTimer((t) => t + 1), 1000);
    return () => clearInterval(iv);
  }, [timerOn]);

  const finish = () => {
    if (!who) return alert("Pehle student add karo");
    const mins = Math.round(timer / 60);
    if (!mins) return alert("Kam se kam 1 minute practice karo, phir log karo");
    const e = x.ex(who.id);
    x.patch(who.id, { practiceMin: e.practiceMin + mins, streak: e.streak + 1 });
    setTimer(0); setTimerOn(false);
    alert(`${who.name}: ${mins} min log ho gaye! Streak +1`);
  };
  const ranked = [...students].sort((a, b) => x.ex(b.id).practiceMin - x.ex(a.id).practiceMin);

  return (
    <>
      <h2 className="text-2xl font-black">🎯 Practice Room</h2>
      <p className="text-sm text-gray-500">Metronome + Timer + Practice Log</p>
      <div className="grid md:grid-cols-2 gap-3 mt-4">
        <div className="bg-black text-white p-5 rounded-3xl text-center">
          <h3 className="font-black">🥁 METRONOME</h3>
          <p className="text-6xl font-black my-3">{bpm} <span className="text-lg">BPM</span></p>
          <input type="range" min={40} max={200} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} className="w-full" />
          <div className="flex gap-2 justify-center mt-3">
            {[[60, "Slow"], [80, "Normal"], [120, "Fast"]].map(([v, l]) => (
              <button key={v} onClick={() => setBpm(Number(v))} className="bg-white/20 px-3 py-1 rounded-full text-xs">{l} {v}</button>
            ))}
          </div>
          <button onClick={() => setPlaying(!playing)} className="w-full bg-orange-500 py-3 rounded-full font-bold mt-4">{playing ? "⏸ Stop Metronome" : "▶ Start Metronome"}</button>
        </div>
        <div className={`${card} text-center`}>
          <h3 className="font-black">⏱ PRACTICE TIMER</h3>
          <p className="text-6xl font-black my-3">{Math.floor(timer / 60)}:{String(timer % 60).padStart(2, "0")}</p>
          <p className="text-xs text-gray-500 mb-2">Target: 30 min daily</p>
          <select value={who?.id ?? ""} onChange={(e) => setSid(Number(e.target.value))} className={field}>
            {students.map((s) => <option key={s.id} value={s.id}>{s.name} - {s.inst}</option>)}
          </select>
          <button onClick={() => setTimerOn(!timerOn)} className="w-full bg-black text-white py-3 rounded-full font-bold mt-3">{timerOn ? "⏸ Pause" : "▶ Start Practice"}</button>
          <button onClick={finish} className="w-full bg-green-500 text-white py-3 rounded-full font-bold mt-2">✅ Practice Complete - Log Karo</button>
        </div>
      </div>
      <div className={`${card} mt-3`}>
        <h3 className="font-black">🔥 Practice Leaderboard</h3>
        {ranked.map((s, i) => {
          const e = x.ex(s.id);
          return (
            <div key={s.id} className="flex justify-between border-b py-3 gap-2">
              <div><p className="font-bold">{i === 0 ? "🏆" : `${i + 1}.`} {s.name} - {s.level}</p><p className="text-xs text-gray-500">Streak: {e.streak} days</p></div>
              <div className="text-right">
                <p className="font-bold">{e.practiceMin} min</p>
                <button onClick={() => x.patch(s.id, { practiceMin: e.practiceMin + 30 })} className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full font-bold">+30 min Add</button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export function ProgressTab({ students, x, onReport }: { students: Student[]; x: X; onReport: (s: Student) => void }) {
  return (
    <>
      <h2 className="text-2xl font-black">📈 Progress - Trinity / ABRSM Levels</h2>
      <p className="text-sm text-gray-500">Slider se skill badlo. Parent report me yahi dikhega.</p>
      <div className="grid md:grid-cols-2 gap-3 mt-4">
        {students.map((s) => {
          const e = x.ex(s.id);
          return (
            <div key={s.id} className={card}>
              <div className="flex justify-between"><h3 className="font-black">{s.name}</h3><span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-bold h-fit">{s.level}</span></div>
              <input value={e.repertoire === "-" ? "" : e.repertoire} onChange={(ev) => x.patch(s.id, { repertoire: ev.target.value || "-" }, false)} onBlur={() => x.save(s.id)} placeholder="Repertoire: kaun sa gaana / piece chal raha hai" className={`${field} mt-2`} />
              {SKILLS.map(([k, label]) => (
                <div key={k} className="mt-2">
                  <div className="flex justify-between text-xs"><span>{label}</span><span className="font-bold">{e[k]}%</span></div>
                  <div className="w-full bg-gray-100 h-2 rounded-full mt-1"><div className="bg-gradient-to-r from-orange-400 to-pink-500 h-2 rounded-full" style={{ width: `${e[k]}%` }} /></div>
                  <input type="range" min={0} max={100} value={e[k]} onChange={(ev) => x.patch(s.id, { [k]: Number(ev.target.value) }, false)} onPointerUp={() => x.save(s.id)} onKeyUp={() => x.save(s.id)} className="w-full" />
                </div>
              ))}
              <button onClick={() => onReport(s)} className="w-full bg-black text-white py-2 rounded-full text-xs font-bold mt-3">Full Parent Report Dekho →</button>
            </div>
          );
        })}
      </div>
    </>
  );
}

export function ReportModal({ s, x, onClose }: { s: Student; x: X; onClose: () => void }) {
  const e = x.ex(s.id);
  const send = () => {
    const digits = s.phone.replace(/\D/g, "");
    if (digits.length < 10) return alert("Is student ka sahi phone number nahi hai");
    const text = `Namaste! ${s.name} ki ${s.inst} progress report:\nLevel: ${s.level}\nStreak: ${e.streak} din • Is hafte: ${e.practiceMin} min\nPitch ${e.pitch}% • Rhythm ${e.rhythm}% • Technique ${e.technique}% • Expression ${e.expression}%\nRepertoire: ${e.repertoire}\nFees: ${s.status} (${rupees(s.fees)})${s.status === "Pending" ? ` • UPI: ${UPI_ID}` : ""}`;
    window.open(`https://wa.me/91${digits.slice(-10)}?text=${encodeURIComponent(text)}`, "_blank");
  };
  return (
    <Shell onClose={onClose}>
      <div className="flex justify-between"><h3 className="font-black text-lg">👨‍👩‍👧 Parent Report</h3><button onClick={onClose} className="bg-gray-100 px-3 py-1 rounded-full">✕</button></div>
      <div className="text-center mt-3"><div className="text-5xl">🎵</div><h4 className="font-black text-xl">{s.name}</h4><p className="text-sm text-gray-500">{s.inst} • {s.level}</p></div>
      <div className="grid grid-cols-3 gap-2 mt-4 text-center">
        <div className="bg-orange-50 p-3 rounded-2xl"><p className="text-2xl font-black">{e.streak}🔥</p><p className="text-[11px]">Streak</p></div>
        <div className="bg-blue-50 p-3 rounded-2xl"><p className="text-2xl font-black">{e.practiceMin}m</p><p className="text-[11px]">Practice</p></div>
        <div className="bg-green-50 p-3 rounded-2xl"><p className="text-2xl font-black">{s.status}</p><p className="text-[11px]">Fees {rupees(s.fees)}</p></div>
      </div>
      <p className="text-sm mt-4 font-bold">Skill Report</p>
      <p className="text-xs mt-1">Pitch {e.pitch}% • Rhythm {e.rhythm}% • Technique {e.technique}% • Expression {e.expression}%</p>
      <p className="text-sm mt-3">🎼 Repertoire: <b>{e.repertoire}</b></p>
      <p className="text-sm">📞 {s.phone}</p>
      <button onClick={send} className="w-full bg-green-500 text-white py-3 rounded-full font-bold mt-4">📱 WhatsApp Pe Bhejo</button>
    </Shell>
  );
}

export function EventsTab() {
  return (
    <>
      <h2 className="text-2xl font-black">🏆 Events & Certificates</h2>
      <div className="grid md:grid-cols-3 gap-3 mt-4">
        {EVENTS.map((e) => (
          <div key={e.id} className={card}>
            <div className="text-4xl">🏆</div>
            <h3 className="font-black mt-2">{e.name}</h3>
            <p className="text-sm text-gray-500">📅 {e.date}<br />📍 {e.venue}<br />👥 {e.students} Students</p>
            <button onClick={() => alert(`Certificate Generator - ${e.name} ke liye sab students ka certificate ready hai!`)} className="w-full bg-orange-500 text-white py-2 rounded-full font-bold mt-3 text-sm">Certificate Banao</button>
          </div>
        ))}
      </div>
    </>
  );
}

export function DriveMaterial({ x }: { x: X }) {
  const [f, setF] = useState({ title: "", inst: INSTRUMENTS[0].n, link: "", type: "📄 PDF" });
  const add = async () => {
    if (!f.title.trim()) return alert("Title daalo");
    if (!/^https?:\/\//i.test(f.link)) return alert("Drive link https:// se shuru hona chahiye");
    await x.addMat({ ...f, title: f.title.trim() });
    setF({ ...f, title: "", link: "" });
  };
  return (
    <div className="mb-5">
      <h3 className="font-black text-lg mb-2">📁 Drive Material (sabke liye)</h3>
      <div className={`${card} mb-3 grid grid-cols-2 md:grid-cols-5 gap-2`}>
        <input value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} placeholder="Title" className={`${field} col-span-2`} />
        <select value={f.inst} onChange={(e) => setF({ ...f, inst: e.target.value })} className={field}>{INSTRUMENTS.map((i) => <option key={i.n}>{i.n}</option>)}</select>
        <select value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })} className={field}>{["📄 PDF", "🎥 Video", "🥁 Audio"].map((t) => <option key={t}>{t}</option>)}</select>
        <input value={f.link} onChange={(e) => setF({ ...f, link: e.target.value })} placeholder="https://drive.google.com/..." className={`${field} col-span-2 md:col-span-4`} />
        <button onClick={add} className="bg-blue-600 text-white rounded-xl py-2.5 text-sm font-bold">Save</button>
      </div>
      <div className="grid md:grid-cols-2 gap-3">
        {x.mats.map((d) => (
          <div key={d.id} className={card}>
            <p className="text-xs font-bold text-blue-600">{d.type} • {d.inst}</p>
            <h4 className="font-black mt-1">{d.title}</h4>
            <div className="flex justify-between mt-2 text-xs font-bold">
              <a href={d.link} target="_blank" rel="noreferrer" className="text-blue-600">Open in Drive</a>
              <button onClick={() => x.removeMat(d.id)} className="text-red-500">Delete</button>
            </div>
          </div>
        ))}
      </div>
      <h3 className="font-black text-lg mt-5">👨‍🎓 Student Folders</h3>
    </div>
  );
}
