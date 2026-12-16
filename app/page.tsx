"use client";
import { useState } from "react";
import {
  DAYS, INSTRUMENTS, SYLLABUS, TIMETABLE, UPI_ID, rupees,
  useStudents, useToday, type Method, type Student,
} from "./lib/data";
import Gate from "./lib/Gate";

const TABS = [
  ["dashboard", "🏠 Dashboard"], ["students", "👨‍🎓 Students"], ["timetable", "🗓️ Time Table"],
  ["attendance", "✅ Attendance"], ["tutorials", "🎥 Tutorials"], ["notes", "📚 Notes"], ["fees", "💰 Fees"],
];
const VIDEOS = [
  { t: "Basic Chords - Part 1", inst: "Guitar", url: "https://drive.google.com" },
  { t: "Teen Taal - Full Lesson", inst: "Tabla", url: "https://drive.google.com" },
  { t: "Riyaaz - Morning Practice", inst: "Vocal", url: "https://drive.google.com" },
];
const EMPTY = { name: "", email: "", phone: "", inst: "Guitar", level: "Beginner", fees: "", drive: "" };
const card = "bg-white border rounded-3xl p-4";
const field = "border rounded-xl px-3 py-2.5 text-sm bg-white";
const info = (n: string) => INSTRUMENTS.find((i) => i.n === n) ?? INSTRUMENTS[0];
const total = (list: Student[]) => list.reduce((sum, s) => sum + s.fees, 0);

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

export default function Page() {
  return <Gate admin><TeacherPage /></Gate>;
}

function TeacherPage() {
  const { students, add, update, remove } = useStudents();
  const [editId, setEditId] = useState<number | null>(null);
  const [confirmId, setConfirmId] = useState<number | null>(null);
  const today = useToday();
  const [tab, setTab] = useState("dashboard");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [pickedDay, setDay] = useState("");
  const [payId, setPayId] = useState<number | null>(null);
  const [form, setForm] = useState(EMPTY);

  const day = pickedDay || today.day || "Mon";
  const todayClasses = TIMETABLE.filter((t) => t.day === today.day);
  const paid = students.filter((s) => s.status === "Paid");
  const pending = students.filter((s) => s.status === "Pending");
  const paying = students.find((s) => s.id === payId);
  const filtered = students.filter(
    (s) => (filter === "All" || s.inst === filter) && s.name.toLowerCase().includes(search.toLowerCase()),
  );

  const saveStudent = async () => {
    if (!form.name.trim()) return alert("Naam to daalo!");
    const details = {
      ...form, name: form.name.trim(), email: form.email.trim().toLowerCase(),
      fees: Number(form.fees) || 1500, drive: form.drive || "https://drive.google.com",
    };
    if (editId === null) await add({ ...details, status: "Pending", method: "-", present: false });
    else await update(editId, details);
    setEditId(null);
    setForm(EMPTY);
  };

  const startEdit = (s: Student) => {
    setEditId(s.id);
    setForm({ name: s.name, email: s.email, phone: s.phone, inst: s.inst, level: s.level, fees: String(s.fees), drive: s.drive });
    window.scrollTo(0, 0);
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-pink-50 to-blue-50 text-gray-900">
      <header className="bg-white/90 sticky top-0 z-20 border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center gap-2">
          <div>
            <h1 className="font-black text-xl text-violet-700">🎵 Music Gurukul</h1>
            <p className="text-xs text-gray-500">Teacher Dashboard • Nitish Sir 🎶</p>
          </div>
          <div className="flex gap-2">
            <a href="/Student" className="border px-3 py-2 rounded-full text-sm font-bold">Student View</a>
            <button onClick={() => setTab("students")} className="bg-violet-600 text-white px-3 py-2 rounded-full text-sm font-bold">+ Add</button>
          </div>
        </div>
        <nav className="max-w-7xl mx-auto px-4 pb-3 flex gap-2 overflow-x-auto">
          {TABS.map(([id, label]) => <Pill key={id} active={tab === id} onClick={() => setTab(id)}>{label}</Pill>)}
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
                {classList(todayClasses)}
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
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔍 Student search karo" className={`${field} w-full mb-3`} />
            <div className="flex gap-2 overflow-x-auto pb-3">
              {["All", ...INSTRUMENTS.map((i) => i.n)].map((f) => <Pill key={f} active={filter === f} onClick={() => setFilter(f)}>{f}</Pill>)}
            </div>
            <div className={`${card} mb-4 grid md:grid-cols-4 gap-2`}>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Student Name" className={field} />
              <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Student ka login email" type="email" className={field} />
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone" type="tel" className={field} />
              <select value={form.inst} onChange={(e) => setForm({ ...form, inst: e.target.value })} className={field}>
                {INSTRUMENTS.map((i) => <option key={i.n}>{i.n}</option>)}
              </select>
              <select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })} className={field}>
                <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
              </select>
              <input value={form.fees} onChange={(e) => setForm({ ...form, fees: e.target.value })} placeholder="Fees ₹" type="number" className={field} />
              <input value={form.drive} onChange={(e) => setForm({ ...form, drive: e.target.value })} placeholder="Drive Link" className={`${field} md:col-span-2`} />
              <button onClick={saveStudent} className="bg-black text-white rounded-xl py-2.5 text-sm font-bold">{editId === null ? "Add Student" : "Save Changes"}</button>
              {editId !== null && <button onClick={() => { setEditId(null); setForm(EMPTY); }} className="bg-gray-100 rounded-xl py-2.5 text-sm font-bold">Cancel</button>}
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
              {filtered.map((s) => (
                <div key={s.id} className={card}>
                  <div className="flex justify-between">
                    <h3 className="font-bold">{info(s.inst).e} {s.name}</h3>
                    <Badge s={s} />
                  </div>
                  <p className="text-xs text-gray-500">📞 {s.phone} • {s.inst} • {s.level} • {rupees(s.fees)}/month</p>
                  <div className="flex gap-2 mt-3">
                    <a href={s.drive} target="_blank" rel="noreferrer" className="flex-1 text-center bg-violet-50 text-violet-700 py-2.5 rounded-xl text-xs font-bold">📁 Drive Link</a>
                    <button disabled={s.status === "Paid"} onClick={() => setPayId(s.id)} className="flex-1 bg-black text-white py-2.5 rounded-xl text-xs font-bold disabled:opacity-40">
                      {s.status === "Paid" ? "Paid ✅" : "Collect Fees"}
                    </button>
                  </div>
                  <div className="flex gap-4 mt-2 text-xs font-bold">
                    <button onClick={() => startEdit(s)} className="text-violet-700">Edit</button>
                    <button onClick={() => (confirmId === s.id ? remove(s.id) : setConfirmId(s.id))} className="text-red-600">
                      {confirmId === s.id ? "Pakka delete?" : "Delete"}
                    </button>
                  </div>
                </div>
              ))}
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
            <p className="text-center text-sm text-gray-600 mt-3">Attendance har click par save hoti hai</p>
          </>
        )}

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
      </main>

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
