// @ts-nocheck
"use client";"use client";
import { useState, useEffect, useRef } from "react";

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
  { id: 1, name: "Aarav Sharma", batch: "Guitar - Morning", teacher: "Nitish Sir", fees: 1500, status: "Paid", method: "UPI", present: true, phone: "9876543210", email: "aarav@gmail.com", level: "Grade 2", streak: 7, practiceMin: 180, pitch: 85, rhythm: 78, technique: 82, expression: 88, repertoire: "Tum Hi Ho", risk: "Safe" },
  { id: 2, name: "Priya Singh", batch: "Piano - Kids", teacher: "Priya Mam", fees: 2000, status: "Pending", method: "-", present: true, phone: "9876543211", email: "priya@gmail.com", level: "Grade 1", streak: 3, practiceMin: 90, pitch: 80, rhythm: 75, technique: 70, expression: 82, repertoire: "Fur Elise", risk: "Safe" },
];
const DEFAULT_DRIVE = [{ id: 1, title: "Guitar - Basic Chords PDF", inst: "Guitar", link: "https://drive.google.com", type: "📄 PDF" }];
const DEFAULT_CLASSES = [
  { id: 1, title: "Guitar - Morning Batch", day: "Mon", date: "22", month: "Dec 2026", time: "7-8 AM", teacher: "Nitish Sir", batch: "Guitar - Morning", status: "Scheduled" },
  { id: 2, title: "Piano - Kids", day: "Mon", date: "22", month: "Dec 2026", time: "4-5 PM", teacher: "Priya Mam", batch: "Piano - Kids", status: "Scheduled" },
  { id: 3, title: "Tabla - Beginner", day: "Tue", date: "23", month: "Dec 2026", time: "6-7 PM", teacher: "Rohan Sir", batch: "Tabla - Beginner", status: "Scheduled" },
];
const UPI_ID = "musicgurukul@okhdfc";

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [loginId, setLoginId] = useState(""); const [loginPass, setLoginPass] = useState(""); const [loginError, setLoginError] = useState("");
  const [tab, setTab] = useState("dashboard");
  const [students, setStudents] = useState<any[]>([]); const [driveLinks, setDriveLinks] = useState<any[]>([]); const [classes, setClasses] = useState<any[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [showPay, setShowPay] = useState<any>(null); const [showAdd, setShowAdd] = useState(false); const [showDrive, setShowDrive] = useState(false);
  const [showTrial, setShowTrial] = useState(false); const [showClass, setShowClass] = useState(false); const [showExcel, setShowExcel] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [payMethod, setPayMethod] = useState("UPI"); const [utr, setUtr] = useState("");
  // New Student - Ab Email bhi hai
  const [newStudent, setNewStudent] = useState({ name: "", batch: "Guitar - Morning", phone: "", email: "" });
  const [newDrive, setNewDrive] = useState({ title: "", inst: "Guitar", link: "" });
  // New Class - Month / Day / Date wise
  const [newClass, setNewClass] = useState({ title: "", day: "Mon", date: "22", month: "Dec 2026", time: "7-8 AM", teacher: "Nitish Sir", batch: "Guitar - Morning" });
  const [search, setSearch] = useState("");
  // Calendar Filters
  const [calMonth, setCalMonth] = useState("All"); const [calDay, setCalDay] = useState("All"); const [calDate, setCalDate] = useState("All");
  const [bpm, setBpm] = useState(80); const [isPlaying, setIsPlaying] = useState(false); const [timer, setTimer] = useState(0); const [timerOn, setTimerOn] = useState(false);
  const fileRef = useRef<any>(null);

  useEffect(() => {
    try {
      const u = localStorage.getItem("gurukul_user"); if (u) setUser(JSON.parse(u));
      const s = localStorage.getItem("gurukul_students_v3"); if (s) setStudents(JSON.parse(s)); else setStudents(DEFAULT_STUDENTS);
      const d = localStorage.getItem("gurukul_drive"); if (d) setDriveLinks(JSON.parse(d)); else setDriveLinks(DEFAULT_DRIVE);
      const c = localStorage.getItem("gurukul_classes_v2"); if (c) setClasses(JSON.parse(c)); else setClasses(DEFAULT_CLASSES);
    } catch { setStudents(DEFAULT_STUDENTS); setDriveLinks(DEFAULT_DRIVE); setClasses(DEFAULT_CLASSES); }
    setLoaded(true);
  }, []);
  useEffect(() => { if (loaded) localStorage.setItem("gurukul_students_v3", JSON.stringify(students)); }, [students, loaded]);
  useEffect(() => { if (loaded) localStorage.setItem("gurukul_drive", JSON.stringify(driveLinks)); }, [driveLinks, loaded]);
  useEffect(() => { if (loaded) localStorage.setItem("gurukul_classes_v2", JSON.stringify(classes)); }, [classes, loaded]);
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
  // Classes - Admin ko sab, Teacher ko sirf apni
  const myClasses = (isAdmin ? classes : classes.filter(c => c.teacher === user.teacherName)).filter(c =>
    (calMonth === "All" || c.month === calMonth) && (calDay === "All" || c.day === calDay) && (calDate === "All" || c.date === calDate)
  );
  const collected = (isAdmin ? students : students.filter(s => s.teacher === user.teacherName)).filter(s => s.status === "Paid").reduce((a, s) => a + s.fees, 0);
  const pending = (isAdmin ? students : students.filter(s => s.teacher === user.teacherName)).filter(s => s.status === "Pending").reduce((a, s) => a + s.fees, 0);

  const togglePresent = (id: number) => setStudents(students.map(s => s.id === id ? { ...s, present: !s.present } : s));
  const markPaid = (id: number) => { setStudents(students.map(s => s.id === id ? { ...s, status: "Paid", method: payMethod + (utr ? ` (${utr})` : "") } : s)); setShowPay(null); setUtr(""); alert("✅ Fees Paid!"); };
  const addStudent = () => {
    if (!newStudent.name) return alert("Naam likho");
    const b = BATCHES.find(x => x.name === newStudent.batch);
    setStudents([...students, { id: Date.now(), name: newStudent.name, batch: newStudent.batch, teacher: b?.teacher || "Nitish Sir", fees: b?.fees || 1500, status: "Pending", method: "-", present: false, phone: newStudent.phone, email: newStudent.email, level: "Beginner", streak: 0, practiceMin: 0, pitch: 50, rhythm: 50, technique: 50, expression: 50, repertoire: "-", risk: "Safe" }]);
    setShowAdd(false); setNewStudent({ name: "", batch: "Guitar - Morning", phone: "", email: "" });
  };
  const addDrive = () => { if (!newDrive.title || !newDrive.link) return alert("Title + Link daalo"); setDriveLinks([...driveLinks, { id: Date.now(), title: newDrive.title, inst: newDrive.inst, link: newDrive.link, type: "🔗 Link" }]); setShowDrive(false); };
  const addClass = () => {
    if (!newClass.title) return alert("Class ka naam likho");
    // Teacher khud assign kare to uska naam auto aayega
    const finalTeacher = isAdmin ? newClass.teacher : user.teacherName;
    setClasses([...classes, { id: Date.now(), ...newClass, teacher: finalTeacher, status: "Scheduled" }]);
    setShowClass(false); alert(`Class Assign Ho Gayi! ${finalTeacher} ko - ${newClass.day}, ${newClass.date} ${newClass.month}, ${newClass.time}`);
  };

  // ===== EXCEL / CSV UPLOAD - 50 Students Ek Saath =====
  const downloadTemplate = () => {
    const csv = "Name,Phone,Email,Batch,Fees\nAarav Sharma,9876543210,aarav@gmail.com,Guitar - Morning,1500\nPriya Singh,9876543211,priya@gmail.com,Piano - Kids,2000";
    const blob = new Blob([csv], { type: "text/csv" }); const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "students-template.csv"; a.click();
  };
  const handleExcelUpload = (e: any) => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev: any) => {
      try {
        const text = ev.target.result as string;
        const lines = text.split("\n").filter(l => l.trim());
        // Pehli line header hai, usko skip karo
        const newOnes = lines.slice(1).map((line, i) => {
          const [name, phone, email, batch, fees] = line.split(",").map(x => x?.trim().replace(/"/g, ""));
          if (!name) return null;
          const b = BATCHES.find(x => x.name === batch) || BATCHES[0];
          return { id: Date.now() + i, name, phone: phone || "", email: email || "", batch: b.name, teacher: b.teacher, fees: Number(fees) || b.fees, status: "Pending", method: "-", present: false, level: "Beginner", streak: 0, practiceMin: 0, pitch: 50, rhythm: 50, technique: 50, expression: 50, repertoire: "-", risk: "Safe" };
        }).filter(Boolean);
        setStudents([...students, ...newOnes]);
        setShowExcel(false); alert(`${newOnes.length} Students Ek Saath Add Ho Gaye! 🎉`);
      } catch { alert("File samajh nahi aayi. Pehle Template Download karke usi format me bharo."); }
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <header className="bg-white sticky top-0 z-20 border-b shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex gap-2 items-center"><div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center text-xl">🎵</div><div><h1 className="font-black leading-none">Music Gurukul <span className="text-[10px] bg-orange-500 text-white px-2 py-0.5 rounded-full">PRO</span></h1><p className="text-[11px] text-gray-500">{isAdmin ? "Admin" : `${user.name} • ${user.inst} Teacher`}</p></div></div>
          <div className="flex gap-1.5"><button onClick={() => setShowExcel(true)} className="bg-green-600 text-white px-3 py-2 rounded-full text-xs font-bold">📊 Excel Upload</button><button onClick={() => { setUser(null); localStorage.removeItem("gurukul_user"); }} className="bg-red-50 text-red-600 px-3 py-2 rounded-full text-xs font-bold">Logout</button></div>
        </div>
        <div className="max-w-6xl mx-auto px-4 flex gap-2 pb-2 overflow-x-auto">
          {["dashboard", "classes", "calendar", "practice", "progress", "students", "drive", "events", ...(isAdmin ? ["teachers", "payments"] : [])].map(t => (
            <button key={t} onClick={() => setTab(t)} className={`px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap ${tab === t ? "bg-black text-white" : "bg-gray-100"}`}>{t === "classes" ? "📚 CLASSES" : t === "calendar" ? "📅 CALENDAR" : t === "practice" ? "🎯 PRACTICE" : t === "progress" ? "📈 PROGRESS" : t === "drive" ? "📁 DRIVE" : t === "events" ? "🏆 EVENTS" : t.toUpperCase()}</button>
          ))}
        </div>
        <div className="max-w-6xl mx-auto px-4 flex gap-2 pb-3">
          <button onClick={() => setShowTrial(true)} className="bg-orange-500 text-white px-3 py-2 rounded-full text-xs font-bold flex-1">+ Trial</button>
          <button onClick={() => setShowAdd(true)} className="bg-black text-white px-3 py-2 rounded-full text-xs font-bold flex-1">+ New Student</button>
          <button onClick={() => setShowClass(true)} className="bg-purple-600 text-white px-3 py-2 rounded-full text-xs font-bold flex-1">+ Class Assign</button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-5">
        {tab === "dashboard" && (
          <>
            <h2 className="text-2xl font-black">Namaste, {user.name}! 🙏</h2>
            <p className="text-xs text-gray-500">{isAdmin ? "Sab Teachers Ki Classes + Students" : "Tumhari Classes - Aaj " + myClasses.filter(c => c.date === new Date().getDate().toString()).length + " classes hain"}</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 my-4">
              <div className="bg-black text-white p-4 rounded-3xl"><p className="text-xs opacity-70">Students</p><p className="text-3xl font-black">{myStudents.length}</p></div>
              <div className="bg-purple-600 text-white p-4 rounded-3xl"><p className="text-xs">My Classes</p><p className="text-3xl font-black">{myClasses.length}</p></div>
              <div className="bg-green-500 text-white p-4 rounded-3xl"><p className="text-xs">Collected</p><p className="text-3xl font-black">₹{collected}</p></div>
              <div className="bg-red-500 text-white p-4 rounded-3xl"><p className="text-xs">Pending</p><p className="text-3xl font-black">₹{pending}</p></div>
            </div>
            {/* ATTENDANCE */}
            <div className="bg-white rounded-3xl p-4 shadow-sm">
              <h3 className="font-black text-lg">✅ Aaj Ki Attendance - {new Date().toDateString()}</h3>
              <div className="space-y-2 mt-3">{myStudents.map(s => (
                <div key={s.id} className="flex justify-between items-center border rounded-2xl p-3">
                  <div onClick={() => setSelectedStudent(s)} className="cursor-pointer"><p className="font-bold">{s.name} <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">{s.level}</span></p><p className="text-xs text-gray-500">{s.batch} • {s.email} • ₹{s.fees} • {s.status}</p></div>
                  <div className="flex gap-2 shrink-0">
                    <button onClick={() => togglePresent(s.id)} className={`px-4 py-2.5 rounded-full text-xs font-bold ${s.present ? "bg-green-500 text-white" : "bg-gray-200"}`}>{s.present ? "✓ Present" : "○ Absent"}</button>
                    {s.status === "Pending" && <button onClick={() => { setShowPay(s); setPayMethod("UPI"); }} className="bg-orange-500 text-white px-3 py-2.5 rounded-full text-xs font-bold">💳 UPI Pay</button>}
                  </div>
                </div>
              ))}</div>
              <button onClick={() => alert("Attendance Save Ho Gayi!")} className="w-full bg-black text-white py-3 rounded-full font-bold mt-4">✅ Attendance Save Karo</button>
            </div>
          </>
        )}

        {/* ===== NAYA TAB - CLASSES - TEACHER ASSIGN ===== */}
        {tab === "classes" && (
          <div>
            <div className="flex justify-between items-center"><h2 className="text-2xl font-black">📚 Classes - Assign / Manage</h2><button onClick={() => setShowClass(true)} className="bg-purple-600 text-white px-4 py-2.5 rounded-full text-sm font-bold">+ Class Assign Karo</button></div>
            <p className="text-sm text-gray-500 mt-1">{isAdmin ? "Admin ho - Kisi bhi teacher ko koi bhi class de sakte ho." : "Teacher ho - Tum khud apni class assign kar sakte ho. Tumhara naam auto aayega."}</p>
            <div className="grid md:grid-cols-2 gap-3 mt-4">{myClasses.map(c => (
              <div key={c.id} className="bg-white p-4 rounded-3xl shadow-sm">
                <div className="flex justify-between"><h3 className="font-black">{c.title}</h3><span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-bold">{c.status}</span></div>
                <p className="text-sm text-gray-600 mt-1">👨‍🏫 Teacher: <b>{c.teacher}</b></p>
                <p className="text-sm text-gray-600">📚 Batch: {c.batch}</p>
                <p className="text-sm text-gray-600">📅 {c.day}, {c.date} {c.month} • ⏰ {c.time}</p>
                <div className="flex gap-2 mt-3">
                  <button onClick={() => { if (confirm("Class cancel karni hai?")) setClasses(classes.filter(x => x.id !== c.id)); }} className="bg-red-50 text-red-600 px-3 py-1.5 rounded-full text-xs font-bold">Cancel Class</button>
                  <button onClick={() => { setTab("calendar"); setCalDate(c.date); }} className="bg-gray-100 px-3 py-1.5 rounded-full text-xs font-bold">Calendar Me Dekho →</button>
                </div>
              </div>
            ))}
            {myClasses.length === 0 && <p className="bg-white p-4 rounded-3xl text-sm text-gray-500">Koi class nahi hai. + Class Assign Karo se banao.</p>}
            </div>
          </div>
        )}

        {/* ===== CALENDAR - MONTH / DAY / DATE WISE ===== */}
        {tab === "calendar" && (
          <div>
            <div className="flex justify-between items-center"><h2 className="text-2xl font-black">📅 Calendar</h2><button onClick={() => setShowClass(true)} className="bg-black text-white px-4 py-2.5 rounded-full text-sm font-bold">+ Class Schedule Karo</button></div>
            <div className="bg-white p-3 rounded-3xl shadow-sm mt-3 flex gap-2 flex-wrap">
              <div><label className="text-[11px] font-bold">MONTH</label><select value={calMonth} onChange={e => setCalMonth(e.target.value)} className="block border p-2 rounded-xl text-sm"><option value="All">All Months</option><option>Dec 2026</option><option>Jan 2027</option><option>Feb 2027</option></select></div>
              <div><label className="text-[11px] font-bold">DAY</label><select value={calDay} onChange={e => setCalDay(e.target.value)} className="block border p-2 rounded-xl text-sm"><option value="All">All Days</option><option>Mon</option><option>Tue</option><option>Wed</option><option>Thu</option><option>Fri</option><option>Sat</option><option>Sun</option></select></div>
              <div><label className="text-[11px] font-bold">DATE</label><select value={calDate} onChange={e => setCalDate(e.target.value)} className="block border p-2 rounded-xl text-sm"><option value="All">All Dates</option>{Array.from({ length: 31 }, (_, i) => <option key={i} value={String(i + 1)}>{i + 1}</option>)}</select></div>
              <button onClick={() => { setCalMonth("All"); setCalDay("All"); setCalDate("All"); }} className="bg-gray-100 px-4 py-2 rounded-full text-xs font-bold self-end">Reset Filter</button>
            </div>
            <p className="text-xs text-gray-500 mt-2">Showing: {myClasses.length} classes • Filter: {calMonth} / {calDay} / {calDate}</p>
            <div className="grid grid-cols-7 gap-2 mt-3">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => (
              <div key={d} className="bg-white rounded-2xl p-2 shadow-sm min-h-[150px]"><p className="font-black text-center text-sm border-b pb-1">{d}</p>
                {myClasses.filter(c => c.day === d).map(c => <div key={c.id} className="bg-purple-100 rounded-lg p-1.5 mt-1.5"><p className="text-[11px] font-bold leading-tight">{c.title}</p><p className="text-[10px]">{c.date} {c.month} • {c.time}</p><p className="text-[10px]">{c.teacher}</p></div>)}
              </div>
            ))}</div>
            <div className="bg-white rounded-3xl p-4 shadow-sm mt-3"><h3 className="font-black">Filtered Classes List</h3>{myClasses.map(c => <div key={c.id} className="flex justify-between border-b py-2"><div><p className="font-bold text-sm">{c.title} - {c.teacher}</p><p className="text-xs text-gray-500">{c.day}, {c.date} {c.month} • {c.time} • {c.batch}</p></div><button onClick={() => setClasses(classes.filter(x => x.id !== c.id))} className="text-red-500 text-xs font-bold">Delete</button></div>)}</div>
          </div>
        )}

        {tab === "students" && (
          <div>
            <div className="flex gap-2 mb-3"><button onClick={() => setShowAdd(true)} className="bg-black text-white px-4 py-2 rounded-full text-xs font-bold flex-1">+ Ek Student Add Karo</button><button onClick={() => setShowExcel(true)} className="bg-green-600 text-white px-4 py-2 rounded-full text-xs font-bold flex-1">📊 Excel Se 50 Ek Saath</button></div>
            <div className="bg-white rounded-3xl p-4 shadow-sm"><h3 className="font-black mb-3">All Students - {myStudents.length}</h3>{myStudents.map(s => <div key={s.id} onClick={() => setSelectedStudent(s)} className="flex justify-between border-b py-3 cursor-pointer"><div><p className="font-bold">{s.name}</p><p className="text-xs text-gray-500">{s.batch} • {s.email} • 📞 {s.phone}</p></div><div className="text-right"><p className="font-bold">₹{s.fees}</p><p className={`text-xs font-bold ${s.status === "Paid" ? "text-green-600" : "text-red-500"}`}>{s.status}</p></div></div>)}</div>
          </div>
        )}

        {tab === "practice" && <div><h2 className="text-2xl font-black">🎯 Practice Room</h2><div className="grid md:grid-cols-2 gap-3 mt-4"><div className="bg-black text-white p-5 rounded-3xl text-center"><h3 className="font-black">🥁 METRONOME - {bpm} BPM</h3><input type="range" min={40} max={200} value={bpm} onChange={e => setBpm(Number(e.target.value))} className="w-full mt-3" /><button onClick={() => setIsPlaying(!isPlaying)} className="w-full bg-orange-500 py-3 rounded-full font-bold mt-4">{isPlaying ? "⏸ Stop" : "▶ Start"}</button></div><div className="bg-white p-5 rounded-3xl text-center"><h3 className="font-black">⏱ TIMER - {Math.floor(timer / 60)}:{String(timer % 60).padStart(2, "0")}</h3><button onClick={() => setTimerOn(!timerOn)} className="w-full bg-black text-white py-3 rounded-full font-bold mt-4">{timerOn ? "⏸ Pause" : "▶ Start Practice"}</button></div></div></div>}
        {tab === "progress" && <div><h2 className="text-2xl font-black">📈 Progress</h2><div className="grid md:grid-cols-2 gap-3 mt-4">{myStudents.map(s => <div key={s.id} className="bg-white p-4 rounded-3xl shadow-sm"><div className="flex justify-between"><h3 className="font-black">{s.name}</h3><span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-bold">{s.level}</span></div>{[["Pitch", s.pitch], ["Rhythm", s.rhythm], ["Technique", s.technique], ["Expression", s.expression]].map(([l, v]: any) => <div key={l} className="mt-2"><div className="flex justify-between text-xs"><span>{l}</span><span className="font-bold">{v}%</span></div><div className="w-full bg-gray-100 h-2 rounded-full mt-1"><div className="bg-orange-500 h-2 rounded-full" style={{ width: `${v}%` }} /></div></div>)}</div>)}</div>}</div>}
        {tab === "batches" && <div className="grid md:grid-cols-2 gap-3">{myBatches.map(b => <div key={b.id} className="bg-white p-4 rounded-3xl shadow-sm"><h3 className="font-black">{b.name}</h3><p className="text-sm text-gray-500">{b.teacher} • {b.time}</p></div>)}</div>}
        {tab === "drive" && <div><h3 className="font-black mb-3">📁 Drive</h3><div className="grid md:grid-cols-2 gap-3">{myDrive.map((d: any) => <a key={d.id} href={d.link} target="_blank" className="bg-white p-4 rounded-3xl shadow-sm block"><h4 className="font-black">{d.title}</h4><p className="text-xs text-blue-600 mt-2">Open in Drive →</p></a>)}</div></div>}
        {tab === "events" && <div><h2 className="text-2xl font-black">🏆 Events</h2><p className="text-sm mt-2">Winter Recital - 28 Dec • Trinity Exam - 15 Jan</p></div>}
        {tab === "teachers" && isAdmin && <div className="grid md:grid-cols-4 gap-3">{TEACHERS.map(t => <div key={t.id} className="bg-white p-4 rounded-3xl text-center"><div className="text-5xl">{t.img}</div><h3 className="font-black mt-2">{t.name}</h3><p className="text-sm text-gray-500">{t.inst}</p></div>)}</div>}
        {tab === "payments" && isAdmin && <div className="bg-white rounded-3xl p-4 shadow-sm"><h3 className="font-black mb-3">💳 Payments - UPI ID: {UPI_ID}</h3>{students.map(s => <div key={s.id} className="flex justify-between items-center border rounded-2xl p-3 mb-2"><div><p className="font-bold">{s.name}</p><p className="text-xs text-gray-500">{s.batch}</p></div>{s.status === "Paid" ? <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">✓ Paid</span> : <button onClick={() => { setShowPay(s); setPayMethod("UPI"); }} className="bg-orange-500 text-white px-3 py-1.5 rounded-full text-xs font-bold">💳 UPI Collect ₹{s.fees}</button>}</div>)}</div>}
      </main>

      {/* ===== CLASS ASSIGN MODAL - MONTH / DAY / DATE ===== */}
      {showClass && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4 overflow-y-auto"><div className="bg-white w-full max-w-md rounded-3xl p-5 my-4">
          <h3 className="font-black text-lg">📚 Class Assign Karo</h3>
          <p className="text-xs text-gray-500">{isAdmin ? "Admin - Kisi bhi teacher ko assign kar sakte ho" : `Teacher - Tum khud assign kar rahe ho: ${user.teacherName} (Auto)`}</p>
          <input value={newClass.title} onChange={e => setNewClass({ ...newClass, title: e.target.value })} placeholder="Ex: Guitar Extra Class / Sunday Special" className="w-full border p-2.5 rounded-xl mt-3" />
          {isAdmin && <select value={newClass.teacher} onChange={e => setNewClass({ ...newClass, teacher: e.target.value })} className="w-full border p-2.5 rounded-xl mt-2"><option value="">Teacher Chuno</option>{TEACHERS.map(t => <option key={t.id} value={t.name}>{t.name} - {t.inst}</option>)}</select>}
          <select value={newClass.batch} onChange={e => setNewClass({ ...newClass, batch: e.target.value })} className="w-full border p-2.5 rounded-xl mt-2">{BATCHES.map(b => <option key={b.id} value={b.name}>{b.name}</option>)}</select>
          <div className="grid grid-cols-3 gap-2 mt-2">
            <div><label className="text-[11px] font-bold">MONTH</label><select value={newClass.month} onChange={e => setNewClass({ ...newClass, month: e.target.value })} className="w-full border p-2.5 rounded-xl"><option>Dec 2026</option><option>Jan 2027</option><option>Feb 2027</option><option>Mar 2027</option></select></div>
            <div><label className="text-[11px] font-bold">DAY</label><select value={newClass.day} onChange={e => setNewClass({ ...newClass, day: e.target.value })} className="w-full border p-2.5 rounded-xl"><option>Mon</option><option>Tue</option><option>Wed</option><option>Thu</option><option>Fri</option><option>Sat</option><option>Sun</option></select></div>
            <div><label className="text-[11px] font-bold">DATE</label><select value={newClass.date} onChange={e => setNewClass({ ...newClass, date: e.target.value })} className="w-full border p-2.5 rounded-xl">{Array.from({ length: 31 }, (_, i) => <option key={i} value={String(i + 1)}>{i + 1}</option>)}</select></div>
          </div>
          <select value={newClass.time} onChange={e => setNewClass({ ...newClass, time: e.target.value })} className="w-full border p-2.5 rounded-xl mt-2"><option>7-8 AM</option><option>8-9 AM</option><option>4-5 PM</option><option>5-6 PM</option><option>6-7 PM</option><option>7-8 PM</option></select>
          <button onClick={addClass} className="w-full bg-purple-600 text-white py-3 rounded-full font-bold mt-3">✅ Assign Karo</button>
          <button onClick={() => setShowClass(false)} className="w-full py-2 text-sm">Cancel</button>
        </div></div>
      )}

      {/* ===== EXCEL UPLOAD MODAL ===== */}
      {showExcel && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4"><div className="bg-white w-full max-w-md rounded-3xl p-5">
          <h3 className="font-black text-lg">📊 Excel Se Students Upload Karo</h3>
          <p className="text-sm text-gray-500 mt-1">50 students ek saath - 1 minute ka kaam</p>
          <div className="bg-yellow-50 p-3 rounded-2xl mt-3 text-xs"><b>Steps:</b><br />1. Pehle Template Download karo<br />2. Excel me kholo, apne 50 students ka data bharo<br />3. Excel me File → Save As → CSV karke save karo<br />4. Yahan wo CSV file upload karo</div>
          <button onClick={downloadTemplate} className="w-full bg-blue-100 text-blue-700 py-2.5 rounded-full font-bold mt-3 text-sm">⬇ Template Download Karo (CSV)</button>
          <input ref={fileRef} type="file" accept=".csv,.xlsx,.xls" onChange={handleExcelUpload} className="hidden" />
          <button onClick={() => fileRef.current?.click()} className="w-full bg-green-600 text-white py-3 rounded-full font-bold mt-2">📂 Excel / CSV File Chuno</button>
          <p className="text-[11px] text-center text-gray-400 mt-2">Format: Name, Phone, Email, Batch, Fees - Pehli line header honi chahiye</p>
          <button onClick={() => setShowExcel(false)} className="w-full py-2 text-sm">Cancel</button>
        </div></div>
      )}

      {showPay && <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4"><div className="bg-white w-full max-w-md rounded-3xl p-5"><h3 className="font-black">💳 Fees - {showPay.name}</h3><p className="text-sm text-gray-500">₹{showPay.fees} • UPI ID: {UPI_ID}</p><div className="flex gap-2 my-3">{["UPI", "Cash"].map(m => <button key={m} onClick={() => setPayMethod(m)} className={`flex-1 py-2 rounded-full font-bold text-sm ${payMethod === m ? "bg-black text-white" : "bg-gray-100"}`}>{m}</button>)}</div>{payMethod === "UPI" && <input value={utr} onChange={e => setUtr(e.target.value)} placeholder="UTR Number" className="w-full border p-2.5 rounded-xl" />}<div className="flex gap-2 mt-4"><button onClick={() => setShowPay(null)} className="flex-1 bg-gray-100 py-2.5 rounded-full font-bold">Cancel</button><button onClick={() => markPaid(showPay.id)} className="flex-1 bg-green-500 text-white py-2.5 rounded-full font-bold">✓ Mark Paid</button></div></div></div>}
      {selectedStudent && <div className="fixed inset-0 bg-black/60 flex items-end sm:items-center justify-center z-50 p-4"><div className="bg-white w-full max-w-md rounded-3xl p-5"><div className="flex justify-between"><h3 className="font-black">Parent Report - {selectedStudent.name}</h3><button onClick={() => setSelectedStudent(null)} className="bg-gray-100 px-3 py-1 rounded-full">✕</button></div><p className="text-sm mt-2">📧 {selectedStudent.email} • 📞 {selectedStudent.phone}</p><p className="text-sm">Level: {selectedStudent.level} • Fees: ₹{selectedStudent.fees} - {selectedStudent.status}</p><button onClick={() => alert("WhatsApp Ready!")} className="w-full bg-green-500 text-white py-3 rounded-full font-bold mt-4">📱 WhatsApp Pe Bhejo</button></div></div>}
      {showTrial && <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4"><div className="bg-white w-full max-w-md rounded-3xl p-5"><h3 className="font-black">Book Free Trial</h3><input placeholder="Naam" className="w-full border p-2.5 rounded-xl mt-3" /><input placeholder="Phone" className="w-full border p-2.5 rounded-xl mt-2" /><input placeholder="Email ID" className="w-full border p-2.5 rounded-xl mt-2" /><button onClick={() => { setShowTrial(false); alert("Trial Booked!"); }} className="w-full bg-orange-500 text-white py-3 rounded-full font-bold mt-3">Book Trial</button></div></div>}
      {/* ===== NEW STUDENT - AB EMAIL BHI ===== */}
      {showAdd && <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4"><div className="bg-white w-full max-w-md rounded-3xl p-5"><h3 className="font-black text-lg">New Student Add Karo</h3><input value={newStudent.name} onChange={e => setNewStudent({ ...newStudent, name: e.target.value })} placeholder="Student ka Naam *" className="w-full border p-2.5 rounded-xl mt-3" /><input value={newStudent.phone} onChange={e => setNewStudent({ ...newStudent, phone: e.target.value })} placeholder="Phone Number" className="w-full border p-2.5 rounded-xl mt-2" /><input value={newStudent.email} onChange={e => setNewStudent({ ...newStudent, email: e.target.value })} placeholder="Email ID - Ex: aarav@gmail.com" className="w-full border p-2.5 rounded-xl mt-2" /><select value={newStudent.batch} onChange={e => setNewStudent({ ...newStudent, batch: e.target.value })} className="w-full border p-2.5 rounded-xl mt-2">{BATCHES.map(b => <option key={b.id} value={b.name}>{b.name} - ₹{b.fees}</option>)}</select><button onClick={addStudent} className="w-full bg-black text-white py-3 rounded-full font-bold mt-3">Add Student - Auto Save</button><button onClick={() => setShowAdd(false)} className="w-full py-2 text-sm">Cancel</button></div></div>}
      {showDrive && <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4"><div className="bg-white w-full max-w-md rounded-3xl p-5"><h3 className="font-black">Drive Link Add</h3><input value={newDrive.title} onChange={e => setNewDrive({ ...newDrive, title: e.target.value })} placeholder="Title" className="w-full border p-2.5 rounded-xl mt-3" /><select value={newDrive.inst} onChange={e => setNewDrive({ ...newDrive, inst: e.target.value })} className="w-full border p-2.5 rounded-xl mt-2"><option>Guitar</option><option>Piano</option><option>Tabla</option><option>Vocal</option></select><input value={newDrive.link} onChange={e => setNewDrive({ ...newDrive, link: e.target.value })} placeholder="Drive Link" className="w-full border p-2.5 rounded-xl mt-2" /><button onClick={addDrive} className="w-full bg-blue-600 text-white py-3 rounded-full font-bold mt-3">Save</button></div></div>}
    </div>
  );
}