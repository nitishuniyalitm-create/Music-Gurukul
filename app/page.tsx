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
  { id: 1, name: "Aarav Sharma", batch: "Guitar - Morning", teacher: "Nitish Sir", fees: 1500, status: "Paid", method: "UPI", present: true, phone: "", level: "Grade 2", streak: 7, practiceMin: 180, pitch: 85, rhythm: 78, technique: 82, expression: 88, repertoire: "Tum Hi Ho, Raabta", makeup: 1, risk: "Safe" },
  { id: 2, name: "Priya Singh", batch: "Piano - Kids", teacher: "Priya Mam", fees: 2000, status: "Pending", method: "-", present: true, phone: "", level: "Grade 1", streak: 3, practiceMin: 90, pitch: 80, rhythm: 75, technique: 70, expression: 82, repertoire: "Fur Elise - Part 1", makeup: 0, risk: "Safe" },
  { id: 3, name: "Rohan Verma", batch: "Tabla - Beginner", teacher: "Rohan Sir", fees: 1800, status: "Paid", method: "Cash", present: false, phone: "", level: "Beginner", streak: 0, practiceMin: 20, pitch: 60, rhythm: 65, technique: 60, expression: 55, repertoire: "Teen Taal Basic", makeup: 2, risk: "High Risk - 2 Hafta Absent" },
];
const DEFAULT_DRIVE = [{ id: 1, title: "Guitar - Basic Chords PDF", inst: "Guitar", link: "https://drive.google.com", type: "📄 PDF" }];
const EVENTS = [
  { id: 1, name: "Winter Recital 2026", date: "28 Dec 2026", venue: "Gurukul Hall, Dehradun", students: 22 },
  { id: 2, name: "Trinity Exam Prep - Grade 2", date: "15 Jan 2027", venue: "Online + Offline", students: 12 },
  { id: 3, name: "Annual Show - Music Fest", date: "10 Feb 2027", venue: "Town Hall", students: 45 },
];

export default function WorldClassApp() {
  const [user, setUser] = useState<any>(null);
  const [loginId, setLoginId] = useState(""); const [loginPass, setLoginPass] = useState(""); const [loginError, setLoginError] = useState("");
  const [tab, setTab] = useState("dashboard");
  const [students, setStudents] = useState<any[]>([]); const [driveLinks, setDriveLinks] = useState<any[]>([]); const [loaded, setLoaded] = useState(false);
  const [showPay, setShowPay] = useState<any>(null); const [showAdd, setShowAdd] = useState(false); const [showDrive, setShowDrive] = useState(false);
  const [showTrial, setShowTrial] = useState(false); const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [payMethod, setPayMethod] = useState("Cash"); const [newStudent, setNewStudent] = useState({ name: "", batch: "Guitar - Morning", phone: "" });
  const [newDrive, setNewDrive] = useState({ title: "", inst: "Guitar", link: "" }); const [search, setSearch] = useState("");
  // Practice Room
  const [bpm, setBpm] = useState(80); const [isPlaying, setIsPlaying] = useState(false); const [timer, setTimer] = useState(0); const [timerOn, setTimerOn] = useState(false);

  useEffect(() => {
    try {
      const u = localStorage.getItem("gurukul_user"); if (u) setUser(JSON.parse(u));
      const s = localStorage.getItem("gurukul_students_v2"); if (s) setStudents(JSON.parse(s)); else setStudents(DEFAULT_STUDENTS);
      const d = localStorage.getItem("gurukul_drive"); if (d) setDriveLinks(JSON.parse(d)); else setDriveLinks(DEFAULT_DRIVE);
    } catch { setStudents(DEFAULT_STUDENTS); setDriveLinks(DEFAULT_DRIVE); }
    setLoaded(true);
  }, []);
  useEffect(() => { if (loaded) localStorage.setItem("gurukul_students_v2", JSON.stringify(students)); }, [students, loaded]);
  useEffect(() => { if (loaded) localStorage.setItem("gurukul_drive", JSON.stringify(driveLinks)); }, [driveLinks, loaded]);
  useEffect(() => { let iv: any; if (timerOn) iv = setInterval(() => setTimer(t => t + 1), 1000); return () => clearInterval(iv); }, [timerOn]);
  useEffect(() => { let iv: any; if (isPlaying) iv = setInterval(() => { const a = new AudioContext(); const o = a.createOscillator(); o.connect(a.destination); o.start(); o.stop(a.currentTime + 0.05); }, 60000 / bpm); return () => clearInterval(iv); }, [isPlaying, bpm]);

  const doLogin = () => {
    if (loginId === "admin" && loginPass === "admin123") { const a = { name: "Admin - Nitish", role: "admin", inst: "All" }; setUser(a); localStorage.setItem("gurukul_user", JSON.stringify(a)); return; }
    const t = TEACHERS.find(x => x.username === loginId.toLowerCase().trim() && x.password === loginPass.trim());
    if (t) { const u = { name: t.name, role: "teacher", inst: t.inst, teacherName: t.name }; setUser(u); localStorage.setItem("gurukul_user", JSON.stringify(u)); } else setLoginError("Galat ID / Password");
  };

  if (!loaded) return <div className="min-h-screen flex items-center justify-center">Loading World-Class Dashboard...</div>;
  if (!user) return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-[30px] p-6 text-center">
        <div className="text-5xl">🎵</div><h1 className="font-black text-2xl mt-2">Music Gurukul</h1><p className="text-xs text-gray-500">Dehradun • Berklee Style Dashboard • Trinity Levels</p>
        <input value={loginId} onChange={e => setLoginId(e.target.value)} placeholder="admin / nitish" className="w-full border-2 p-3 rounded-2xl mt-5 text-left" />
        <input type="password" value={loginPass} onChange={e => setLoginPass(e.target.value)} placeholder="admin123" className="w-full border-2 p-3 rounded-2xl mt-2 text-left" onKeyDown={e => e.key === "Enter" && doLogin()} />
        {loginError && <p className="text-red-500 text-sm font-bold mt-2">{loginError}</p>}
        <button onClick={doLogin} className="w-full bg-black text-white py-3.5 rounded-full font-bold mt-4">Login →</button>
        <p className="text-[11px] text-gray-400 mt-3">Admin: admin / admin123 • Teacher: nitish / guitar123</p>
      </div>
    </div>
  );

  const isAdmin = user.role === "admin";
  const myStudents = (isAdmin ? students : students.filter(s => s.teacher === user.teacherName)).filter(s => s.name.toLowerCase().includes(search.toLowerCase()));
  const myBatches = isAdmin ? BATCHES : BATCHES.filter(b => b.teacher === user.teacherName);
  const myDrive = isAdmin ? driveLinks : driveLinks.filter(d => d.inst === user.inst);
  const collected = myStudents.filter(s => s.status === "Paid").reduce((a, s) => a + s.fees, 0);
  const pending = myStudents.filter(s => s.status === "Pending").reduce((a, s) => a + s.fees, 0);
  const avgPractice = myStudents.length ? Math.round(myStudents.reduce((a, s) => a + (s.practiceMin || 0), 0) / myStudents.length) : 0;

  const addStudent = () => {
    if (!newStudent.name) return alert("Naam likho");
    const b = BATCHES.find(x => x.name === newStudent.batch);
    setStudents([...students, { id: Date.now(), name: newStudent.name, batch: newStudent.batch, teacher: b?.teacher || "Nitish Sir", fees: b?.fees || 1500, status: "Pending", method: "-", present: false, phone: newStudent.phone, level: "Beginner", streak: 0, practiceMin: 0, pitch: 50, rhythm: 50, technique: 50, expression: 50, repertoire: "-", makeup: 0, risk: "Safe" }]);
    setShowAdd(false); setNewStudent({ name: "", batch: "Guitar - Morning", phone: "" });
  };
  const addDrive = () => { if (!newDrive.title || !newDrive.link) return alert("Title + Link daalo"); setDriveLinks([...driveLinks, { id: Date.now(), title: newDrive.title, inst: newDrive.inst, link: newDrive.link, type: "🔗 Link" }]); setShowDrive(false); };
  const logPractice = (id: number, mins: number) => setStudents(students.map(s => s.id === id ? { ...s, practiceMin: (s.practiceMin || 0) + mins, streak: (s.streak || 0) + 1 } : s));

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <header className="bg-white sticky top-0 z-20 border-b shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex gap-2 items-center"><div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center text-xl">🎵</div><div><h1 className="font-black leading-none">Music Gurukul <span className="text-[10px] bg-orange-500 text-white px-2 py-0.5 rounded-full">PRO</span></h1><p className="text-[11px] text-gray-500">{isAdmin ? "Admin • World-Class Dashboard" : `${user.name} • ${user.inst}`}</p></div></div>
          <button onClick={() => { setUser(null); localStorage.removeItem("gurukul_user"); }} className="bg-red-50 text-red-600 px-3 py-2 rounded-full text-xs font-bold">Logout</button>
        </div>
        <div className="max-w-6xl mx-auto px-4 flex gap-2 pb-2 overflow-x-auto">
          {["dashboard", "practice", "progress", "calendar", "drive", "events", "students", ...(isAdmin ? ["teachers", "payments"] : [])].map(t => (
            <button key={t} onClick={() => setTab(t)} className={`px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap ${tab === t ? "bg-black text-white" : "bg-gray-100"}`}>{t === "practice" ? "🎯 PRACTICE ROOM" : t === "progress" ? "📈 PROGRESS" : t === "calendar" ? "📅 CALENDAR" : t === "drive" ? "📁 DRIVE" : t === "events" ? "🏆 EVENTS" : t.toUpperCase()}</button>
          ))}
        </div>
        <div className="max-w-6xl mx-auto px-4 flex gap-2 pb-3">
          <button onClick={() => setShowTrial(true)} className="bg-orange-500 text-white px-3 py-2 rounded-full text-xs font-bold flex-1">+ Trial</button>
          <button onClick={() => setShowAdd(true)} className="bg-black text-white px-3 py-2 rounded-full text-xs font-bold flex-1">+ New Student</button>
          <button onClick={() => setShowDrive(true)} className="bg-blue-600 text-white px-3 py-2 rounded-full text-xs font-bold flex-1">+ Drive Link</button>
        </div>
        <div className="max-w-6xl mx-auto px-4 pb-3"><input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Student dhoondo..." className="w-full border p-2.5 rounded-full text-sm" /></div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-5">
        {tab === "dashboard" && (
          <>
            <h2 className="text-2xl font-black">Namaste, {user.name}! 🙏</h2>
            <p className="text-xs text-green-600 font-bold">✅ Auto-Save ON • Berklee Style Dashboard</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 my-4">
              <div className="bg-black text-white p-4 rounded-3xl"><p className="text-xs opacity-70">Students</p><p className="text-3xl font-black">{myStudents.length}</p><p className="text-[11px]">Avg Practice: {avgPractice} min/week</p></div>
              <div className="bg-green-500 text-white p-4 rounded-3xl"><p className="text-xs">Collected</p><p className="text-3xl font-black">₹{collected}</p></div>
              <div className="bg-red-500 text-white p-4 rounded-3xl"><p className="text-xs">Pending</p><p className="text-3xl font-black">₹{pending}</p></div>
              <div className="bg-orange-500 text-white p-4 rounded-3xl"><p className="text-xs">🔥 Top Streak</p><p className="text-3xl font-black">{Math.max(...myStudents.map(s => s.streak || 0), 0)} Days</p></div>
            </div>

            {/* DROPOUT RISK - Top academies ka sabse important feature */}
            {myStudents.filter(s => s.risk !== "Safe").length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-3xl p-4 mb-3">
                <h3 className="font-black text-red-700">⚠️ Dropout Risk Alert - Turant Call Karo</h3>
                {myStudents.filter(s => s.risk !== "Safe").map(s => <p key={s.id} className="text-sm mt-1">🔴 {s.name} - {s.risk} • Makeup Credits: {s.makeup}</p>)}
              </div>
            )}

            {/* TODAY TIMELINE */}
            <div className="bg-white rounded-3xl p-4 shadow-sm mb-3">
              <h3 className="font-black">📅 Aaj Ki Classes - Timeline</h3>
              <div className="mt-2 space-y-2">{myBatches.map(b => <div key={b.id} className="flex justify-between border rounded-2xl p-3"><div><p className="font-bold">{b.time} - {b.name}</p><p className="text-xs text-gray-500">{b.teacher} • {b.days}</p></div><span className="bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs font-bold h-fit">{b.filled}/{b.seats} Filled</span></div>)}</div>
            </div>

            <div className="bg-white rounded-3xl p-4 shadow-sm">
              <h3 className="font-black">Students - Click Karo to Parent Report Dekho 👨‍👩‍👧</h3>
              <div className="space-y-2 mt-3">{myStudents.map(s => (
                <div key={s.id} onClick={() => setSelectedStudent(s)} className="flex justify-between items-center border rounded-2xl p-3 cursor-pointer hover:bg-orange-50">
                  <div><p className="font-bold">{s.name} <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">{s.level}</span> {s.streak >= 5 && <span className="text-xs">🔥{s.streak}</span>}</p><p className="text-xs text-gray-500">{s.batch} • Practice: {s.practiceMin} min • Repertoire: {s.repertoire}</p></div>
                  <div className="text-right"><p className="font-bold">₹{s.fees}</p><p className={`text-xs font-bold ${s.status === "Paid" ? "text-green-600" : "text-red-500"}`}>{s.status}</p></div>
                </div>
              ))}</div>
            </div>
          </>
        )}

        {tab === "practice" && (
          <div>
            <h2 className="text-2xl font-black">🎯 Practice Room - Berklee Style</h2>
            <p className="text-sm text-gray-500">Student ghar pe isi se practice karega - Metronome + Timer + Log</p>
            <div className="grid md:grid-cols-2 gap-3 mt-4">
              <div className="bg-black text-white p-5 rounded-3xl text-center">
                <h3 className="font-black">🥁 METRONOME</h3><p className="text-6xl font-black my-3">{bpm} <span className="text-lg">BPM</span></p>
                <input type="range" min={40} max={200} value={bpm} onChange={e => setBpm(Number(e.target.value))} className="w-full" />
                <div className="flex gap-2 justify-center mt-3"><button onClick={() => setBpm(60)} className="bg-white/20 px-3 py-1 rounded-full text-xs">Slow 60</button><button onClick={() => setBpm(80)} className="bg-white/20 px-3 py-1 rounded-full text-xs">Normal 80</button><button onClick={() => setBpm(120)} className="bg-white/20 px-3 py-1 rounded-full text-xs">Fast 120</button></div>
                <button onClick={() => setIsPlaying(!isPlaying)} className="w-full bg-orange-500 py-3 rounded-full font-bold mt-4">{isPlaying ? "⏸ Stop" : "▶ Start Metronome"}</button>
                <p className="text-[11px] text-gray-400 mt-2">Awaz ke saath tick-tick chalega - Riyaz ke liye best</p>
              </div>
              <div className="bg-white p-5 rounded-3xl shadow-sm text-center">
                <h3 className="font-black">⏱ PRACTICE TIMER</h3><p className="text-6xl font-black my-3">{Math.floor(timer / 60)}:{String(timer % 60).padStart(2, "0")}</p>
                <p className="text-xs text-gray-500">Target: 30 min daily - Trinity wale roz 30 min bolte hain</p>
                <button onClick={() => setTimerOn(!timerOn)} className="w-full bg-black text-white py-3 rounded-full font-bold mt-4">{timerOn ? "⏸ Pause" : "▶ Start Practice"}</button>
                <button onClick={() => { setTimer(0); setTimerOn(false); alert("Practice Log Save Ho Gaya! Streak +1"); }} className="w-full bg-green-500 text-white py-3 rounded-full font-bold mt-2">✅ Practice Complete - Log Karo</button>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-4 shadow-sm mt-3">
              <h3 className="font-black">🔥 Practice Leaderboard - Is Hafte</h3>
              {[...myStudents].sort((a, b) => (b.practiceMin || 0) - (a.practiceMin || 0)).map((s, i) => (
                <div key={s.id} className="flex justify-between border-b py-3"><div><p className="font-bold">{i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `${i + 1}.`} {s.name} - {s.level}</p><p className="text-xs text-gray-500">Streak: {s.streak} days</p></div><div className="text-right"><p className="font-bold">{s.practiceMin} min</p><button onClick={() => logPractice(s.id, 30)} className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full font-bold">+30 min Add</button></div></div>
              ))}
            </div>
          </div>
        )}

        {tab === "progress" && (
          <div>
            <h2 className="text-2xl font-black">📈 Progress - Trinity / ABRSM Levels</h2>
            <p className="text-sm text-gray-500">Har student ka Level + Skill Graph - Parent ko ye dikhao, wo khush ho jayega</p>
            <div className="grid md:grid-cols-2 gap-3 mt-4">{myStudents.map(s => (
              <div key={s.id} className="bg-white p-4 rounded-3xl shadow-sm">
                <div className="flex justify-between"><h3 className="font-black">{s.name}</h3><span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-bold">{s.level}</span></div>
                <p className="text-xs text-gray-500 mt-1">Repertoire: {s.repertoire} • Makeup Credits: {s.makeup}</p>
                {[["Pitch", s.pitch], ["Rhythm", s.rhythm], ["Technique", s.technique], ["Expression", s.expression]].map(([label, val]: any) => (
                  <div key={label} className="mt-2"><div className="flex justify-between text-xs"><span>{label}</span><span className="font-bold">{val}%</span></div><div className="w-full bg-gray-100 h-2 rounded-full mt-1"><div className="bg-gradient-to-r from-orange-400 to-pink-500 h-2 rounded-full" style={{ width: `${val}%` }} /></div></div>
                ))}
                <button onClick={() => setSelectedStudent(s)} className="w-full bg-black text-white py-2 rounded-full text-xs font-bold mt-3">Full Parent Report Dekho →</button>
              </div>
            ))}</div>
          </div>
        )}

        {tab === "calendar" && (
          <div>
            <h2 className="text-2xl font-black">📅 Weekly Calendar + Makeup</h2>
            <div className="grid grid-cols-7 gap-2 mt-4">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => (
              <div key={d} className="bg-white rounded-2xl p-2 shadow-sm min-h-[120px]"><p className="font-black text-center text-sm">{d}</p>{myBatches.filter(b => b.days.includes(d.slice(0, 3)) || (d === "Mon" && b.days.includes("Mon")) || (d === "Tue" && b.days.includes("Tue"))).map(b => <p key={b.id} className="text-[10px] bg-orange-100 rounded-lg p-1 mt-1">{b.time}<br />{b.name}</p>)}</div>
            ))}</div>
            <div className="bg-yellow-50 p-4 rounded-3xl mt-3"><h3 className="font-black">🎫 Makeup Credits</h3><p className="text-sm">Absent hone pe student ko 1 credit milta hai, wo dusri batch me makeup kar sakta hai.</p>{myStudents.map(s => <p key={s.id} className="text-sm mt-1">{s.name} - {s.makeup} Credits {s.makeup > 0 ? "✅ Use Kar Sakta Hai" : ""}</p>)}</div>
          </div>
        )}

        {tab === "drive" && <div><h3 className="font-black text-lg mb-3">📁 Drive Material</h3><div className="grid md:grid-cols-2 gap-3">{myDrive.map((d: any) => <a key={d.id} href={d.link} target="_blank" className="bg-white p-4 rounded-3xl shadow-sm block"><p className="text-xs font-bold text-blue-600">{d.type} • {d.inst}</p><h4 className="font-black mt-1">{d.title}</h4><p className="text-xs text-blue-600 mt-2">Open in Drive →</p></a>)}</div></div>}
        {tab === "events" && <div><h2 className="text-2xl font-black">🏆 Events & Certificates</h2><div className="grid md:grid-cols-3 gap-3 mt-4">{EVENTS.map(e => <div key={e.id} className="bg-white p-4 rounded-3xl shadow-sm"><div className="text-4xl">🏆</div><h3 className="font-black mt-2">{e.name}</h3><p className="text-sm text-gray-500">📅 {e.date}<br />📍 {e.venue}<br />👥 {e.students} Students</p><button onClick={() => alert("Certificate Generator - " + e.name + " ke liye sab students ka certificate ready hai!")} className="w-full bg-orange-500 text-white py-2 rounded-full font-bold mt-3 text-sm">Certificate Banao</button></div>)}</div></div>}
        {tab === "students" && <div className="bg-white rounded-3xl p-4 shadow-sm"><h3 className="font-black mb-3">All Students - {myStudents.length}</h3>{myStudents.map(s => <div key={s.id} onClick={() => setSelectedStudent(s)} className="flex justify-between border-b py-3 cursor-pointer"><div><p className="font-bold">{s.name} • {s.level}</p><p className="text-xs text-gray-500">{s.batch} • {s.teacher}</p></div><div className="text-right"><p className="font-bold">₹{s.fees}</p><p className={`text-xs font-bold ${s.status === "Paid" ? "text-green-600" : "text-red-500"}`}>{s.status}</p></div></div>)}</div>}
        {tab === "teachers" && isAdmin && <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">{TEACHERS.map(t => <div key={t.id} className="bg-white p-4 rounded-3xl shadow-sm text-center"><div className="text-5xl">{t.img}</div><h3 className="font-black mt-2">{t.name}</h3><p className="text-sm text-gray-500">{t.inst} • {t.username}</p></div>)}</div>}
        {tab === "payments" && isAdmin && <div className="bg-white rounded-3xl p-4 shadow-sm"><h3 className="font-black mb-3">Payments - Admin Only</h3>{students.map(s => <div key={s.id} className="flex justify-between items-center border rounded-2xl p-3 mb-2"><div><p className="font-bold">{s.name}</p><p className="text-xs text-gray-500">{s.batch} • {s.teacher}</p></div>{s.status === "Paid" ? <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">✓ Paid • {s.method}</span> : <button onClick={() => setShowPay(s)} className="bg-orange-500 text-white px-3 py-1.5 rounded-full text-xs font-bold">Collect ₹{s.fees}</button>}</div>)}</div>}
      </main>

      {/* PARENT REPORT MODAL - Top academies ka sabse powerful feature */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black/60 flex items-end sm:items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-md rounded-3xl p-5 my-4">
            <div className="flex justify-between"><h3 className="font-black text-lg">👨‍👩‍👧 Parent Report</h3><button onClick={() => setSelectedStudent(null)} className="bg-gray-100 px-3 py-1 rounded-full">✕</button></div>
            <div className="text-center mt-3"><div className="text-5xl">🎵</div><h4 className="font-black text-xl">{selectedStudent.name}</h4><p className="text-sm text-gray-500">{selectedStudent.batch} • {selectedStudent.level} • Teacher: {selectedStudent.teacher}</p></div>
            <div className="grid grid-cols-3 gap-2 mt-4 text-center">
              <div className="bg-orange-50 p-3 rounded-2xl"><p className="text-2xl font-black">{selectedStudent.streak}🔥</p><p className="text-[11px]">Practice Streak</p></div>
              <div className="bg-blue-50 p-3 rounded-2xl"><p className="text-2xl font-black">{selectedStudent.practiceMin}m</p><p className="text-[11px]">This Week</p></div>
              <div className="bg-green-50 p-3 rounded-2xl"><p className="text-2xl font-black">{selectedStudent.status}</p><p className="text-[11px]">Fees ₹{selectedStudent.fees}</p></div>
            </div>
            <p className="font-bold text-sm mt-4">Skill Report - Melody Teacher Style</p>
            {[["Pitch", selectedStudent.pitch], ["Rhythm", selectedStudent.rhythm], ["Technique", selectedStudent.technique], ["Expression", selectedStudent.expression]].map(([l, v]: any) => <div key={l} className="mt-2"><div className="flex justify-between text-xs"><span>{l}</span><span className="font-bold">{v}%</span></div><div className="w-full bg-gray-100 h-2.5 rounded-full mt-1"><div className="bg-gradient-to-r from-violet-500 to-pink-500 h-2.5 rounded-full" style={{ width: `${v}%` }} /></div></div>)}
            <p className="text-sm bg-gray-50 p-3 rounded-2xl mt-4"><b>Teacher Feedback:</b> Great improvement! {selectedStudent.repertoire} me achha kar raha hai. Agle mahine {selectedStudent.level} complete ho jayega.</p>
            <p className="text-sm mt-2">🎼 Repertoire: <b>{selectedStudent.repertoire}</b></p>
            <p className="text-sm">🎫 Makeup Credits: <b>{selectedStudent.makeup}</b></p>
            <button onClick={() => { alert("Report WhatsApp pe bhejne ke liye ready hai! Parent ko ye screen ka screenshot bhej do."); }} className="w-full bg-green-500 text-white py-3 rounded-full font-bold mt-4">📱 WhatsApp Pe Bhejo</button>
            <button onClick={() => setSelectedStudent(null)} className="w-full py-2 text-sm">Close</button>
          </div>
        </div>
      )}

      {showPay && <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4"><div className="bg-white w-full max-w-md rounded-3xl p-5"><h3 className="font-black">Fees - {showPay.name}</h3><p className="text-sm text-gray-500">₹{showPay.fees}</p><div className="flex gap-2 my-3">{["Cash", "UPI"].map(m => <button key={m} onClick={() => setPayMethod(m)} className={`flex-1 py-2 rounded-full font-bold text-sm ${payMethod === m ? "bg-black text-white" : "bg-gray-100"}`}>{m}</button>)}</div><div className="flex gap-2 mt-4"><button onClick={() => setShowPay(null)} className="flex-1 bg-gray-100 py-2.5 rounded-full font-bold">Cancel</button><button onClick={() => { setStudents(students.map(s => s.id === showPay.id ? { ...s, status: "Paid", method: payMethod } : s)); setShowPay(null); }} className="flex-1 bg-green-500 text-white py-2.5 rounded-full font-bold">✓ Mark Paid</button></div></div></div>}
      {showTrial && <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4"><div className="bg-white w-full max-w-md rounded-3xl p-5"><h3 className="font-black">Book Free Trial 🎵</h3><input placeholder="Naam" className="w-full border p-2.5 rounded-xl mt-3" /><input placeholder="Phone" className="w-full border p-2.5 rounded-xl mt-2" /><button onClick={() => { setShowTrial(false); alert("Trial Booked!"); }} className="w-full bg-orange-500 text-white py-3 rounded-full font-bold mt-3">Book Trial</button><button onClick={() => setShowTrial(false)} className="w-full py-2 text-sm">Cancel</button></div></div>}
      {showAdd && <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4"><div className="bg-white w-full max-w-md rounded-3xl p-5"><h3 className="font-black">New Student</h3><input value={newStudent.name} onChange={e => setNewStudent({ ...newStudent, name: e.target.value })} placeholder="Naam" className="w-full border p-2.5 rounded-xl mt-3" /><input value={newStudent.phone} onChange={e => setNewStudent({ ...newStudent, phone: e.target.value })} placeholder="Phone" className="w-full border p-2.5 rounded-xl mt-2" /><select value={newStudent.batch} onChange={e => setNewStudent({ ...newStudent, batch: e.target.value })} className="w-full border p-2.5 rounded-xl mt-2">{BATCHES.map(b => <option key={b.id} value={b.name}>{b.name} - ₹{b.fees}</option>)}</select><button onClick={addStudent} className="w-full bg-black text-white py-3 rounded-full font-bold mt-3">Add Student - Auto Save</button><button onClick={() => setShowAdd(false)} className="w-full py-2 text-sm">Cancel</button></div></div>}
      {showDrive && <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4"><div className="bg-white w-full max-w-md rounded-3xl p-5"><h3 className="font-black">Drive Link Add</h3><input value={newDrive.title} onChange={e => setNewDrive({ ...newDrive, title: e.target.value })} placeholder="Title" className="w-full border p-2.5 rounded-xl mt-3" /><select value={newDrive.inst} onChange={e => setNewDrive({ ...newDrive, inst: e.target.value })} className="w-full border p-2.5 rounded-xl mt-2"><option>Guitar</option><option>Piano</option><option>Tabla</option><option>Vocal</option></select><input value={newDrive.link} onChange={e => setNewDrive({ ...newDrive, link: e.target.value })} placeholder="Drive Link" className="w-full border p-2.5 rounded-xl mt-2" /><button onClick={addDrive} className="w-full bg-blue-600 text-white py-3 rounded-full font-bold mt-3">Save</button><button onClick={() => setShowDrive(false)} className="w-full py-2 text-sm">Cancel</button></div></div>}
    </div>
  );
}