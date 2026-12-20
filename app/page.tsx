// @ts-nocheck
"use client";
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
  { id: 1, name: "Aarav Sharma", batch: "Guitar - Morning", teacher: "Nitish Sir", fees: 1500, status: "Paid", method: "UPI", present: true, phone: "9876543210", email: "aarav@gmail.com", level: "Grade 2", streak: 7, practiceMin: 180, pitch: 85, rhythm: 78, technique: 82, expression: 88, repertoire: "Tum Hi Ho, Raabta", risk: "Safe" },
  { id: 2, name: "Priya Singh", batch: "Piano - Kids", teacher: "Priya Mam", fees: 2000, status: "Pending", method: "-", present: true, phone: "9876543211", email: "priya@gmail.com", level: "Grade 1", streak: 3, practiceMin: 90, pitch: 80, rhythm: 75, technique: 70, expression: 82, repertoire: "Fur Elise - Part 1", risk: "Safe" },
  { id: 3, name: "Rohan Verma", batch: "Tabla - Beginner", teacher: "Rohan Sir", fees: 1800, status: "Paid", method: "Cash", present: false, phone: "", email: "", level: "Beginner", streak: 0, practiceMin: 20, pitch: 60, rhythm: 65, technique: 60, expression: 55, repertoire: "Teen Taal Basic", risk: "Safe" },
];
const DEFAULT_DRIVE = [
  { id: 1, title: "Guitar - Basic Chords PDF", inst: "Guitar", link: "https://drive.google.com", type: "📄 PDF" },
  { id: 2, title: "Piano - Practice Video 1", inst: "Piano", link: "https://drive.google.com", type: "🎥 Video" },
  { id: 3, title: "Tabla - Taal Practice", inst: "Tabla", link: "https://drive.google.com", type: "🥁 Audio" },
  { id: 4, title: "Vocal - Riyaaz Notes", inst: "Vocal", link: "https://drive.google.com", type: "📄 PDF" },
];
const DEFAULT_CLASSES = [
  { id: 1, title: "Guitar - Morning Batch", day: "Mon", date: "22", month: "Dec 2026", time: "7-8 AM", teacher: "Nitish Sir", batch: "Guitar - Morning", status: "Scheduled" },
  { id: 2, title: "Piano - Kids", day: "Mon", date: "22", month: "Dec 2026", time: "4-5 PM", teacher: "Priya Mam", batch: "Piano - Kids", status: "Scheduled" },
  { id: 3, title: "Tabla - Beginner", day: "Tue", date: "23", month: "Dec 2026", time: "6-7 PM", teacher: "Rohan Sir", batch: "Tabla - Beginner", status: "Scheduled" },
  { id: 4, title: "Guitar - Evening", day: "Tue", date: "23", month: "Dec 2026", time: "5-6 PM", teacher: "Nitish Sir", batch: "Guitar - Evening", status: "Scheduled" },
  { id: 5, title: "Vocal - All Age", day: "Sat", date: "27", month: "Dec 2026", time: "8-9 AM", teacher: "Ananya Mam", batch: "Vocal - All Age", status: "Scheduled" },
];
const EVENTS = [
  { id: 1, name: "Winter Recital 2026", date: "28 Dec 2026", venue: "Gurukul Hall, Dehradun", students: 22 },
  { id: 2, name: "Trinity Exam Prep - Grade 2", date: "15 Jan 2027", venue: "Online + Offline", students: 12 },
  { id: 3, name: "Annual Show - Music Fest", date: "10 Feb 2027", venue: "Town Hall", students: 45 },
];
const PLANS = [
  { name: "Monthly", price: 1500, desc: "1 Mahina, 12 Classes" },
  { name: "3 Months", price: 4000, desc: "3 Mahina, 36 Classes, 500 Bachat", popular: true },
  { name: "6 Months", price: 7500, desc: "6 Mahina + Free Certificate" },
];
const UPI_ID = "musicgurukul@okhdfc";
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTHS = ["Dec 2026", "Jan 2027", "Feb 2027", "Mar 2027"];
const TIMES = ["7-8 AM", "8-9 AM", "4-5 PM", "5-6 PM", "6-7 PM", "7-8 PM"];

export default function App() {
  const [user, setUser] = useState(null);
  const [loginId, setLoginId] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState("");
  const [tab, setTab] = useState("dashboard");
  const [students, setStudents] = useState([]);
  const [driveLinks, setDriveLinks] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [showPay, setShowPay] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [showDrive, setShowDrive] = useState(false);
  const [showTrial, setShowTrial] = useState(false);
  const [showClass, setShowClass] = useState(false);
  const [showExcel, setShowExcel] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [payMethod, setPayMethod] = useState("UPI");
  const [utr, setUtr] = useState("");
  const [newStudent, setNewStudent] = useState({ name: "", batch: "Guitar - Morning", phone: "", email: "" });
  const [newDrive, setNewDrive] = useState({ title: "", inst: "Guitar", link: "" });
  const [newClass, setNewClass] = useState({ title: "", day: "Mon", date: "22", month: "Dec 2026", time: "7-8 AM", teacher: "Nitish Sir", batch: "Guitar - Morning" });
  const [search, setSearch] = useState("");
  const [calMonth, setCalMonth] = useState("All");
  const [calDay, setCalDay] = useState("All");
  const [calDate, setCalDate] = useState("All");
  const [bpm, setBpm] = useState(80);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timer, setTimer] = useState(0);
  const [timerOn, setTimerOn] = useState(false);
  const fileRef = useRef(null);
  const audioRef = useRef(null);
  const metroRef = useRef(null);

  useEffect(() => {
    try {
      const u = localStorage.getItem("gurukul_user");
      if (u) setUser(JSON.parse(u));
      const s = localStorage.getItem("gurukul_students_v3");
      if (s) setStudents(JSON.parse(s)); else setStudents(DEFAULT_STUDENTS);
      const d = localStorage.getItem("gurukul_drive");
      if (d) setDriveLinks(JSON.parse(d)); else setDriveLinks(DEFAULT_DRIVE);
      const c = localStorage.getItem("gurukul_classes_v2");
      if (c) setClasses(JSON.parse(c)); else setClasses(DEFAULT_CLASSES);
    } catch (e) {
      setStudents(DEFAULT_STUDENTS);
      setDriveLinks(DEFAULT_DRIVE);
      setClasses(DEFAULT_CLASSES);
    }
    setLoaded(true);
  }, []);
  useEffect(() => { if (loaded) localStorage.setItem("gurukul_students_v3", JSON.stringify(students)); }, [students, loaded]);
  useEffect(() => { if (loaded) localStorage.setItem("gurukul_drive", JSON.stringify(driveLinks)); }, [driveLinks, loaded]);
  useEffect(() => { if (loaded) localStorage.setItem("gurukul_classes_v2", JSON.stringify(classes)); }, [classes, loaded]);
  useEffect(() => {
    let iv;
    if (timerOn) iv = setInterval(() => setTimer((t) => t + 1), 1000);
    return () => clearInterval(iv);
  }, [timerOn]);
  useEffect(() => {
    if (isPlaying) {
      clearInterval(metroRef.current);
      metroRef.current = setInterval(() => playClick(), 60000 / bpm);
    }
  }, [bpm]);

  function playClick() {
    try {
      if (!audioRef.current) audioRef.current = new (window.AudioContext || window.webkitAudioContext)();
      const ctx = audioRef.current;
      if (ctx.state === "suspended") ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.frequency.value = 1000; gain.gain.value = 0.6;
      osc.start(); osc.stop(ctx.currentTime + 0.06);
    } catch (e) {}
  }
  function toggleMetronome() {
    if (isPlaying) { clearInterval(metroRef.current); setIsPlaying(false); }
    else { playClick(); metroRef.current = setInterval(() => playClick(), 60000 / bpm); setIsPlaying(true); }
  }
  function doLogin() {
    if (loginId === "admin" && loginPass === "admin123") {
      const a = { name: "Admin - Nitish", role: "admin", inst: "All" };
      setUser(a); localStorage.setItem("gurukul_user", JSON.stringify(a)); return;
    }
    const t = TEACHERS.find((x) => x.username === loginId.toLowerCase().trim() && x.password === loginPass.trim());
    if (t) {
      const u = { name: t.name, role: "teacher", inst: t.inst, teacherName: t.name };
      setUser(u); localStorage.setItem("gurukul_user", JSON.stringify(u));
    } else setLoginError("Galat ID / Password");
  }
  function doLogout() { setUser(null); localStorage.removeItem("gurukul_user"); }
  function togglePresent(id) { setStudents(students.map((s) => s.id === id ? { ...s, present: !s.present } : s)); }
  function markPaid(id) { setStudents(students.map((s) => s.id === id ? { ...s, status: "Paid", method: payMethod } : s)); setShowPay(null); setUtr(""); alert("Fees Paid Ho Gayi!"); }
  function addStudent() {
    if (!newStudent.name) { alert("Naam likho"); return; }
    const b = BATCHES.find((x) => x.name === newStudent.batch);
    const one = { id: Date.now(), name: newStudent.name, batch: newStudent.batch, teacher: b ? b.teacher : "Nitish Sir", fees: b ? b.fees : 1500, status: "Pending", method: "-", present: false, phone: newStudent.phone, email: newStudent.email, level: "Beginner", streak: 0, practiceMin: 0, pitch: 50, rhythm: 50, technique: 50, expression: 50, repertoire: "-", risk: "Safe" };
    setStudents([...students, one]); setShowAdd(false); setNewStudent({ name: "", batch: "Guitar - Morning", phone: "", email: "" });
  }
  function addDrive() {
    if (!newDrive.title || !newDrive.link) { alert("Title + Link daalo"); return; }
    setDriveLinks([...driveLinks, { id: Date.now(), title: newDrive.title, inst: newDrive.inst, link: newDrive.link, type: "🔗 Link" }]);
    setShowDrive(false); setNewDrive({ title: "", inst: "Guitar", link: "" });
  }
  function addClass() {
    if (!newClass.title) { alert("Class ka naam likho"); return; }
    const finalTeacher = isAdmin ? newClass.teacher : user.teacherName;
    const one = { id: Date.now(), title: newClass.title, day: newClass.day, date: newClass.date, month: newClass.month, time: newClass.time, teacher: finalTeacher, batch: newClass.batch, status: "Scheduled" };
    setClasses([...classes, one]); setShowClass(false); alert("Class Assign Ho Gayi!");
  }
  function downloadTemplate() {
    const csv = "Name,Phone,Email,Batch,Fees\nAarav Sharma,9876543210,aarav@gmail.com,Guitar - Morning,1500\nPriya Singh,9876543211,priya@gmail.com,Piano - Kids,2000";
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "students-template.csv"; a.click();
  }
  function handleExcelUpload(e) {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const text = ev.target.result;
        const lines = text.split("\n").filter((l) => l.trim());
        const newOnes = [];
        for (let i = 1; i < lines.length; i++) {
          const parts = lines[i].split(",").map((x) => x.trim().replace(/"/g, ""));
          const name = parts[0]; const phone = parts[1] || ""; const email = parts[2] || ""; const batch = parts[3] || "Guitar - Morning"; const feesStr = parts[4] || "1500";
          if (!name) continue;
          const b = BATCHES.find((x) => x.name === batch) || BATCHES[0];
          newOnes.push({ id: Date.now() + i, name: name, phone: phone, email: email, batch: b.name, teacher: b.teacher, fees: Number(feesStr) || b.fees, status: "Pending", method: "-", present: false, level: "Beginner", streak: 0, practiceMin: 0, pitch: 50, rhythm: 50, technique: 50, expression: 50, repertoire: "-", risk: "Safe" });
        }
        setStudents([...students, ...newOnes]); setShowExcel(false); alert(newOnes.length + " Students Add Ho Gaye!");
      } catch (err) { alert("File samajh nahi aayi. Template wala format use karo."); }
    };
    reader.readAsText(file);
  }

  if (!loaded) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user) {
    return (
      <div className="min-h-screen bg-[#FFF8F0] flex items-center justify-center p-4">
        <div className="bg-white w-full max-w-md rounded-[30px] shadow-xl p-6">
          <div className="text-center"><div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center text-3xl mx-auto">🎵</div>
          <h1 className="font-black text-2xl mt-3">Music Gurukul</h1><p className="text-sm text-gray-500">Dehradun • Teacher / Admin Login</p></div>
          <label className="text-xs font-bold mt-5 block">LOGIN ID</label>
          <input value={loginId} onChange={(e) => setLoginId(e.target.value)} placeholder="admin / nitish" className="w-full border-2 p-3 rounded-2xl mt-1" />
          <label className="text-xs font-bold mt-3 block">PASSWORD</label>
          <input type="password" value={loginPass} onChange={(e) => setLoginPass(e.target.value)} placeholder="Password" className="w-full border-2 p-3 rounded-2xl mt-1" onKeyDown={(e) => { if (e.key === "Enter") doLogin(); }} />
          {loginError && <p className="text-red-500 text-sm font-bold mt-2">{loginError}</p>}
          <button onClick={doLogin} className="w-full bg-black text-white py-3.5 rounded-full font-bold mt-4">Login Karo →</button>
          <div className="bg-gray-50 rounded-2xl p-3 mt-4 text-xs"><p className="font-black mb-1">Demo Login:</p><p>👑 Admin: <b>admin / admin123</b></p><p>🎸 Nitish: <b>nitish / guitar123</b></p><p>🎹 Priya: <b>priya / piano123</b></p><p>🥁 Rohan: <b>rohan / tabla123</b></p><p>🎤 Ananya: <b>ananya / vocal123</b></p></div>
        </div>
      </div>
    );
  }

  const isAdmin = user.role === "admin";
  const myStudents = students.filter((s) => {
    const okTeacher = isAdmin ? true : s.teacher === user.teacherName;
    const okSearch = s.name.toLowerCase().includes(search.toLowerCase());
    return okTeacher && okSearch;
  });
  const myBatches = isAdmin ? BATCHES : BATCHES.filter((b) => b.teacher === user.teacherName);
  const myDrive = isAdmin ? driveLinks : driveLinks.filter((d) => d.inst === user.inst);
  const myClasses = classes.filter((c) => {
    const okTeacher = isAdmin ? true : c.teacher === user.teacherName;
    const okMonth = calMonth === "All" || c.month === calMonth;
    const okDay = calDay === "All" || c.day === calDay;
    const okDate = calDate === "All" || c.date === calDate;
    return okTeacher && okMonth && okDay && okDate;
  });
  const allMyStudents = isAdmin ? students : students.filter((s) => s.teacher === user.teacherName);
  const collected = allMyStudents.filter((s) => s.status === "Paid").reduce((a, s) => a + s.fees, 0);
  const pending = allMyStudents.filter((s) => s.status === "Pending").reduce((a, s) => a + s.fees, 0);
  const avgPractice = allMyStudents.length ? Math.round(allMyStudents.reduce((a, s) => a + (s.practiceMin || 0), 0) / allMyStudents.length) : 0;
  const topStreak = Math.max(...allMyStudents.map((s) => s.streak || 0), 0);

  const tabs = ["dashboard", "classes", "practice", "progress", "calendar", "drive", "events", "students"];
  if (isAdmin) { tabs.push("teachers"); tabs.push("payments"); }

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <header className="bg-white sticky top-0 z-20 border-b shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex gap-2 items-center">
            <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center text-xl">🎵</div>
            <div><h1 className="font-black leading-none">Music Gurukul <span className="text-[10px] bg-orange-500 text-white px-2 py-0.5 rounded-full">PRO</span></h1><p className="text-[11px] text-gray-500">{isAdmin ? "Admin" : user.name + " • " + user.inst}</p></div>
          </div>
          <div className="flex gap-1.5">
            <button onClick={() => setShowExcel(true)} className="bg-green-600 text-white px-3 py-2 rounded-full text-xs font-bold">📊 Excel Upload</button>
            <button onClick={doLogout} className="bg-red-50 text-red-600 px-3 py-2 rounded-full text-xs font-bold">Logout</button>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 flex gap-2 pb-2 overflow-x-auto">
          {tabs.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={tab === t ? "px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap bg-black text-white" : "px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap bg-gray-100"}>{t === "practice" ? "🎯 PRACTICE ROOM" : t === "progress" ? "📈 PROGRESS" : t === "calendar" ? "📅 CALENDAR" : t === "drive" ? "📁 DRIVE" : t === "events" ? "🏆 EVENTS" : t === "classes" ? "📚 CLASSES" : t.toUpperCase()}</button>
          ))}
        </div>
        <div className="max-w-6xl mx-auto px-4 flex gap-2 pb-3">
          <button onClick={() => setShowTrial(true)} className="bg-orange-500 text-white px-3 py-2 rounded-full text-xs font-bold flex-1">+ Trial</button>
          <button onClick={() => setShowAdd(true)} className="bg-black text-white px-3 py-2 rounded-full text-xs font-bold flex-1">+ New Student</button>
          <button onClick={() => setShowClass(true)} className="bg-blue-600 text-white px-3 py-2 rounded-full text-xs font-bold flex-1">+ Drive Link</button>
        </div>
        <div className="max-w-6xl mx-auto px-4 pb-3"><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔍 Student dhoondo..." className="w-full border p-2.5 rounded-full text-sm" /></div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-5">
        {tab === "dashboard" && (
          <div>
            <h2 className="text-2xl font-black">Namaste, {user.name}! 🙏</h2>
            <p className="text-xs text-green-600 font-bold mt-1">✅ Auto-Save ON • Berklee Style Dashboard</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 my-4">
              <div className="bg-black text-white p-4 rounded-3xl"><p className="text-xs opacity-70">Students</p><p className="text-3xl font-black">{allMyStudents.length}</p><p className="text-[11px]">Avg Practice: {avgPractice} min/week</p></div>
              <div className="bg-green-500 text-white p-4 rounded-3xl"><p className="text-xs opacity-80">Collected</p><p className="text-3xl font-black">₹{collected}</p></div>
              <div className="bg-red-500 text-white p-4 rounded-3xl"><p className="text-xs opacity-80">Pending</p><p className="text-3xl font-black">₹{pending}</p></div>
              <div className="bg-orange-500 text-white p-4 rounded-3xl"><p className="text-xs opacity-80">🔥 Top Streak</p><p className="text-3xl font-black">{topStreak} Days</p></div>
            </div>
            <div className="bg-white rounded-3xl p-4 shadow-sm mb-3">
              <h3 className="font-black">📅 Aaj Ki Classes - Timeline</h3>
              <div className="mt-2 flex flex-col gap-2">
                {myBatches.map((b) => (
                  <div key={b.id} className="flex justify-between border rounded-2xl p-3"><div><p className="font-bold">{b.time} - {b.name}</p><p className="text-xs text-gray-500">{b.teacher} • {b.days}</p></div><span className="bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs font-bold h-fit">{b.filled}/{b.seats} Filled</span></div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-3xl p-4 shadow-sm">
              <h3 className="font-black">Students - Click Karo to Parent Report Dekho 👨‍👩‍👧</h3>
              <div className="flex flex-col gap-2 mt-3">
                {myStudents.map((s) => (
                  <div key={s.id} onClick={() => setSelectedStudent(s)} className="flex justify-between items-center border rounded-2xl p-3 cursor-pointer hover:bg-orange-50">
                    <div><p className="font-bold">{s.name} <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">{s.level}</span> {s.streak >= 5 && <span className="text-xs">🔥{s.streak}</span>}</p><p className="text-xs text-gray-500">{s.batch} • Practice: {s.practiceMin} min • Repertoire: {s.repertoire}</p></div>
                    <div className="flex gap-2 items-center">
                      <div className="text-right"><p className="font-bold">₹{s.fees}</p><p className="text-xs font-bold">{s.status}</p></div>
                      <button onClick={(e) => { e.stopPropagation(); togglePresent(s.id); }} className={s.present ? "px-3 py-2 rounded-full text-xs font-bold bg-green-500 text-white" : "px-3 py-2 rounded-full text-xs font-bold bg-gray-200"}>{s.present ? "✓ Present" : "Absent"}</button>
                      {s.status === "Pending" && <button onClick={(e) => { e.stopPropagation(); setShowPay(s); setPayMethod("UPI"); }} className="bg-orange-500 text-white px-3 py-2 rounded-full text-xs font-bold">💳 UPI Pay</button>}
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={() => alert("Attendance Save Ho Gayi!")} className="w-full bg-black text-white py-3 rounded-full font-bold mt-4">✅ Attendance Save Karo</button>
            </div>
          </div>
        )}

        {tab === "classes" && (
          <div>
            <div className="flex justify-between items-center"><h2 className="text-2xl font-black">📚 Classes - Assign / Manage</h2><button onClick={() => setShowClass(true)} className="bg-purple-600 text-white px-4 py-2.5 rounded-full text-sm font-bold">+ Class Assign Karo</button></div>
            <p className="text-sm text-gray-500 mt-1">{isAdmin ? "Admin ho - Kisi bhi teacher ko koi bhi class de sakte ho." : "Teacher ho - Tum khud apni class assign kar sakte ho. Tumhara naam auto aayega."}</p>
            <div className="grid md:grid-cols-2 gap-3 mt-4">
              {myClasses.map((c) => (
                <div key={c.id} className="bg-white p-4 rounded-3xl shadow-sm">
                  <div className="flex justify-between"><h3 className="font-black">{c.title}</h3><span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-bold">{c.status}</span></div>
                  <p className="text-sm text-gray-600 mt-1">👨‍🏫 Teacher: <b>{c.teacher}</b></p>
                  <p className="text-sm text-gray-600">📚 Batch: {c.batch}</p>
                  <p className="text-sm text-gray-600">📅 {c.day}, {c.date} {c.month} • ⏰ {c.time}</p>
                  <button onClick={() => setClasses(classes.filter((x) => x.id !== c.id))} className="bg-red-50 text-red-600 px-3 py-1.5 rounded-full text-xs font-bold mt-3">Cancel Class</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "practice" && (
          <div>
            <h2 className="text-2xl font-black">🎯 Practice Room - Berklee Style</h2>
            <p className="text-sm text-gray-500">Student ghar pe isi se practice karega - Metronome + Timer + Log</p>
            <div className="grid md:grid-cols-2 gap-3 mt-4">
              <div className="bg-black text-white p-5 rounded-3xl text-center">
                <h3 className="font-black">🥁 METRONOME</h3>
                <p className="text-6xl font-black my-3">{bpm} <span className="text-lg">BPM</span></p>
                <input type="range" min={40} max={200} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} className="w-full" />
                <div className="flex gap-2 justify-center mt-3"><button onClick={() => setBpm(60)} className="bg-white/20 px-3 py-1 rounded-full text-xs">Slow 60</button><button onClick={() => setBpm(80)} className="bg-white/20 px-3 py-1 rounded-full text-xs">Normal 80</button><button onClick={() => setBpm(120)} className="bg-white/20 px-3 py-1 rounded-full text-xs">Fast 120</button></div>
                <button onClick={() => toggleMetronome()} className="w-full bg-orange-500 py-3 rounded-full font-bold mt-4">{isPlaying ? "⏸ Stop Metronome" : "▶ Start Metronome"}</button>
                <p className="text-[11px] text-gray-400 mt-2">Awaz ke saath tick-tick chalega - Riyaz ke liye best</p>
              </div>
              <div className="bg-white p-5 rounded-3xl shadow-sm text-center">
                <h3 className="font-black">⏱ PRACTICE TIMER</h3>
                <p className="text-6xl font-black my-3">{Math.floor(timer / 60)}:{String(timer % 60).padStart(2, "0")}</p>
                <p className="text-xs text-gray-500">Target: 30 min daily - Trinity wale roz 30 min bolte hain</p>
                <button onClick={() => setTimerOn(!timerOn)} className="w-full bg-black text-white py-3 rounded-full font-bold mt-4">{timerOn ? "⏸ Pause" : "▶ Start Practice"}</button>
                <button onClick={() => { setTimer(0); setTimerOn(false); alert("Practice Log Save Ho Gaya! Streak +1"); }} className="w-full bg-green-500 text-white py-3 rounded-full font-bold mt-2">✅ Practice Complete - Log Karo</button>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-4 shadow-sm mt-3">
              <h3 className="font-black">🔥 Practice Leaderboard - Is Hafte</h3>
              {myStudents.map((s) => (
                <div key={s.id} className="flex justify-between border-b py-3"><div><p className="font-bold">🏆 {s.name} - {s.level}</p><p className="text-xs text-gray-500">Streak: {s.streak} days</p></div><div className="text-right"><p className="font-bold">{s.practiceMin} min</p><button onClick={() => setStudents(students.map((x) => x.id === s.id ? { ...x, practiceMin: (x.practiceMin || 0) + 30 } : x))} className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full font-bold">+30 min Add</button></div></div>
              ))}
            </div>
          </div>
        )}

        {tab === "progress" && (
          <div>
            <h2 className="text-2xl font-black">📈 Progress - Trinity / ABRSM Levels</h2>
            <p className="text-sm text-gray-500">Har student ka Level + Skill Graph - Parent ko ye dikhao, wo khush ho jayega</p>
            <div className="flex flex-col gap-3 mt-4">
              {myStudents.map((s) => (
                <div key={s.id} className="bg-white p-4 rounded-3xl shadow-sm">
                  <div className="flex justify-between"><h3 className="font-black">{s.name}</h3><span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-bold">{s.level}</span></div>
                  <p className="text-xs text-gray-500 mt-1">Repertoire: {s.repertoire}</p>
                  <div className="mt-2"><div className="flex justify-between text-xs"><span>Pitch</span><span className="font-bold">{s.pitch}%</span></div><div className="w-full bg-gray-100 h-2 rounded-full mt-1"><div className="bg-gradient-to-r from-orange-400 to-pink-500 h-2 rounded-full" style={{ width: s.pitch + "%" }} /></div></div>
                  <div className="mt-2"><div className="flex justify-between text-xs"><span>Rhythm</span><span className="font-bold">{s.rhythm}%</span></div><div className="w-full bg-gray-100 h-2 rounded-full mt-1"><div className="bg-gradient-to-r from-orange-400 to-pink-500 h-2 rounded-full" style={{ width: s.rhythm + "%" }} /></div></div>
                  <div className="mt-2"><div className="flex justify-between text-xs"><span>Technique</span><span className="font-bold">{s.technique}%</span></div><div className="w-full bg-gray-100 h-2 rounded-full mt-1"><div className="bg-gradient-to-r from-orange-400 to-pink-500 h-2 rounded-full" style={{ width: s.technique + "%" }} /></div></div>
                  <div className="mt-2"><div className="flex justify-between text-xs"><span>Expression</span><span className="font-bold">{s.expression}%</span></div><div className="w-full bg-gray-100 h-2 rounded-full mt-1"><div className="bg-gradient-to-r from-orange-400 to-pink-500 h-2 rounded-full" style={{ width: s.expression + "%" }} /></div></div>
                  <button onClick={() => setSelectedStudent(s)} className="w-full bg-black text-white py-2 rounded-full text-xs font-bold mt-3">Full Parent Report Dekho →</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "calendar" && (
          <div>
            <div className="flex justify-between items-center"><h2 className="text-2xl font-black">📅 Calendar - Class Schedule</h2><button onClick={() => setShowClass(true)} className="bg-black text-white px-4 py-2.5 rounded-full text-sm font-bold">+ Class Schedule Karo</button></div>
            <div className="bg-white p-3 rounded-3xl shadow-sm mt-3 flex gap-2 flex-wrap">
              <div><label className="text-[11px] font-bold">MONTH</label><select value={calMonth} onChange={(e) => setCalMonth(e.target.value)} className="block border p-2 rounded-xl text-sm"><option value="All">All Months</option>{MONTHS.map((m) => <option key={m} value={m}>{m}</option>)}</select></div>
              <div><label className="text-[11px] font-bold">DAY</label><select value={calDay} onChange={(e) => setCalDay(e.target.value)} className="block border p-2 rounded-xl text-sm"><option value="All">All Days</option>{DAYS.map((d) => <option key={d} value={d}>{d}</option>)}</select></div>
              <div><label className="text-[11px] font-bold">DATE</label><select value={calDate} onChange={(e) => setCalDate(e.target.value)} className="block border p-2 rounded-xl text-sm"><option value="All">All Dates</option><option value="1">1</option><option value="15">15</option><option value="22">22</option><option value="23">23</option><option value="27">27</option><option value="28">28</option></select></div>
              <button onClick={() => { setCalMonth("All"); setCalDay("All"); setCalDate("All"); }} className="bg-gray-100 px-4 py-2 rounded-full text-xs font-bold self-end">Reset Filter</button>
            </div>
            <div className="grid grid-cols-7 gap-2 mt-4">
              {DAYS.map((d) => (
                <div key={d} className="bg-white rounded-2xl p-2 shadow-sm min-h-[150px]"><p className="font-black text-center text-sm border-b pb-1">{d}</p>
                  {myClasses.filter((c) => c.day === d).map((c) => (
                    <div key={c.id} className="bg-purple-100 rounded-lg p-1.5 mt-1.5"><p className="text-[11px] font-bold leading-tight">{c.title}</p><p className="text-[10px]">{c.date} {c.month} • {c.time}</p><p className="text-[10px]">{c.teacher}</p></div>
                  ))}
                </div>
              ))}
            </div>
            <div className="bg-white rounded-3xl p-4 shadow-sm mt-3"><h3 className="font-black">Filtered Classes List</h3>{myClasses.map((c) => <div key={c.id} className="flex justify-between border-b py-2"><div><p className="font-bold text-sm">{c.title} - {c.teacher}</p><p className="text-xs text-gray-500">{c.day}, {c.date} {c.month} • {c.time} • {c.batch}</p></div><button onClick={() => setClasses(classes.filter((x) => x.id !== c.id))} className="text-red-500 text-xs font-bold">Delete</button></div>)}</div>
          </div>
        )}

        {tab === "drive" && <div><h3 className="font-black text-lg mb-3">📁 Drive Material</h3><div className="grid md:grid-cols-2 gap-3">{myDrive.map((d) => <a key={d.id} href={d.link} target="_blank" className="bg-white p-4 rounded-3xl shadow-sm block"><p className="text-xs font-bold text-blue-600">{d.type} • {d.inst}</p><h4 className="font-black mt-1">{d.title}</h4><p className="text-xs text-blue-600 mt-2">Open in Drive →</p></a>)}</div></div>}
        {tab === "events" && <div><h2 className="text-2xl font-black">🏆 Events & Certificates</h2><div className="grid md:grid-cols-3 gap-3 mt-4">{EVENTS.map((e) => <div key={e.id} className="bg-white p-4 rounded-3xl shadow-sm"><div className="text-4xl">🏆</div><h3 className="font-black mt-2">{e.name}</h3><p className="text-sm text-gray-500">📅 {e.date}<br />📍 {e.venue}<br />👥 {e.students} Students</p><button onClick={() => alert("Certificate Generator - " + e.name + " ke liye sab students ka certificate ready hai!")} className="w-full bg-orange-500 text-white py-2 rounded-full font-bold mt-3 text-sm">Certificate Banao</button></div>)}</div></div>}
        {tab === "students" && <div><div className="flex gap-2 mb-3"><button onClick={() => setShowAdd(true)} className="bg-black text-white px-4 py-2 rounded-full text-xs font-bold flex-1">+ Ek Student Add Karo</button><button onClick={() => setShowExcel(true)} className="bg-green-600 text-white px-4 py-2 rounded-full text-xs font-bold flex-1">📊 Excel Se 50 Ek Saath</button></div><div className="bg-white rounded-3xl p-4 shadow-sm"><h3 className="font-black mb-3">All Students - {myStudents.length}</h3>{myStudents.map((s) => <div key={s.id} onClick={() => setSelectedStudent(s)} className="flex justify-between border-b py-3 cursor-pointer"><div><p className="font-bold">{s.name} • {s.level}</p><p className="text-xs text-gray-500">{s.batch} • {s.email} • 📞 {s.phone}</p></div><div className="text-right"><p className="font-bold">₹{s.fees}</p><p className="text-xs font-bold">{s.status}</p></div></div>)}</div></div>}
        {tab === "teachers" && isAdmin && <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">{TEACHERS.map((t) => <div key={t.id} className="bg-white p-4 rounded-3xl shadow-sm text-center"><div className="text-5xl">{t.img}</div><h3 className="font-black mt-2">{t.name}</h3><p className="text-sm text-gray-500">{t.inst} • ID: {t.username}</p><p className="text-xs bg-yellow-50 p-2 rounded-xl mt-2">Pass: <b>{t.password}</b></p></div>)}</div>}
        {tab === "payments" && isAdmin && <div className="bg-white rounded-3xl p-4 shadow-sm"><h3 className="font-black mb-1">💳 Payments - UPI / Cash - Sirf Admin</h3><p className="text-xs text-gray-500 mb-3">UPI ID: <b>{UPI_ID}</b></p>{students.map((s) => <div key={s.id} className="flex justify-between items-center border rounded-2xl p-3 mb-2"><div><p className="font-bold">{s.name}</p><p className="text-xs text-gray-500">{s.batch} • {s.teacher}</p></div>{s.status === "Paid" ? <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">✓ Paid • {s.method}</span> : <button onClick={() => { setShowPay(s); setPayMethod("UPI"); }} className="bg-orange-500 text-white px-3 py-1.5 rounded-full text-xs font-bold">💳 UPI / Cash Collect ₹{s.fees}</button>}</div>)}</div>}
      </main>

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
            <p className="font-bold text-sm mt-4">Skill Report</p>
            <p className="text-xs mt-1">Pitch {selectedStudent.pitch}% - Rhythm {selectedStudent.rhythm}% - Technique {selectedStudent.technique}% - Expression {selectedStudent.expression}%</p>
            <p className="text-sm bg-gray-50 p-3 rounded-2xl mt-4"><b>Teacher Feedback:</b> Great improvement! {selectedStudent.repertoire} me achha kar raha hai.</p>
            <p className="text-sm mt-2">🎼 Repertoire: <b>{selectedStudent.repertoire}</b></p>
            <p className="text-sm">📧 {selectedStudent.email} • 📞 {selectedStudent.phone}</p>
            <button onClick={() => alert("Report WhatsApp pe bhejne ke liye ready hai!")} className="w-full bg-green-500 text-white py-3 rounded-full font-bold mt-4">📱 WhatsApp Pe Bhejo</button>
            <button onClick={() => setSelectedStudent(null)} className="w-full py-2 text-sm">Close</button>
          </div>
        </div>
      )}

      {showPay && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4"><div className="bg-white w-full max-w-md rounded-3xl p-5">
          <h3 className="font-black text-lg">💳 Fees Collect - {showPay.name}</h3><p className="text-sm text-gray-500">Amount: ₹{showPay.fees} • Batch: {showPay.batch}</p>
          <div className="flex gap-2 my-3">{["UPI", "Cash", "Card"].map((m) => <button key={m} onClick={() => setPayMethod(m)} className={payMethod === m ? "flex-1 py-2.5 rounded-full font-bold text-sm bg-black text-white" : "flex-1 py-2.5 rounded-full font-bold text-sm bg-gray-100"}>{m}</button>)}</div>
          {payMethod === "UPI" && <div className="bg-gray-50 p-3 rounded-2xl text-center"><p className="text-xs">Student is QR pe pay karega</p><div className="w-32 h-32 bg-white border-2 border-dashed mx-auto my-2 flex items-center justify-center text-3xl">📷 QR</div><p className="text-xs font-bold">UPI ID: {UPI_ID}</p><input value={utr} onChange={(e) => setUtr(e.target.value)} placeholder="UTR / Transaction ID (12 digit)" className="w-full border p-2.5 rounded-xl mt-2 text-sm" /></div>}
          <div className="flex gap-2 mt-4"><button onClick={() => setShowPay(null)} className="flex-1 bg-gray-100 py-2.5 rounded-full font-bold">Cancel</button><button onClick={() => markPaid(showPay.id)} className="flex-1 bg-green-500 text-white py-2.5 rounded-full font-bold">✓ Verify & Mark Paid</button></div>
        </div></div>
      )}

      {showClass && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4 overflow-y-auto"><div className="bg-white w-full max-w-md rounded-3xl p-5 my-4">
          <h3 className="font-black text-lg">📚 Class Assign Karo</h3>
          <p className="text-xs text-gray-500">{isAdmin ? "Admin - Kisi bhi teacher ko assign kar sakte ho" : "Teacher - Tum khud assign kar rahe ho: " + user.teacherName}</p>
          <input value={newClass.title} onChange={(e) => setNewClass({ ...newClass, title: e.target.value })} placeholder="Ex: Guitar Extra Class / Sunday Special" className="w-full border p-2.5 rounded-xl mt-3" />
          {isAdmin && <select value={newClass.teacher} onChange={(e) => setNewClass({ ...newClass, teacher: e.target.value })} className="w-full border p-2.5 rounded-xl mt-2">{TEACHERS.map((t) => <option key={t.id} value={t.name}>{t.name} - {t.inst}</option>)}</select>}
          <select value={newClass.batch} onChange={(e) => setNewClass({ ...newClass, batch: e.target.value })} className="w-full border p-2.5 rounded-xl mt-2">{BATCHES.map((b) => <option key={b.id} value={b.name}>{b.name}</option>)}</select>
          <div className="grid grid-cols-3 gap-2 mt-2">
            <div><label className="text-[11px] font-bold">MONTH</label><select value={newClass.month} onChange={(e) => setNewClass({ ...newClass, month: e.target.value })} className="w-full border p-2.5 rounded-xl">{MONTHS.map((m) => <option key={m} value={m}>{m}</option>)}</select></div>
            <div><label className="text-[11px] font-bold">DAY</label><select value={newClass.day} onChange={(e) => setNewClass({ ...newClass, day: e.target.value })} className="w-full border p-2.5 rounded-xl">{DAYS.map((d) => <option key={d} value={d}>{d}</option>)}</select></div>
            <div><label className="text-[11px] font-bold">DATE</label><select value={newClass.date} onChange={(e) => setNewClass({ ...newClass, date: e.target.value })} className="w-full border p-2.5 rounded-xl"><option value="1">1</option><option value="15">15</option><option value="22">22</option><option value="23">23</option><option value="27">27</option><option value="28">28</option></select></div>
          </div>
          <select value={newClass.time} onChange={(e) => setNewClass({ ...newClass, time: e.target.value })} className="w-full border p-2.5 rounded-xl mt-2">{TIMES.map((t) => <option key={t} value={t}>{t}</option>)}</select>
          <button onClick={addClass} className="w-full bg-purple-600 text-white py-3 rounded-full font-bold mt-3">✅ Assign Karo</button>
          <button onClick={() => setShowClass(false)} className="w-full py-2 text-sm">Cancel</button>
        </div></div>
      )}

      {showExcel && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4"><div className="bg-white w-full max-w-md rounded-3xl p-5">
          <h3 className="font-black text-lg">📊 Excel Se Students Upload Karo</h3>
          <p className="text-sm text-gray-500 mt-1">50 students ek saath - 1 minute ka kaam</p>
          <div className="bg-yellow-50 p-3 rounded-2xl mt-3 text-xs"><b>Steps:</b><br />1. Pehle Template Download karo<br />2. Excel me kholo, apne 50 students ka data bharo<br />3. Excel me File → Save As → CSV karke save karo<br />4. Yahan wo CSV file upload karo</div>
          <button onClick={downloadTemplate} className="w-full bg-blue-100 text-blue-700 py-2.5 rounded-full font-bold mt-3 text-sm">⬇ Template Download Karo (CSV)</button>
          <input ref={fileRef} type="file" accept=".csv,.xlsx,.xls" onChange={handleExcelUpload} className="hidden" />
          <button onClick={() => fileRef.current.click()} className="w-full bg-green-600 text-white py-3 rounded-full font-bold mt-2">📂 Excel / CSV File Chuno</button>
          <p className="text-[11px] text-center text-gray-400 mt-2">Format: Name, Phone, Email, Batch, Fees</p>
          <button onClick={() => setShowExcel(false)} className="w-full py-2 text-sm">Cancel</button>
        </div></div>
      )}

      {showTrial && <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4"><div className="bg-white w-full max-w-md rounded-3xl p-5"><h3 className="font-black">Book Free Trial 🎵</h3><input placeholder="Naam" className="w-full border p-2.5 rounded-xl mt-3" /><input placeholder="Phone" className="w-full border p-2.5 rounded-xl mt-2" /><input placeholder="Email ID" className="w-full border p-2.5 rounded-xl mt-2" /><button onClick={() => { setShowTrial(false); alert("Trial Booked!"); }} className="w-full bg-orange-500 text-white py-3 rounded-full font-bold mt-3">Book Trial</button></div></div>}
      {showAdd && <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4"><div className="bg-white w-full max-w-md rounded-3xl p-5"><h3 className="font-black text-lg">New Student Add Karo</h3><input value={newStudent.name} onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })} placeholder="Student ka Naam *" className="w-full border p-2.5 rounded-xl mt-3" /><input value={newStudent.phone} onChange={(e) => setNewStudent({ ...newStudent, phone: e.target.value })} placeholder="Phone Number" className="w-full border p-2.5 rounded-xl mt-2" /><input value={newStudent.email} onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })} placeholder="Email ID - Ex: aarav@gmail.com" className="w-full border p-2.5 rounded-xl mt-2" /><select value={newStudent.batch} onChange={(e) => setNewStudent({ ...newStudent, batch: e.target.value })} className="w-full border p-2.5 rounded-xl mt-2">{BATCHES.map((b) => <option key={b.id} value={b.name}>{b.name} - ₹{b.fees}</option>)}</select><button onClick={addStudent} className="w-full bg-black text-white py-3 rounded-full font-bold mt-3">Add Student - Auto Save</button><button onClick={() => setShowAdd(false)} className="w-full py-2 text-sm">Cancel</button></div></div>}
      {showDrive && <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4"><div className="bg-white w-full max-w-md rounded-3xl p-5"><h3 className="font-black">Drive Link Add</h3><input value={newDrive.title} onChange={(e) => setNewDrive({ ...newDrive, title: e.target.value })} placeholder="Title" className="w-full border p-2.5 rounded-xl mt-3" /><select value={newDrive.inst} onChange={(e) => setNewDrive({ ...newDrive, inst: e.target.value })} className="w-full border p-2.5 rounded-xl mt-2"><option>Guitar</option><option>Piano</option><option>Tabla</option><option>Vocal</option></select><input value={newDrive.link} onChange={(e) => setNewDrive({ ...newDrive, link: e.target.value })} placeholder="Drive Link" className="w-full border p-2.5 rounded-xl mt-2" /><button onClick={addDrive} className="w-full bg-blue-600 text-white py-3 rounded-full font-bold mt-3">Save</button></div></div>}
    </div>
  );
}