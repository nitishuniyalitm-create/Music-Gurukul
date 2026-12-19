"use client";
import { useState, useEffect } from "react";

const TEACHERS = [
  { id: 1, name: "Nitish Sir", username: "nitish", password: "guitar123", inst: "Guitar", img: "🎸" },
  { id: 2, name: "Priya Mam", username: "priya", password: "piano123", inst: "Piano", img: "🎹" },
  { id: 3, name: "Rohan Sir", username: "rohan", password: "tabla123", inst: "Tabla", img: "🥁" },
  { id: 4, name: "Ananya Mam", username: "ananya", password: "vocal123", inst: "Vocal", img: "🎤" },
];
const BATCHES = [
  { id: 1, name: "Guitar - Morning", inst: "Guitar", teacher: "Nitish Sir", time: "7-8 AM", days: "Mon, Wed, Fri", seats: 10, filled: 8, fees: 1500 },
  { id: 2, name: "Guitar - Evening", inst: "Guitar", teacher: "Nitish Sir", time: "5-6 PM", days: "Tue, Thu, Sat", seats: 12, filled: 11, fees: 1500 },
  { id: 3, name: "Piano - Kids", inst: "Piano", teacher: "Priya Mam", time: "4-5 PM", days: "Mon, Wed, Fri", seats: 8, filled: 5, fees: 2000 },
  { id: 4, name: "Tabla - Beginner", inst: "Tabla", teacher: "Rohan Sir", time: "6-7 PM", days: "Tue, Thu", seats: 10, filled: 9, fees: 1800 },
  { id: 5, name: "Vocal - All Age", inst: "Vocal", teacher: "Ananya Mam", time: "8-9 AM", days: "Sat, Sun", seats: 15, filled: 12, fees: 1200 },
];
const DEFAULT_STUDENTS = [
  { id: 1, name: "Aarav Sharma", batch: "Guitar - Morning", teacher: "Nitish Sir", fees: 1500, status: "Paid", method: "UPI", present: true, phone: "", level: "Grade 2", streak: 7, practiceMin: 180, pitch: 85, rhythm: 78, technique: 82, expression: 88, repertoire: "Tum Hi Ho", makeup: 1, risk: "Safe" },
  { id: 2, name: "Priya Singh", batch: "Piano - Kids", teacher: "Priya Mam", fees: 2000, status: "Pending", method: "-", present: true, phone: "", level: "Grade 1", streak: 3, practiceMin: 90, pitch: 80, rhythm: 75, technique: 70, expression: 82, repertoire: "Fur Elise", makeup: 0, risk: "Safe" },
  { id: 3, name: "Rohan Verma", batch: "Tabla - Beginner", teacher: "Rohan Sir", fees: 1800, status: "Paid", method: "Cash", present: false, phone: "", level: "Beginner", streak: 0, practiceMin: 20, pitch: 60, rhythm: 65, technique: 60, expression: 55, repertoire: "Teen Taal", makeup: 2, risk: "High Risk" },
];
const DEFAULT_DRIVE = [{ id: 1, title: "Guitar - Basic Chords PDF", inst: "Guitar", link: "https://drive.google.com", type: "📄 PDF" }];
// ===== CALENDAR CLASSES - Ab isme khud add kar sakte ho =====
const DEFAULT_CLASSES = [
  { id: 1, title: "Guitar - Morning Batch", day: "Mon", time: "7-8 AM", teacher: "Nitish Sir", batch: "Guitar - Morning" },
  { id: 2, title: "Piano - Kids", day: "Mon", time: "4-5 PM", teacher: "Priya Mam", batch: "Piano - Kids" },
  { id: 3, title: "Tabla - Beginner", day: "Tue", time: "6-7 PM", teacher: "Rohan Sir", batch: "Tabla - Beginner" },
  { id: 4, title: "Guitar - Evening", day: "Tue", time: "5-6 PM", teacher: "Nitish Sir", batch: "Guitar - Evening" },
  { id: 5, title: "Vocal - All Age", day: "Sat", time: "8-9 AM", teacher: "Ananya Mam", batch: "Vocal - All Age" },
];
const UPI_ID = "musicgurukul@okhdfc"; // <-- Yahan apni asli UPI ID daal dena

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [loginId, setLoginId] = useState(""); const [loginPass, setLoginPass] = useState(""); const [loginError, setLoginError] = useState("");
  const [tab, setTab] = useState("dashboard");
  const [students, setStudents] = useState<any[]>([]); const [driveLinks, setDriveLinks] = useState<any[]>([]); const [classes, setClasses] = useState<any[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [showPay, setShowPay] = useState<any>(null); const [showAdd, setShowAdd] = useState(false); const [showDrive, setShowDrive] = useState(false);
  const [showTrial, setShowTrial] = useState(false); const [showClass, setShowClass] = useState(false); const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [payMethod, setPayMethod] = useState("UPI"); const [utr, setUtr] = useState("");
  const [newStudent, setNewStudent] = useState({ name: "", batch: "Guitar - Morning", phone: "" });
  const [newDrive, setNewDrive] = useState({ title: "", inst: "Guitar", link: "" });
  const [newClass, setNewClass] = useState({ title: "", day: "Mon", time: "7-8 AM", teacher: "Nitish Sir", batch: "Guitar - Morning" });
  const [search, setSearch] = useState("");
  const [bpm, setBpm] = useState(80); const [isPlaying, setIsPlaying] = useState(false); const [timer, setTimer] = useState(0); const [timerOn, setTimerOn] = useState(false);

  useEffect(() => {
    try {
      const u = localStorage.getItem("gurukul_user"); if (u) setUser(JSON.parse(u));
      const s = localStorage.getItem("gurukul_students_v2"); if (s) setStudents(JSON.parse(s)); else setStudents(DEFAULT_STUDENTS);
      const d = localStorage.getItem("gurukul_drive"); if (d) setDriveLinks(JSON.parse(d)); else setDriveLinks(DEFAULT_DRIVE);
      const c = localStorage.getItem("gurukul_classes"); if (c) setClasses(JSON.parse(c)); else setClasses(DEFAULT_CLASSES);
    } catch { setStudents(DEFAULT_STUDENTS); setDriveLinks(DEFAULT_DRIVE); setClasses(DEFAULT_CLASSES); }
    setLoaded(true);
  }, []);
  useEffect(() => { if (loaded) localStorage.setItem("gurukul_students_v2", JSON.stringify(students)); }, [students, loaded]);
  useEffect(() => { if (loaded) localStorage.setItem("gurukul_drive", JSON.stringify(driveLinks)); }, [driveLinks, loaded]);
  useEffect(() => { if (loaded) localStorage.setItem("gurukul_classes", JSON.stringify(classes)); }, [classes, loaded]);
  useEffect(() => { let iv: any; if (timerOn) iv = setInterval(() => setTimer(t => t + 1), 1000); return () => clearInterval(iv); }, [timerOn]);

  const doLogin = () => {
    if (loginId === "admin" && loginPass === "admin123") { const a = { name: "Admin - Nitish", role: "admin", inst: "All" }; setUser(a); localStorage.setItem("gurukul_user", JSON.stringify(a)); return; }
    const t = TEACHERS.find(x => x.username === loginId.toLowerCase().trim() && x.password === loginPass.trim());
    if (t) { const u = { name: t.name, role: "teacher", inst: t.inst, teacherName: t.name }; setUser(u); localStorage.setItem("gurukul_user", JSON.stringify(u)); } else setLoginError("Galat ID / Password");
  };

  if (!loaded) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-[30px] p-6 text-center">
        <div className="text-5xl">🎵</div><h1 className="font-black text-2xl mt-2">Music Gurukul</h1>
        <input value={loginId} onChange={e => setLoginId(e.target.value)} placeholder="admin / nitish" className="w-full border-2 p-3 rounded-2xl mt-5" />
        <input type="password" value={loginPass} onChange={e => setLoginPass(e.target.value)} placeholder="admin123" className="w-full border-2 p-3 rounded-2xl mt-2" onKeyDown={e => e.key === "Enter" && doLogin()} />
        {loginError && <p className="text-red-500 text-sm font-bold mt-2">{loginError}</p>}
        <button onClick={doLogin} className="w-full bg-black text-white py-3.5 rounded-full font-bold mt-4">Login →</button>
      </div>
    </div>
  );

  const isAdmin = user.role === "admin";
  const myStudents = (isAdmin ? students : students.filter(s => s.teacher === user.teacherName)).filter(s => s.name.toLowerCase().includes(search.toLowerCase()));
  const myBatches = isAdmin ? BATCHES : BATCHES.filter(b => b.teacher === user.teacherName);
  const myDrive = isAdmin ? driveLinks : driveLinks.filter(d => d.inst === user.inst);
  const myClasses = isAdmin ? classes : classes.filter(c => c.teacher === user.teacherName);
  const collected = (isAdmin ? students : students.filter(s => s.teacher === user.teacherName)).filter(s => s.status === "Paid").reduce((a, s) => a + s.fees, 0);
  const pending = (isAdmin ? students : students.filter(s => s.teacher === user.teacherName)).filter(s => s.status === "Pending").reduce((a, s) => a + s.fees, 0);

  // ===== 1. ATTENDANCE =====
  const togglePresent = (id: number) => setStudents(students.map(s => s.id === id ? { ...s, present: !s.present } : s));
  // ===== 2. UPI PAYMENT =====
  const markPaid = (id: number) => { setStudents(students.map(s => s.id === id ? { ...s, status: "Paid", method: payMethod + (utr ? ` (${utr})` : "") } : s)); setShowPay(null); setUtr(""); alert("✅ Fees Paid! Receipt Ready."); };
  const addStudent = () => {
    if (!newStudent.name) return alert("Naam likho");
    const b = BATCHES.find(x => x.name === newStudent.batch);
    setStudents([...students, { id: Date.now(), name: newStudent.name, batch: newStudent.batch, teacher: b?.teacher || "Nitish Sir", fees: b?.fees || 1500, status: "Pending", method: "-", present: false, phone: newStudent.phone, level: "Beginner", streak: 0, practiceMin: 0, pitch: 50, rhythm: 50, technique: 50, expression: 50, repertoire: "-", makeup: 0, risk: "Safe" }]);
    setShowAdd(false); setNewStudent({ name: "", batch: "Guitar - Morning", phone: "" });
  };
  const addDrive = () => { if (!newDrive.title || !newDrive.link) return alert("Title + Link daalo"); setDriveLinks([...driveLinks, { id: Date.now(), title: newDrive.title, inst: newDrive.inst, link: newDrive.link, type: "🔗 Link" }]); setShowDrive(false); };
  // ===== 3. CALENDAR SCHEDULE =====
  const addClass = () => {
    if (!newClass.title) return alert("Class ka naam likho - Ex: Guitar Extra Class");
    setClasses([...classes, { id: Date.now(), ...newClass }]); setShowClass(false); setNewClass({ title: "", day: "Mon", time: "7-8 AM", teacher: "Nitish Sir", batch: "Guitar - Morning" }); alert("Class Schedule Ho Gayi! Calendar me dikhegi.");
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <header className="bg-white sticky top-0 z-20 border-b shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex gap-2 items-center"><div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center text-xl">🎵</div><div><h1 className="font-black leading-none">Music Gurukul <span className="text-[10px] bg-orange-500 text-white px-2 py-0.5 rounded-full">PRO</span></h1><p className="text-[11px] text-gray-500">{isAdmin ? "Admin" : `${user.name} • ${user.inst}`}</p></div></div>
          <button onClick={() => { setUser(null); localStorage.removeItem("gurukul_user"); }} className="bg-red-50 text-red-600 px-3 py-2 rounded-full text-xs font-bold">Logout</button>
        </div>
        <div className="max-w-6xl mx-auto px-4 flex gap-2 pb-2 overflow-x-auto">
          {["dashboard", "practice", "progress", "calendar", "drive", "events", "students", ...(isAdmin ? ["teachers", "payments"] : [])].map(t => (
            <button key={t} onClick={() => setTab(t)} className={`px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap ${tab === t ? "bg-black text-white" : "bg-gray-100"}`}>{t === "practice" ? "🎯 PRACTICE" : t === "progress" ? "📈 PROGRESS" : t === "calendar" ? "📅 CALENDAR" : t === "drive" ? "📁 DRIVE" : t === "events" ? "🏆 EVENTS" : t.toUpperCase()}</button>
          ))}
        </div>
        <div className="max-w-6xl mx-auto px-4 flex gap-2 pb-3">
          <button onClick={() => setShowTrial(true)} className="bg-orange-500 text-white px-3 py-2 rounded-full text-xs font-bold flex-1">+ Trial</button>
          <button onClick={() => setShowAdd(true)} className="bg-black text-white px-3 py-2 rounded-full text-xs font-bold flex-1">+ New Student</button>
          <button onClick={() => setShowDrive(true)} className="bg-blue-600 text-white px-3 py-2 rounded-full text-xs font-bold flex-1">+ Drive Link</button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-5">
        {tab === "dashboard" && (
          <>
            <h2 className="text-2xl font-black">Namaste, {user.name}! 🙏</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 my-4">
              <div className="bg-black text-white p-4 rounded-3xl"><p className="text-xs opacity-70">Students</p><p className="text-3xl font-black">{myStudents.length}</p></div>
              <div className="bg-green-500 text-white p-4 rounded-3xl"><p className="text-xs">Collected</p><p className="text-3xl font-black">₹{collected}</p></div>
              <div className="bg-red-500 text-white p-4 rounded-3xl"><p className="text-xs">Pending</p><p className="text-3xl font-black">₹{pending}</p></div>
              <div className="bg-orange-500 text-white p-4 rounded-3xl"><p className="text-xs">Today Present</p><p className="text-3xl font-black">{myStudents.filter(s => s.present).length}/{myStudents.length}</p></div>
            </div>

            {/* ===== 1. ATTENDANCE - YAHAN HAI ===== */}
            <div className="bg-white rounded-3xl p-4 shadow-sm">
              <div className="flex justify-between items-center"><h3 className="font-black text-lg">✅ Aaj Ki Attendance - {new Date().toDateString()}</h3><span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">{myStudents.filter(s => s.present).length} Present</span></div>
              <p className="text-xs text-gray-500 mt-1">Student ke naam ke saamne wale button ko dabao - Present / Absent hoga. Fir neeche Save dabao.</p>
              <div className="space-y-2 mt-3">
                {myStudents.map(s => (
                  <div key={s.id} className="flex justify-between items-center border rounded-2xl p-3">
                    <div onClick={() => setSelectedStudent(s)} className="cursor-pointer"><p className="font-bold">{s.name} <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">{s.level}</span></p><p className="text-xs text-gray-500">{s.batch} • ₹{s.fees} • {s.status} • {s.method}</p></div>
                    <div className="flex gap-2 shrink-0">
                      {/* ATTENDANCE BUTTON */}
                      <button onClick={() => togglePresent(s.id)} className={`px-4 py-2.5 rounded-full text-xs font-bold ${s.present ? "bg-green-500 text-white" : "bg-gray-200 text-gray-600"}`}>{s.present ? "✓ Present" : "○ Absent"}</button>
                      {/* UPI PAYMENT BUTTON */}
                      {s.status === "Pending" && <button onClick={() => { setShowPay(s); setPayMethod("UPI"); }} className="bg-orange-500 text-white px-3 py-2.5 rounded-full text-xs font-bold">💳 UPI Pay</button>}
                      {s.status === "Paid" && <span className="bg-green-100 text-green-700 px-3 py-2 rounded-full text-xs font-bold">✓ Paid</span>}
                    </div>
                  </div>
                ))}
                {myStudents.length === 0 && <p className="text-sm text-gray-500">Koi student nahi. + New Student se add karo.</p>}
              </div>
              <div className="flex gap-2 mt-4">
                <button onClick={() => alert(`Attendance Save Ho Gayi! ${myStudents.filter(s => s.present).length}/${myStudents.length} Present - Auto Save ON`)} className="flex-1 bg-black text-white py-3 rounded-full font-bold">✅ Attendance Save Karo</button>
                <button onClick={() => { setStudents(students.map(s => ({ ...s, present: true }))); }} className="bg-green-100 text-green-700 px-4 py-3 rounded-full font-bold text-sm">Sab Present Karo</button>
              </div>
            </div>
          </>
        )}

        {tab === "calendar" && (
          <div>
            <div className="flex justify-between items-center"><h2 className="text-2xl font-black">📅 Calendar - Class Schedule</h2><button onClick={() => setShowClass(true)} className="bg-black text-white px-4 py-2.5 rounded-full text-sm font-bold">+ Class Schedule Karo</button></div>
            <p className="text-sm text-gray-500 mt-1">Yahan se nayi class add karo - Ex: Sunday ko Extra Guitar Class. Wo calendar me aa jayegi.</p>
            <div className="grid grid-cols-7 gap-2 mt-4">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => (
                <div key={d} className="bg-white rounded-2xl p-2 shadow-sm min-h-[150px]">
                  <p className="font-black text-center text-sm border-b pb-1">{d}</p>
                  {myClasses.filter(c => c.day === d).map(c => (
                    <div key={c.id} className="bg-orange-100 rounded-lg p-1.5 mt-1.5"><p className="text-[11px] font-bold leading-tight">{c.title}</p><p className="text-[10px] text-gray-600">{c.time}</p><p className="text-[10px] text-gray-600">{c.teacher}</p></div>
                  ))}
                  {myClasses.filter(c => c.day === d).length === 0 && <p className="text-[10px] text-gray-300 text-center mt-2">No Class</p>}
                </div>
              ))}
            </div>
            <div className="bg-white rounded-3xl p-4 shadow-sm mt-3">
              <h3 className="font-black">Sab Classes Ki List</h3>
              {myClasses.map(c => <div key={c.id} className="flex justify-between border-b py-2"><div><p className="font-bold text-sm">{c.title}</p><p className="text-xs text-gray-500">{c.day} • {c.time} • {c.teacher} • {c.batch}</p></div><button onClick={() => setClasses(classes.filter(x => x.id !== c.id))} className="text-red-500 text-xs font-bold">Delete</button></div>)}
            </div>
          </div>
        )}

        {tab === "practice" && (
          <div>
            <h2 className="text-2xl font-black">🎯 Practice Room</h2>
            <div className="grid md:grid-cols-2 gap-3 mt-4">
              <div className="bg-black text-white p-5 rounded-3xl text-center"><h3 className="font-black">🥁 METRONOME - {bpm} BPM</h3><input type="range" min={40} max={200} value={bpm} onChange={e => setBpm(Number(e.target.value))} className="w-full mt-3" /><button onClick={() => setIsPlaying(!isPlaying)} className="w-full bg-orange-500 py-3 rounded-full font-bold mt-4">{isPlaying ? "⏸ Stop" : "▶ Start"}</button></div>
              <div className="bg-white p-5 rounded-3xl shadow-sm text-center"><h3 className="font-black">⏱ TIMER - {Math.floor(timer / 60)}:{String(timer % 60).padStart(2, "0")}</h3><button onClick={() => setTimerOn(!timerOn)} className="w-full bg-black text-white py-3 rounded-full font-bold mt-4">{timerOn ? "⏸ Pause" : "▶ Start Practice"}</button><button onClick={() => { setTimer(0); setTimerOn(false); }} className="w-full bg-green-500 text-white py-3 rounded-full font-bold mt-2">✅ Complete</button></div>
            </div>
          </div>
        )}

        {tab === "progress" && <div><h2 className="text-2xl font-black">📈 Progress - Trinity Levels</h2><div className="grid md:grid-cols-2 gap-3 mt-4">{myStudents.map(s => <div key={s.id} className="bg-white p-4 rounded-3xl shadow-sm"><div className="flex justify-between"><h3 className="font-black">{s.name}</h3><span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-bold">{s.level}</span></div><p className="text-xs text-gray-500">Repertoire: {s.repertoire}</p>{[["Pitch", s.pitch], ["Rhythm", s.rhythm], ["Technique", s.technique], ["Expression", s.expression]].map(([l, v]: any) => <div key={l} className="mt-2"><div className="flex justify-between text-xs"><span>{l}</span><span className="font-bold">{v}%</span></div><div className="w-full bg-gray-100 h-2 rounded-full mt-1"><div className="bg-orange-500 h-2 rounded-full" style={{ width: `${v}%` }} /></div></div>)}</div>)}</div>}</div>}
        {tab === "batches" && <div className="grid md:grid-cols-2 gap-3">{myBatches.map(b => <div key={b.id} className="bg-white p-4 rounded-3xl shadow-sm"><h3 className="font-black">{b.name}</h3><p className="text-sm text-gray-500">{b.teacher} • {b.time} • {b.days}</p><p className="text-sm font-bold">₹{b.fees} • {b.filled}/{b.seats}</p></div>)}</div>}
        {tab === "students" && <div className="bg-white rounded-3xl p-4 shadow-sm"><h3 className="font-black mb-3">All Students</h3>{myStudents.map(s => <div key={s.id} onClick={() => setSelectedStudent(s)} className="flex justify-between border-b py-3 cursor-pointer"><div><p className="font-bold">{s.name}</p><p className="text-xs text-gray-500">{s.batch}</p></div><div className="text-right"><p className="font-bold">₹{s.fees}</p><p className={`text-xs font-bold ${s.status === "Paid" ? "text-green-600" : "text-red-500"}`}>{s.status}</p></div></div>)}</div>}
        {tab === "drive" && <div><h3 className="font-black mb-3">📁 Drive Material</h3><div className="grid md:grid-cols-2 gap-3">{myDrive.map((d: any) => <a key={d.id} href={d.link} target="_blank" className="bg-white p-4 rounded-3xl shadow-sm block"><h4 className="font-black">{d.title}</h4><p className="text-xs text-blue-600 mt-2">Open in Drive →</p></a>)}</div></div>}
        {tab === "events" && <div><h2 className="text-2xl font-black">🏆 Events</h2><p className="text-sm text-gray-500 mt-2">Winter Recital - 28 Dec • Trinity Exam - 15 Jan • Annual Show - 10 Feb</p></div>}
        {tab === "teachers" && isAdmin && <div className="grid md:grid-cols-4 gap-3">{TEACHERS.map(t => <div key={t.id} className="bg-white p-4 rounded-3xl text-center shadow-sm"><div className="text-5xl">{t.img}</div><h3 className="font-black mt-2">{t.name}</h3><p className="text-sm text-gray-500">{t.inst}</p></div>)}</div>}
        {tab === "payments" && isAdmin && <div className="bg-white rounded-3xl p-4 shadow-sm"><h3 className="font-black mb-1">💳 Payments - UPI / Cash - Sirf Admin</h3><p className="text-xs text-gray-500 mb-3">UPI ID: <b>{UPI_ID}</b> - Ispe student pay karega</p>{students.map(s => <div key={s.id} className="flex justify-between items-center border rounded-2xl p-3 mb-2"><div><p className="font-bold">{s.name}</p><p className="text-xs text-gray-500">{s.batch} • {s.teacher}</p></div>{s.status === "Paid" ? <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">✓ Paid • {s.method}</span> : <button onClick={() => { setShowPay(s); setPayMethod("UPI"); }} className="bg-orange-500 text-white px-3 py-1.5 rounded-full text-xs font-bold">💳 UPI / Cash Collect ₹{s.fees}</button>}</div>)}</div>}
      </main>

      {/* ===== 2. UPI PAYMENT MODAL - YAHAN HAI ===== */}
      {showPay && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4"><div className="bg-white w-full max-w-md rounded-3xl p-5">
          <h3 className="font-black text-lg">💳 Fees Collect - {showPay.name}</h3><p className="text-sm text-gray-500">Amount: ₹{showPay.fees} • Batch: {showPay.batch}</p>
          <div className="flex gap-2 my-3">{["UPI", "Cash", "Card"].map(m => <button key={m} onClick={() => setPayMethod(m)} className={`flex-1 py-2.5 rounded-full font-bold text-sm ${payMethod === m ? "bg-black text-white" : "bg-gray-100"}`}>{m}</button>)}</div>
          {payMethod === "UPI" && <div className="bg-gray-50 p-3 rounded-2xl text-center"><p className="text-xs">Student is QR pe pay karega</p><div className="w-32 h-32 bg-white border-2 border-dashed mx-auto my-2 flex items-center justify-center text-3xl">📷 QR</div><p className="text-xs font-bold">UPI ID: {UPI_ID}</p><p className="text-[11px] text-gray-500">Upar code me apni UPI ID badal dena</p><input value={utr} onChange={e => setUtr(e.target.value)} placeholder="UTR / Transaction ID (12 digit)" className="w-full border p-2.5 rounded-xl mt-2 text-sm" /></div>}
          {payMethod === "Cash" && <p className="text-sm bg-yellow-50 p-3 rounded-2xl">Cash liya? Verify dabate hi Paid ho jayega.</p>}
          {payMethod === "Card" && <p className="text-sm bg-blue-50 p-3 rounded-2xl">Razorpay Card - Setup baaki hai, pehle UPI / Cash use karo.</p>}
          <div className="flex gap-2 mt-4"><button onClick={() => setShowPay(null)} className="flex-1 bg-gray-100 py-2.5 rounded-full font-bold">Cancel</button><button onClick={() => markPaid(showPay.id)} className="flex-1 bg-green-500 text-white py-2.5 rounded-full font-bold">✓ Verify & Mark Paid</button></div>
        </div></div>
      )}

      {selectedStudent && (
        <div className="fixed inset-0 bg-black/60 flex items-end sm:items-center justify-center z-50 p-4"><div className="bg-white w-full max-w-md rounded-3xl p-5"><div className="flex justify-between"><h3 className="font-black">Parent Report - {selectedStudent.name}</h3><button onClick={() => setSelectedStudent(null)} className="bg-gray-100 px-3 py-1 rounded-full">✕</button></div><p className="text-sm mt-2">Level: {selectedStudent.level} • Practice: {selectedStudent.practiceMin} min • Streak: {selectedStudent.streak} days</p><p className="text-sm">Fees: ₹{selectedStudent.fees} - {selectedStudent.status}</p><button onClick={() => alert("WhatsApp pe bhejne ke liye ready!")} className="w-full bg-green-500 text-white py-3 rounded-full font-bold mt-4">📱 WhatsApp Pe Bhejo</button></div></div>
      )}

      {/* ===== 3. CALENDAR CLASS ADD MODAL - YAHAN HAI ===== */}
      {showClass && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4"><div className="bg-white w-full max-w-md rounded-3xl p-5">
          <h3 className="font-black text-lg">📅 Nayi Class Schedule Karo</h3>
          <input value={newClass.title} onChange={e => setNewClass({ ...newClass, title: e.target.value })} placeholder="Ex: Guitar Extra Class / Sunday Special" className="w-full border p-2.5 rounded-xl mt-3" />
          <div className="flex gap-2 mt-2">
            <select value={newClass.day} onChange={e => setNewClass({ ...newClass, day: e.target.value })} className="flex-1 border p-2.5 rounded-xl"><option>Mon</option><option>Tue</option><option>Wed</option><option>Thu</option><option>Fri</option><option>Sat</option><option>Sun</option></select>
            <select value={newClass.time} onChange={e => setNewClass({ ...newClass, time: e.target.value })} className="flex-1 border p-2.5 rounded-xl"><option>7-8 AM</option><option>8-9 AM</option><option>4-5 PM</option><option>5-6 PM</option><option>6-7 PM</option><option>7-8 PM</option></select>
          </div>
          <select value={newClass.teacher} onChange={e => setNewClass({ ...newClass, teacher: e.target.value })} className="w-full border p-2.5 rounded-xl mt-2">{TEACHERS.map(t => <option key={t.id} value={t.name}>{t.name} - {t.inst}</option>)}</select>
          <select value={newClass.batch} onChange={e => setNewClass({ ...newClass, batch: e.target.value })} className="w-full border p-2.5 rounded-xl mt-2">{BATCHES.map(b => <option key={b.id} value={b.name}>{b.name}</option>)}</select>
          <button onClick={addClass} className="w-full bg-black text-white py-3 rounded-full font-bold mt-3">✅ Schedule Karo - Calendar Me Dikhegi</button>
          <button onClick={() => setShowClass(false)} className="w-full py-2 text-sm">Cancel</button>
        </div></div>
      )}

      {showTrial && <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4"><div className="bg-white w-full max-w-md rounded-3xl p-5"><h3 className="font-black">Book Free Trial</h3><input placeholder="Naam" className="w-full border p-2.5 rounded-xl mt-3" /><input placeholder="Phone" className="w-full border p-2.5 rounded-xl mt-2" /><button onClick={() => { setShowTrial(false); alert("Trial Booked!"); }} className="w-full bg-orange-500 text-white py-3 rounded-full font-bold mt-3">Book Trial</button></div></div>}
      {showAdd && <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4"><div className="bg-white w-full max-w-md rounded-3xl p-5"><h3 className="font-black">New Student</h3><input value={newStudent.name} onChange={e => setNewStudent({ ...newStudent, name: e.target.value })} placeholder="Naam" className="w-full border p-2.5 rounded-xl mt-3" /><input value={newStudent.phone} onChange={e => setNewStudent({ ...newStudent, phone: e.target.value })} placeholder="Phone" className="w-full border p-2.5 rounded-xl mt-2" /><select value={newStudent.batch} onChange={e => setNewStudent({ ...newStudent, batch: e.target.value })} className="w-full border p-2.5 rounded-xl mt-2">{BATCHES.map(b => <option key={b.id} value={b.name}>{b.name} - ₹{b.fees}</option>)}</select><button onClick={addStudent} className="w-full bg-black text-white py-3 rounded-full font-bold mt-3">Add Student</button></div></div>}
      {showDrive && <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4"><div className="bg-white w-full max-w-md rounded-3xl p-5"><h3 className="font-black">Drive Link Add</h3><input value={newDrive.title} onChange={e => setNewDrive({ ...newDrive, title: e.target.value })} placeholder="Title" className="w-full border p-2.5 rounded-xl mt-3" /><select value={newDrive.inst} onChange={e => setNewDrive({ ...newDrive, inst: e.target.value })} className="w-full border p-2.5 rounded-xl mt-2"><option>Guitar</option><option>Piano</option><option>Tabla</option><option>Vocal</option></select><input value={newDrive.link} onChange={e => setNewDrive({ ...newDrive, link: e.target.value })} placeholder="Drive Link" className="w-full border p-2.5 rounded-xl mt-2" /><button onClick={addDrive} className="w-full bg-blue-600 text-white py-3 rounded-full font-bold mt-3">Save</button></div></div>}
    </div>
  );
}