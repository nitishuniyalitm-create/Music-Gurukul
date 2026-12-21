"use client";
import { useRef, useState } from "react";
import {
  DAYS, INSTRUMENTS, SYLLABUS, TIMETABLE, UPI_ID, rupees,
  useStudents, useToday, type Method, type Student,
} from "./lib/data";
import { Login, useAuth, type Role } from "./Auth";
import { CalendarTab, ClassesTab, DriveMaterial, EventsTab, PracticeTab, ProgressTab, ReportModal, useExtras } from "./Extra";


const TABS = [
  ["dashboard", "🏠 Dashboard"], ["students", "👨‍🎓 Students"], ["timetable", "🗓️ Time Table"],
  ["attendance", "✅ Attendance"], ["classes", "📚 Classes"], ["practice", "🎯 Practice Room"],
  ["progress", "📈 Progress"], ["calendar", "📅 Calendar"], ["drive", "📁 Drive"], ["events", "🏆 Events"],
  ["tutorials", "🎥 Tutorials"], ["notes", "📚 Notes"], ["fees", "💰 Fees"], ["studentview", "🎓 Student View"],
];
const VIDEOS = [
  { t: "Basic Chords - Part 1", inst: "Guitar", url: "https://drive.google.com" },
  { t: "Teen Taal - Full Lesson", inst: "Tabla", url: "https://drive.google.com" },
  { t: "Riyaaz - Morning Practice", inst: "Vocal", url: "https://drive.google.com" },
];
const LEVELS = ["Beginner", "Intermediate", "Advanced"];
const EMPTY = { name: "", phone: "", inst: "Guitar", level: "Beginner", fees: "", drive: "" };
const card = "bg-white border rounded-3xl p-4";
const field = "border rounded-xl px-3 py-2.5 text-sm bg-white w-full";
const info = (n: string) => INSTRUMENTS.find((i) => i.n === n) ?? INSTRUMENTS[0];
const total = (list: Student[]) => list.reduce((sum, s) => sum + s.fees, 0);

// Excel/CSV ke column names flexible hain (Name / Naam / Student Name, Phone / Mobile, ...)
const pick = (row: Record<string, unknown>, keys: string[]) => {
  for (const k of Object.keys(row)) {
    if (keys.includes(k.toLowerCase().replace(/[^a-z]/g, ""))) return String(row[k] ?? "").trim();
  }
  return "";
};

function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} className={`px-4 py-2 rounded-full text-sm font-bold border whitespace-nowrap ${active ? "bg-black text-white" : "bg-white"}`}>
      {children}
    </button>
  );
}

function Badge({ s }: { s: Student }) {
  const paid = s.status === "Paid";
  return (
    <span className={`text-xs font-bold px-2 py-1 rounded-full h-fit ${paid ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
      {paid ? `Paid • ${s.method}` : "Pending"}
    </span>
  );
}

function Field({ label, className = "", children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <label className={`block text-xs font-bold ${className}`}>
      <span className="block mb-1">{label}</span>
      {children}
    </label>
  );
}

// Student ko jo dikhta hai (teacher "Student View" tab me wahi dekhta hai)
function StudentPanel({ s, date }: { s: Student; date: string }) {
  const i = info(s.inst);
  const classes = TIMETABLE.filter((t) => t.inst === s.inst);
  const syllabus = (SYLLABUS as Record<string, string[]>)[s.inst] ?? [];
  const lvl = Math.max(0, LEVELS.indexOf(s.level));
  return (
    <div className="max-w-xl mx-auto">
      <div className={`bg-gradient-to-br ${i.c} text-white rounded-3xl p-5 flex items-center gap-4`}>
        <div className="text-6xl">{i.e}</div>
        <div>
          <h2 className="text-2xl font-black">Namaste {s.name.split(" ")[0]}! 🙏</h2>
          <p className="text-sm opacity-90">{date}</p>
          <p className="text-sm font-bold">{s.inst} • {s.level}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 my-3 text-center">
        <div className={card}><p className="text-xs text-gray-500">Fees</p><p className={`font-black ${s.status === "Paid" ? "text-green-600" : "text-red-500"}`}>{s.status}</p></div>
        <div className={card}><p className="text-xs text-gray-500">Aaj</p><p className="font-black">{s.present ? "Present ✅" : "Absent"}</p></div>
        <div className={card}><p className="text-xs text-gray-500">Classes/week</p><p className="font-black">{classes.length}</p></div>
      </div>

      <div className={`${card} mb-3`}>
        <h3 className="font-black">💰 Fees: {rupees(s.fees)}</h3>
        {s.status === "Paid" ? (
          <p className="text-green-600 font-bold text-sm">Paid via {s.method} ✅</p>
        ) : (
          <p className="text-sm text-gray-600">Pending • UPI: <b>{UPI_ID}</b></p>
        )}
      </div>

      <div className={`${card} mb-3`}>
        <h3 className="font-black mb-1">🗓️ Meri Classes</h3>
        {classes.length === 0 ? <p className="text-sm text-gray-500">Abhi koi class assign nahi hai</p> :
          classes.map((t) => <p key={t.day + t.time} className="text-sm">{t.day} • {t.time} • {t.batch}</p>)}
      </div>

      <div className={`${card} mb-3`}>
        <h3 className="font-black mb-1">📚 Syllabus</h3>
        {syllabus.map((x, n) => (
          <p key={x} className={`text-sm ${n === lvl ? "font-black text-violet-700" : n < lvl ? "text-gray-400 line-through" : ""}`}>
            Level {n + 1}: {x} {n < lvl ? "✅" : n === lvl ? "👈 abhi yahan" : ""}
          </p>
        ))}
      </div>

      <a href={s.drive} target="_blank" rel="noreferrer" className="block text-center bg-violet-600 text-white py-3 rounded-full font-bold">📁 Mera Drive Folder</a>
    </div>
  );
}

function Dashboard({ role, onLogout }: { role: Role; onLogout: () => void }) {
  const { students, add, addMany, update, remove } = useStudents();
  const today = useToday();
  const x = useExtras();
  const [report, setReport] = useState<Student | null>(null);
  const [tab, setTab] = useState(role === "admin" ? "dashboard" : "studentview");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [pickedDay, setDay] = useState("");
  const [payId, setPayId] = useState<number | null>(null);
  const [modal, setModal] = useState<null | "new" | number>(null);
  const [form, setForm] = useState(EMPTY);
  const [viewId, setViewId] = useState<number | null>(null);

  const isAdmin = role === "admin";
  const day = pickedDay || today.day || "Mon";
  const todayClasses = TIMETABLE.filter((t) => t.day === today.day);
  // Classes table (Supabase) se aaj ki assigned classes
  const now = new Date();
  const todayDate = String(now.getDate());
  const todayMonth = `${now.toLocaleString("en-US", { month: "short" })} ${now.getFullYear()}`;
  const myClasses = x.classes.filter((c) => c.date === todayDate && c.month === todayMonth);
  // Purane regular batches (TIMETABLE) bhi dikhte rahen
  const myBatches = todayClasses;
  const paid = students.filter((s) => s.status === "Paid");
  const pending = students.filter((s) => s.status === "Pending");
  const paying = students.find((s) => s.id === payId);
  const viewing = students.find((s) => s.id === viewId) ?? students[0];
  const filtered = students.filter(
    (s) => (filter === "All" || s.inst === filter) && s.name.toLowerCase().includes(search.toLowerCase()),
  );

  const openAdd = () => { setForm(EMPTY); setModal("new"); };
  const openEdit = (s: Student) => {
    setForm({ name: s.name, phone: s.phone === "—" ? "" : s.phone, inst: s.inst, level: s.level, fees: String(s.fees), drive: s.drive });
    setModal(s.id);
  };
  const openView = (s: Student) => { setViewId(s.id); setTab("studentview"); };

  const saveStudent = async () => {
    const name = form.name.trim();
    const digits = form.phone.replace(/\D/g, "").slice(-10);
    const link = form.drive.trim();
    if (!name) return alert("Student ka naam daalo");
    // Sirf naam zaruri hai. Baaki sab baad me Edit se bhar sakte ho.
    const data = {
      name, phone: digits || "—", inst: form.inst, level: form.level,
      fees: Number(form.fees) || 1500,
      drive: link ? (/^https?:\/\//i.test(link) ? link : `https://${link}`) : "https://drive.google.com",
    };
    if (modal === "new") {
      setFilter("All"); setSearch("");
      if (!(await add({ ...data, email: "", status: "Pending", method: "-", present: false }))) return;
    } else if (typeof modal === "number") {
      update(modal, data);
    }
    setModal(null);
  };

  const fileRef = useRef<HTMLInputElement>(null);

  const importFile = async (file: File) => {
    try {
      const XLSX = await import("xlsx");
      const wb = XLSX.read(await file.arrayBuffer(), { type: "array" });
      const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(wb.Sheets[wb.SheetNames[0]], { defval: "" });
      const seen = new Set(students.map((s) => `${s.name.toLowerCase()}|${s.phone}`));
      const added: Omit<Student, "id">[] = [];
      let dup = 0, bad = 0;
      rows.forEach((r) => {
        const name = pick(r, ["name", "studentname", "naam"]);
        const rawInst = pick(r, ["instrument", "inst"]);
        const inst = rawInst ? INSTRUMENTS.find((i) => i.n.toLowerCase() === rawInst.toLowerCase())?.n : INSTRUMENTS[0].n;
        if (!name || !inst) { bad++; return; }
        const digits = pick(r, ["phone", "mobile", "phonenumber", "contact"]).replace(/\D/g, "").slice(-10);
        const phone = digits.length === 10 ? digits : "—";
        const key = `${name.toLowerCase()}|${phone}`;
        if (seen.has(key)) { dup++; return; }
        seen.add(key);
        const lvl = pick(r, ["level"]).toLowerCase();
        const drive = pick(r, ["drive", "drivelink", "link"]);
        added.push({
          name, phone, inst, email: pick(r, ["email", "emailid", "mail"]),
          level: LEVELS.find((l) => l.toLowerCase() === lvl) ?? "Beginner",
          fees: Number(pick(r, ["fees", "fee", "monthlyfees"]).replace(/[^\d.]/g, "")) || 1500,
          drive: /^https?:\/\//i.test(drive) ? drive : "https://drive.google.com",
          status: "Pending", method: "-", present: false,
        } as Omit<Student, "id">);
      });
      if (added.length && !(await addMany(added))) return;
      alert(`${added.length} student add hue` + (dup ? `\n${dup} pehle se the (skip)` : "") + (bad ? `\n${bad} rows galat the: naam ya instrument check karo (skip)` : ""));
    } catch {
      alert("File padh nahi paye. .xlsx, .xls ya .csv file chuno.");
    }
  };

  const downloadTemplate = async () => {
    const XLSX = await import("xlsx");
    const ws = XLSX.utils.aoa_to_sheet([
      ["Name", "Phone", "Instrument", "Level", "Fees", "Drive Link"],
      ["Aarav Sharma", "9876543210", "Guitar", "Beginner", 1500, "https://drive.google.com"],
    ]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Students");
    XLSX.writeFile(wb, "students-template.xlsx");
  };

  const pay = (method: Method) => {
    if (payId !== null) update(payId, { status: "Paid", method });
    setPayId(null);
  };

  const copyUpi = () =>
    navigator.clipboard.writeText(UPI_ID).then(
      () => alert("UPI ID copy ho gayi!"),
      () => alert(`Copy nahi hua. UPI ID: ${UPI_ID}`),
    );

  const remind = (s: Student) => {
    const digits = s.phone.replace(/\D/g, "");
    if (digits.length < 10) return alert("Is student ka sahi phone number nahi hai");
    const text = `Namaste ${s.name}, aapki ${s.inst} class ki fees ${rupees(s.fees)} pending hai. UPI: ${UPI_ID}`;
    window.open(`https://wa.me/91${digits.slice(-10)}?text=${encodeURIComponent(text)}`, "_blank");
  };

  const classList = (list: typeof TIMETABLE) =>
    list.length === 0 ? (
      <p className={`${card} text-center font-bold`}>Is din koi class nahi hai 🎉</p>
    ) : (
      list.map((t) => (
        <div key={t.day + t.time} className={`${card} mb-2`}>
          <p className="font-bold">{info(t.inst).e} {t.inst} - {t.batch}</p>
          <p className="text-xs text-gray-500">{t.day} • {t.time} • {t.count} Students</p>
        </div>
      ))
    );

  const tabs = isAdmin ? TABS : TABS.filter(([id]) => id === "studentview");

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-pink-50 to-blue-50 text-gray-900">
      <header className="bg-white/90 sticky top-0 z-20 border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center gap-2">
          <div>
            <h1 className="font-black text-xl text-violet-700">🎵 Music Gurukul</h1>
            <p className="text-xs text-gray-500">{isAdmin ? "Teacher Dashboard • Nitish Sir 🎶" : "Student Dashboard"}</p>
          </div>
          <div className="flex gap-2 mr-12 items-center">
            {isAdmin && (
              <>
                <button onClick={() => { setViewId(null); setTab("studentview"); }} className="bg-white border px-3 py-2 rounded-full text-sm font-bold">🎓 Student View</button>
                <button onClick={openAdd} className="bg-violet-600 text-white px-3 py-2 rounded-full text-sm font-bold">+ Add</button>
              </>
            )}
            <button onClick={onLogout} className="bg-white border px-3 py-2 rounded-full text-sm font-bold">Logout</button>
          </div>
        </div>
        <nav className="max-w-7xl mx-auto px-4 pb-3 flex gap-2 overflow-x-auto">
          {tabs.map(([id, label]) => <Pill key={id} active={tab === id} onClick={() => setTab(id)}>{label}</Pill>)}
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-5">
        {tab === "dashboard" && (
          <>
            <h2 className="text-3xl font-black">Namaste Sir! 🙏</h2>
            <p className="text-gray-600 text-sm">{today.date} • Aapki classes ready hain</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 my-4">
              {[
                ["Total Students", students.length, "from-violet-500 to-purple-600"],
                ["Today Present", students.filter((s) => s.present).length, "from-green-500 to-emerald-600"],
                ["Fees Collected", rupees(total(paid)), "from-orange-400 to-pink-500"],
                ["Fees Pending", rupees(total(pending)), "from-blue-500 to-cyan-500"],
              ].map(([label, value, color]) => (
                <div key={label} className={`bg-gradient-to-br ${color} text-white p-4 rounded-3xl`}>
                  <p className="text-xs opacity-80">{label}</p>
                  <p className="text-3xl font-black">{value}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 lg:grid-cols-6 gap-3 mb-5">
              {INSTRUMENTS.map((i) => (
                <button key={i.n} onClick={() => { setFilter(i.n); setTab("students"); }} className={`bg-gradient-to-br ${i.c} text-white rounded-3xl p-3 text-left`}>
                  <p className="text-2xl">{i.e}</p>
                  <p className="font-bold text-sm">{i.n}</p>
                  <p className="text-xs">{students.filter((s) => s.inst === i.n).length} Students</p>
                </button>
              ))}
            </div>
            <div className="grid lg:grid-cols-2 gap-4">
              <section>
                <h3 className="font-black mb-3">🗓️ Aaj Ka Time Table</h3>
                {/* NAYA - Ab Dashboard Classes Table se chalega */}
                <div className="mt-2 flex flex-col gap-2">
                  {myClasses.length === 0 && (
                    <p className="text-sm text-gray-500 p-3 text-center">Aaj koi class assign nahi hai. Classes Tab se assign karo, yahan aa jayegi.</p>
                  )}
                  {myClasses.map((c) => (
                    <div key={c.id} className="flex justify-between border rounded-2xl p-3">
                      <div>
                        <p className="font-bold">{c.time} - {c.title}</p>
                        <p className="text-xs text-gray-500">{c.teacher} • {c.batch} • {c.day}, {c.date} {c.month}</p>
                      </div>
                      <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs font-bold h-fit">{c.status}</span>
                    </div>
                  ))}
                </div>

                {/* Neeche ye bhi add karo - taaki purane Batches bhi dikhte rahen */}
                <p className="text-xs font-bold mt-4 mb-1 text-gray-500">REGULAR BATCHES</p>
                <div className="flex flex-col gap-2">
                  {myBatches.length === 0 && (
                    <p className="text-sm text-gray-500 p-3 text-center">Aaj koi regular batch nahi hai 🎉</p>
                  )}
                  {myBatches.map((b) => (
                    <div key={b.day + b.time + b.batch} className="flex justify-between border rounded-2xl p-3 bg-gray-50">
                      <div>
                        <p className="font-bold">{b.time} - {info(b.inst).e} {b.inst} - {b.batch}</p>
                        <p className="text-xs text-gray-500">Nitish Sir • {b.day}</p>
                      </div>
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-bold h-fit">{b.count} Students</span>
                    </div>
                  ))}
                </div>
              </section>
              <section>
                <h3 className="font-black mb-3">💰 Fees Pending</h3>
                {pending.map((s) => (
                  <div key={s.id} className={`${card} mb-2 flex justify-between items-center`}>
                    <p className="font-bold text-sm">{s.name} • {rupees(s.fees)}</p>
                    <button onClick={() => setPayId(s.id)} className="bg-green-600 text-white text-xs px-3 py-2 rounded-full font-bold">Collect</button>
                  </div>
                ))}
              </section>
            </div>
          </>
        )}

        {tab === "students" && (
          <>
            <div className="flex gap-2 mb-3">
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔍 Student search karo" className={field} />
              <button onClick={openAdd} className="bg-black text-white rounded-xl px-4 text-sm font-bold whitespace-nowrap">+ New Student</button>
            </div>
            <div className="flex gap-2 mb-3 flex-wrap items-center">
              <input ref={fileRef} type="file" accept=".xlsx,.xls,.csv" className="hidden"
                onChange={(e) => { const f = e.target.files?.[0]; if (f) importFile(f); e.target.value = ""; }} />
              <button onClick={() => fileRef.current?.click()} className="bg-green-600 text-white rounded-xl px-4 py-2 text-sm font-bold">📊 Excel se Upload</button>
              <button onClick={downloadTemplate} className="bg-gray-100 rounded-xl px-4 py-2 text-sm font-bold">⬇ Template</button>
              <span className="text-xs text-gray-500">Columns: Name, Phone, Instrument, Level, Fees, Drive Link</span>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-3">
              {["All", ...INSTRUMENTS.map((i) => i.n)].map((f) => <Pill key={f} active={filter === f} onClick={() => setFilter(f)}>{f}</Pill>)}
            </div>
            {filtered.length === 0 && <p className={`${card} text-center font-bold`}>Koi student nahi mila. “+ New Student” se add karo.</p>}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
              {filtered.map((s) => (
                <div key={s.id} className={card}>
                  <div className="flex justify-between">
                    <h3 className="font-bold">{info(s.inst).e} {s.name}</h3>
                    <Badge s={s} />
                  </div>
                  <p className="text-xs text-gray-500">📞 {s.phone} • {s.inst} • {s.level} • {rupees(s.fees)}/month</p>
                  <div className="grid grid-cols-2 gap-2 mt-3">
                    <a href={s.drive} target="_blank" rel="noreferrer" className="text-center bg-violet-50 text-violet-700 py-2.5 rounded-xl text-xs font-bold">📁 Drive Link</a>
                    <button disabled={s.status === "Paid"} onClick={() => setPayId(s.id)} className="bg-black text-white py-2.5 rounded-xl text-xs font-bold disabled:opacity-40">
                      {s.status === "Paid" ? "Paid ✅" : "Collect Fees"}
                    </button>
                    <button onClick={() => openEdit(s)} className="bg-gray-100 py-2.5 rounded-xl text-xs font-bold">✏️ Edit</button>
                    <button onClick={() => openView(s)} className="bg-orange-500 text-white py-2.5 rounded-xl text-xs font-bold">🎓 Student View</button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === "drive" && (
          <>
            <h2 className="text-2xl font-black mb-3">Drive 📁</h2>
            <DriveMaterial x={x} />
            <p className="text-sm text-gray-600 mb-3">Har student ka Drive folder yahan se badlo. Link apne aap save hota hai.</p>
            <div className="grid md:grid-cols-2 gap-3">
              {INSTRUMENTS.map((i) => {
                const list = students.filter((s) => s.inst === i.n);
                return (
                  <div key={i.n} className={card}>
                    <h3 className="font-black mb-2">{i.e} {i.n} <span className="text-xs font-normal text-gray-500">• {list.length} Students</span></h3>
                    {list.length === 0 && <p className="text-sm text-gray-500">Is instrument me abhi koi student nahi</p>}
                    {list.map((s) => (
                      <div key={s.id} className="mb-2">
                        <p className="text-xs font-bold mb-1">{s.name}</p>
                        <div className="flex gap-2">
                          <input key={s.drive} defaultValue={s.drive} onBlur={(e) => { const v = e.target.value.trim(); if (v && v !== s.drive) update(s.id, { drive: v }); }} placeholder="https://drive.google.com/..." className={field} />
                          <a href={s.drive} target="_blank" rel="noreferrer" className="bg-violet-600 text-white px-3 rounded-xl text-sm font-bold flex items-center">Open</a>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </>
        )}

        {tab === "timetable" && (
          <>
            <div className="flex gap-2 overflow-x-auto pb-3">
              {DAYS.map((d) => <Pill key={d} active={day === d} onClick={() => setDay(d)}>{d}</Pill>)}
            </div>
            {classList(TIMETABLE.filter((t) => t.day === day))}
          </>
        )}

        {tab === "attendance" && (
          <>
            <h2 className="text-2xl font-black mb-3">Today’s Attendance ✅</h2>
            {students.map((s) => (
              <div key={s.id} className={`${card} mb-2 flex justify-between items-center gap-2`}>
                <p className="font-bold text-sm">{s.name} <span className="font-normal text-gray-500">• {s.inst}</span></p>
                <div className="flex gap-2">
                  <button onClick={() => update(s.id, { present: true })} className={`px-3 py-2 rounded-full text-xs font-bold ${s.present ? "bg-green-600 text-white" : "bg-gray-100"}`}>Present</button>
                  <button onClick={() => update(s.id, { present: false })} className={`px-3 py-2 rounded-full text-xs font-bold ${!s.present ? "bg-red-500 text-white" : "bg-gray-100"}`}>Absent</button>
                </div>
              </div>
            ))}
            <p className="text-center text-sm text-gray-600 mt-3">Attendance apne aap save hoti hai</p>
          </>
        )}

        {tab === "classes" && <ClassesTab x={x} />}
        <div className={tab === "practice" ? "" : "hidden"}><PracticeTab students={students} x={x} /></div>
        {tab === "progress" && <ProgressTab students={students} x={x} onReport={setReport} />}
        {tab === "calendar" && <CalendarTab x={x} />}
        {tab === "events" && <EventsTab />}

        {tab === "tutorials" && (
          <div className="grid md:grid-cols-3 gap-3">
            {VIDEOS.map((v) => (
              <a key={v.t} href={v.url} target="_blank" rel="noreferrer" className={card}>
                <div className={`bg-gradient-to-br ${info(v.inst).c} aspect-video rounded-2xl flex items-center justify-center text-5xl`}>{info(v.inst).e}</div>
                <h3 className="font-bold mt-2">{v.t}</h3>
                <p className="text-violet-600 text-sm font-bold">▶️ Open Drive Link</p>
              </a>
            ))}
          </div>
        )}

        {tab === "notes" && (
          <div className="grid md:grid-cols-2 gap-3">
            {Object.entries(SYLLABUS).map(([inst, levels]) => (
              <div key={inst} className={card}>
                <h3 className="font-black">{info(inst).e} {inst} Syllabus</h3>
                <ul className="text-sm mt-2 text-gray-600">{levels.map((x, i) => <li key={x}>Level {i + 1}: {x}</li>)}</ul>
                <a href="https://drive.google.com" target="_blank" rel="noreferrer" className="text-violet-600 font-bold text-sm mt-3 block">📁 Open Drive Folder</a>
              </div>
            ))}
          </div>
        )}

        {tab === "fees" && (
          <>
            <h2 className="text-2xl font-black">Fees - {today.month} 💰</h2>
            <p className="text-sm font-bold my-2">
              UPI: {rupees(total(paid.filter((s) => s.method === "UPI")))} • Cash: {rupees(total(paid.filter((s) => s.method === "Cash")))}
            </p>
            <div className="bg-violet-600 text-white rounded-3xl p-4 mb-3 flex justify-between items-center gap-2">
              <p className="font-black break-all">{UPI_ID}</p>
              <button onClick={copyUpi} className="bg-white text-violet-700 px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap">Copy UPI ID</button>
            </div>
            {students.map((s) => (
              <div key={s.id} className={`${card} mb-2 flex flex-wrap justify-between items-center gap-2`}>
                <p className="font-bold">{s.name} <span className="text-xs font-normal text-gray-500">{s.inst} • {rupees(s.fees)}</span></p>
                <div className="flex gap-2 items-center">
                  <Badge s={s} />
                  {s.status === "Paid" ? (
                    <button onClick={() => update(s.id, { status: "Pending", method: "-" })} className="bg-gray-100 px-3 py-2 rounded-full text-xs font-bold">Mark Pending</button>
                  ) : (
                    <>
                      <button onClick={() => setPayId(s.id)} className="bg-green-600 text-white px-3 py-2 rounded-full text-xs font-bold">Collect</button>
                      <button onClick={() => remind(s)} className="bg-green-50 text-green-700 px-3 py-2 rounded-full text-xs font-bold">WhatsApp</button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </>
        )}

        {tab === "studentview" && (
          viewing ? (
            <>
              {isAdmin && (
                <div className="max-w-xl mx-auto mb-3">
                  <Field label="Student chuno (demo: admin kisi ka bhi view dekh sakta hai)">
                    <select value={viewing.id} onChange={(e) => setViewId(Number(e.target.value))} className={field}>
                      {students.map((s) => <option key={s.id} value={s.id}>{s.name} - {s.inst}</option>)}
                    </select>
                  </Field>
                </div>
              )}
              <StudentPanel s={viewing} date={today.date} />
            </>
          ) : (
            <p className={`${card} text-center font-bold`}>{isAdmin ? "Abhi koi student nahi hai" : "Aapka email students list me nahi mila. Teacher se kaho ki wahi email add kare jisse aapne login kiya hai."}</p>
          )
        )}
      </main>

      {modal !== null && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-5 w-full max-w-md my-4">
            <h3 className="font-black text-lg mb-3">{modal === "new" ? "➕ Naya Student" : "✏️ Student Edit Karo"}</h3>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Naam *" className="col-span-2"><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Ex: Aarav Sharma" autoFocus onKeyDown={(e) => e.key === "Enter" && saveStudent()} className={field} /></Field>
              <Field label="Phone (baad me bhi daal sakte ho)" className="col-span-2"><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="9876543210" type="tel" className={field} /></Field>
              <Field label="Instrument">
                <select value={form.inst} onChange={(e) => setForm({ ...form, inst: e.target.value })} className={field}>
                  {INSTRUMENTS.map((i) => <option key={i.n}>{i.n}</option>)}
                </select>
              </Field>
              <Field label="Level">
                <select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })} className={field}>
                  {LEVELS.map((l) => <option key={l}>{l}</option>)}
                </select>
              </Field>
              <Field label="Monthly Fees ₹" className="col-span-2"><input value={form.fees} onChange={(e) => setForm({ ...form, fees: e.target.value })} placeholder="1500" type="number" className={field} /></Field>
              <Field label="Drive Link" className="col-span-2"><input value={form.drive} onChange={(e) => setForm({ ...form, drive: e.target.value })} placeholder="https://drive.google.com/..." className={field} /></Field>
            </div>
            <div className="flex gap-2 mt-4">
              {typeof modal === "number" && (
                <button onClick={async () => { if (confirm("Is student ko delete kar den?")) { await remove(modal); setModal(null); } }} className="bg-red-50 text-red-600 px-4 py-3 rounded-xl font-bold">🗑</button>
              )}
              <button onClick={() => setModal(null)} className="flex-1 bg-gray-100 py-3 rounded-xl font-bold">Cancel</button>
              <button onClick={saveStudent} className="flex-1 bg-black text-white py-3 rounded-xl font-bold">{modal === "new" ? "Add Student" : "Save"}</button>
            </div>
          </div>
        </div>
      )}

      {report && <ReportModal s={report} x={x} onClose={() => setReport(null)} />}

      {paying && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-5 w-full max-w-sm">
            <h3 className="font-black text-lg">Collect Fees - {paying.name}</h3>
            <p className="text-sm text-gray-500 mb-4">{rupees(paying.fees)} • {paying.inst}</p>
            <div className="grid grid-cols-2 gap-2 mb-2">
              <button onClick={() => pay("UPI")} className="border-2 border-violet-600 py-3 rounded-2xl font-bold">📱 UPI se mila</button>
              <button onClick={() => pay("Cash")} className="border-2 border-orange-500 py-3 rounded-2xl font-bold">💵 Cash mila</button>
            </div>
            <button onClick={() => setPayId(null)} className="w-full bg-gray-100 py-3 rounded-xl font-bold">Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Page() {
  const auth = useAuth();
  if (!auth.ready) return <p className="p-10 text-center font-bold">Loading...</p>;
  if (!auth.role) return <Login onLogin={auth.login} />;
  return <Dashboard role={auth.role} onLogout={auth.logout} />;
}