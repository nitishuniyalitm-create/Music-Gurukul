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
  { id: 1, name: "Aarav Sharma", batch: "Guitar - Morning", teacher: "Nitish Sir", fees: 1500, status: "Paid", method: "UPI", present: true, phone: "9876543210", email: "aarav@gmail.com", level: "Grade 2", streak: 7, practiceMin: 180, pitch: 85, rhythm: 78, technique: 82, expression: 88, repertoire: "Tum Hi Ho", risk: "Safe" },
  { id: 2, name: "Priya Singh", batch: "Piano - Kids", teacher: "Priya Mam", fees: 2000, status: "Pending", method: "-", present: true, phone: "9876543211", email: "priya@gmail.com", level: "Grade 1", streak: 3, practiceMin: 90, pitch: 80, rhythm: 75, technique: 70, expression: 82, repertoire: "Fur Elise", risk: "Safe" },
];

const DEFAULT_DRIVE = [
  { id: 1, title: "Guitar - Basic Chords PDF", inst: "Guitar", link: "https://drive.google.com", type: "PDF" }
];

const DEFAULT_CLASSES = [
  { id: 1, title: "Guitar - Morning Batch", day: "Mon", date: "22", month: "Dec 2026", time: "7-8 AM", teacher: "Nitish Sir", batch: "Guitar - Morning", status: "Scheduled" },
  { id: 2, title: "Piano - Kids", day: "Mon", date: "22", month: "Dec 2026", time: "4-5 PM", teacher: "Priya Mam", batch: "Piano - Kids", status: "Scheduled" },
  { id: 3, title: "Tabla - Beginner", day: "Tue", date: "23", month: "Dec 2026", time: "6-7 PM", teacher: "Rohan Sir", batch: "Tabla - Beginner", status: "Scheduled" },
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

  // Metronome - BPM change hone pe speed bhi badle
  useEffect(() => {
    if (isPlaying) {
      clearInterval(metroRef.current);
      metroRef.current = setInterval(() => playClick(), 60000 / bpm);
    }
  }, [bpm]);

  function playClick() {
    try {
      if (!audioRef.current) {
        audioRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      const ctx = audioRef.current;
      if (ctx.state === "suspended") ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = 1000;
      gain.gain.value = 0.6;
      osc.start();
      osc.stop(ctx.currentTime + 0.06);
    } catch (e) {}
  }

  function toggleMetronome() {
    if (isPlaying) {
      clearInterval(metroRef.current);
      setIsPlaying(false);
    } else {
      playClick();
      metroRef.current = setInterval(() => playClick(), 60000 / bpm);
      setIsPlaying(true);
    }
  }

  function doLogin() {
    if (loginId === "admin" && loginPass === "admin123") {
      const a = { name: "Admin - Nitish", role: "admin", inst: "All" };
      setUser(a);
      localStorage.setItem("gurukul_user", JSON.stringify(a));
      return;
    }
    const t = TEACHERS.find((x) => x.username === loginId.toLowerCase().trim() && x.password === loginPass.trim());
    if (t) {
      const u = { name: t.name, role: "teacher", inst: t.inst, teacherName: t.name };
      setUser(u);
      localStorage.setItem("gurukul_user", JSON.stringify(u));
    } else {
      setLoginError("Galat ID / Password");
    }
  }

  function doLogout() {
    setUser(null);
    localStorage.removeItem("gurukul_user");
  }

  function togglePresent(id) {
    setStudents(students.map((s) => s.id === id ? { ...s, present: !s.present } : s));
  }

  function markPaid(id) {
    setStudents(students.map((s) => s.id === id ? { ...s, status: "Paid", method: payMethod } : s));
    setShowPay(null);
    setUtr("");
    alert("Fees Paid Ho Gayi!");
  }

  function addStudent() {
    if (!newStudent.name) { alert("Naam likho"); return; }
    const b = BATCHES.find((x) => x.name === newStudent.batch);
    const one = {
      id: Date.now(),
      name: newStudent.name,
      batch: newStudent.batch,
      teacher: b ? b.teacher : "Nitish Sir",
      fees: b ? b.fees : 1500,
      status: "Pending",
      method: "-",
      present: false,
      phone: newStudent.phone,
      email: newStudent.email,
      level: "Beginner",
      streak: 0,
      practiceMin: 0,
      pitch: 50,
      rhythm: 50,
      technique: 50,
      expression: 50,
      repertoire: "-",
      risk: "Safe"
    };
    setStudents([...students, one]);
    setShowAdd(false);
    setNewStudent({ name: "", batch: "Guitar - Morning", phone: "", email: "" });
  }

  function addDrive() {
    if (!newDrive.title || !newDrive.link) { alert("Title + Link daalo"); return; }
    setDriveLinks([...driveLinks, { id: Date.now(), title: newDrive.title, inst: newDrive.inst, link: newDrive.link, type: "Link" }]);
    setShowDrive(false);
    setNewDrive({ title: "", inst: "Guitar", link: "" });
  }

  function addClass() {
    if (!newClass.title) { alert("Class ka naam likho"); return; }
    const finalTeacher = isAdmin ? newClass.teacher : user.teacherName;
    const one = { id: Date.now(), title: newClass.title, day: newClass.day, date: newClass.date, month: newClass.month, time: newClass.time, teacher: finalTeacher, batch: newClass.batch, status: "Scheduled" };
    setClasses([...classes, one]);
    setShowClass(false);
    alert("Class Assign Ho Gayi!");
  }

  function downloadTemplate() {
    const csv = "Name,Phone,Email,Batch,Fees\nAarav Sharma,9876543210,aarav@gmail.com,Guitar - Morning,1500\nPriya Singh,9876543211,priya@gmail.com,Piano - Kids,2000";
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "students-template.csv";
    a.click();
  }

  function handleExcelUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const text = ev.target.result;
        const lines = text.split("\n").filter((l) => l.trim());
        const newOnes = [];
        for (let i = 1; i < lines.length; i++) {
          const parts = lines[i].split(",").map((x) => x.trim().replace(/"/g, ""));
          const name = parts[0];
          const phone = parts[1] || "";
          const email = parts[2] || "";
          const batch = parts[3] || "Guitar - Morning";
          const feesStr = parts[4] || "1500";
          if (!name) continue;
          const b = BATCHES.find((x) => x.name === batch) || BATCHES[0];
          newOnes.push({
            id: Date.now() + i,
            name: name,
            phone: phone,
            email: email,
            batch: b.name,
            teacher: b.teacher,
            fees: Number(feesStr) || b.fees,
            status: "Pending",
            method: "-",
            present: false,
            level: "Beginner",
            streak: 0,
            practiceMin: 0,
            pitch: 50,
            rhythm: 50,
            technique: 50,
            expression: 50,
            repertoire: "-",
            risk: "Safe"
          });
        }
        setStudents([...students, ...newOnes]);
        setShowExcel(false);
        alert(newOnes.length + " Students Add Ho Gaye!");
      } catch (err) {
        alert("File samajh nahi aayi. Template wala format use karo.");
      }
    };
    reader.readAsText(file);
  }

  if (!loaded) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <div className="bg-white w-full max-w-md rounded-[30px] p-6 text-center">
          <div className="text-5xl">🎵</div>
          <h1 className="font-black text-2xl mt-2">Music Gurukul</h1>
          <p className="text-xs text-gray-500">Dehradun - Admin / Teacher Login</p>
          <input value={loginId} onChange={(e) => setLoginId(e.target.value)} placeholder="admin / nitish" className="w-full border-2 p-3 rounded-2xl mt-5" />
          <input type="password" value={loginPass} onChange={(e) => setLoginPass(e.target.value)} placeholder="admin123" className="w-full border-2 p-3 rounded-2xl mt-2" onKeyDown={(e) => { if (e.key === "Enter") doLogin(); }} />
          {loginError && <p className="text-red-500 text-sm font-bold mt-2">{loginError}</p>}
          <button onClick={doLogin} className="w-full bg-black text-white py-3.5 rounded-full font-bold mt-4">Login</button>
          <div className="bg-gray-50 rounded-2xl p-3 mt-4 text-xs text-left">
            <p className="font-black">Demo:</p>
            <p>Admin: admin / admin123</p>
            <p>Nitish: nitish / guitar123</p>
            <p>Priya: priya / piano123</p>
            <p>Rohan: rohan / tabla123</p>
            <p>Ananya: ananya / vocal123</p>
          </div>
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
  const collected = students.filter((s) => {
    const okTeacher = isAdmin ? true : s.teacher === user.teacherName;
    return okTeacher && s.status === "Paid";
  }).reduce((a, s) => a + s.fees, 0);
  const pending = students.filter((s) => {
    const okTeacher = isAdmin ? true : s.teacher === user.teacherName;
    return okTeacher && s.status === "Pending";
  }).reduce((a, s) => a + s.fees, 0);

  const tabs = ["dashboard", "classes", "calendar", "practice", "progress", "students", "drive", "events"];
  if (isAdmin) { tabs.push("teachers"); tabs.push("payments"); }

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <header className="bg-white sticky top-0 z-20 border-b shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex gap-2 items-center">
            <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center text-xl">🎵</div>
            <div>
              <h1 className="font-black leading-none">Music Gurukul PRO</h1>
              <p className="text-[11px] text-gray-500">{isAdmin ? "Admin" : user.name}</p>
            </div>
          </div>
          <div className="flex gap-1.5">
            <button onClick={() => setShowExcel(true)} className="bg-green-600 text-white px-3 py-2 rounded-full text-xs font-bold">Excel Upload</button>
            <button onClick={doLogout} className="bg-red-50 text-red-600 px-3 py-2 rounded-full text-xs font-bold">Logout</button>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 flex gap-2 pb-2 overflow-x-auto">
          {tabs.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={tab === t ? "px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap bg-black text-white" : "px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap bg-gray-100"}>{t.toUpperCase()}</button>
          ))}
        </div>
        <div className="max-w-6xl mx-auto px-4 flex gap-2 pb-3">
          <button onClick={() => setShowTrial(true)} className="bg-orange-500 text-white px-3 py-2 rounded-full text-xs font-bold flex-1">+ Trial</button>
          <button onClick={() => setShowAdd(true)} className="bg-black text-white px-3 py-2 rounded-full text-xs font-bold flex-1">+ New Student</button>
          <button onClick={() => setShowClass(true)} className="bg-purple-600 text-white px-3 py-2 rounded-full text-xs font-bold flex-1">+ Class Assign</button>
        </div>
        <div className="max-w-6xl mx-auto px-4 pb-3">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Student dhoondo..." className="w-full border p-2.5 rounded-full text-sm" />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-5">
        {tab === "dashboard" && (
          <div>
            <h2 className="text-2xl font-black">Namaste, {user.name}!</h2>
            <p className="text-xs text-gray-500">Auto-Save ON hai - Data nahi udega</p>
            <div className="flex flex-col gap-3 my-4">
              <div className="bg-black text-white p-4 rounded-3xl"><p className="text-xs opacity-70">Students</p><p className="text-3xl font-black">{myStudents.length}</p></div>
              <div className="bg-purple-600 text-white p-4 rounded-3xl"><p className="text-xs">My Classes</p><p className="text-3xl font-black">{myClasses.length}</p></div>
              <div className="bg-green-500 text-white p-4 rounded-3xl"><p className="text-xs">Collected</p><p className="text-3xl font-black">Rs {collected}</p></div>
              <div className="bg-red-500 text-white p-4 rounded-3xl"><p className="text-xs">Pending</p><p className="text-3xl font-black">Rs {pending}</p></div>
            </div>
            <div className="bg-white rounded-3xl p-4 shadow-sm">
              <h3 className="font-black text-lg">Attendance - {new Date().toDateString()}</h3>
              <p className="text-xs text-gray-500">Student ke saamne wala button dabao - Present / Absent hoga</p>
              <div className="flex flex-col gap-2 mt-3">
                {myStudents.map((s) => (
                  <div key={s.id} className="flex justify-between items-center border rounded-2xl p-3">
                    <div onClick={() => setSelectedStudent(s)} className="cursor-pointer">
                      <p className="font-bold">{s.name}</p>
                      <p className="text-xs text-gray-500">{s.batch} - {s.email} - Rs {s.fees} - {s.status}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => togglePresent(s.id)} className={s.present ? "px-4 py-2.5 rounded-full text-xs font-bold bg-green-500 text-white" : "px-4 py-2.5 rounded-full text-xs font-bold bg-gray-200"}>{s.present ? "Present" : "Absent"}</button>
                      {s.status === "Pending" && <button onClick={() => { setShowPay(s); setPayMethod("UPI"); }} className="bg-orange-500 text-white px-3 py-2.5 rounded-full text-xs font-bold">UPI Pay</button>}
                    </div>
                  </div>
                ))}
                {myStudents.length === 0 && <p className="text-sm text-gray-500">Koi student nahi. + New Student se add karo.</p>}
              </div>
              <button onClick={() => alert("Attendance Save Ho Gayi!")} className="w-full bg-black text-white py-3 rounded-full font-bold mt-4">Attendance Save Karo</button>
            </div>
          </div>
        )}

        {tab === "classes" && (
          <div>
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-black">Classes - Assign</h2>
              <button onClick={() => setShowClass(true)} className="bg-purple-600 text-white px-4 py-2.5 rounded-full text-sm font-bold">+ Class Assign Karo</button>
            </div>
            <p className="text-sm text-gray-500 mt-1">{isAdmin ? "Admin - Kisi bhi teacher ko assign kar sakte ho" : "Teacher - Tum khud apni class assign kar sakte ho"}</p>
            <div className="flex flex-col gap-3 mt-4">
              {myClasses.map((c) => (
                <div key={c.id} className="bg-white p-4 rounded-3xl shadow-sm">
                  <div className="flex justify-between"><h3 className="font-black">{c.title}</h3><span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-bold">{c.status}</span></div>
                  <p className="text-sm text-gray-600">Teacher: {c.teacher}</p>
                  <p className="text-sm text-gray-600">Batch: {c.batch}</p>
                  <p className="text-sm text-gray-600">{c.day}, {c.date} {c.month} - {c.time}</p>
                  <button onClick={() => setClasses(classes.filter((x) => x.id !== c.id))} className="bg-red-50 text-red-600 px-3 py-1.5 rounded-full text-xs font-bold mt-3">Cancel Class</button>
                </div>
              ))}
              {myClasses.length === 0 && <p className="bg-white p-4 rounded-3xl text-sm text-gray-500">Koi class nahi hai. + Class Assign Karo se banao.</p>}
            </div>
          </div>
        )}

        {tab === "calendar" && (
          <div>
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-black">Calendar</h2>
              <button onClick={() => setShowClass(true)} className="bg-black text-white px-4 py-2.5 rounded-full text-sm font-bold">+ Class Schedule Karo</button>
            </div>
            <div className="bg-white p-3 rounded-3xl shadow-sm mt-3 flex gap-2 flex-wrap">
              <div>
                <label className="text-[11px] font-bold">MONTH</label>
                <select value={calMonth} onChange={(e) => setCalMonth(e.target.value)} className="block border p-2 rounded-xl text-sm">
                  <option value="All">All Months</option>
                  {MONTHS.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[11px] font-bold">DAY</label>
                <select value={calDay} onChange={(e) => setCalDay(e.target.value)} className="block border p-2 rounded-xl text-sm">
                  <option value="All">All Days</option>
                  {DAYS.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[11px] font-bold">DATE</label>
                <select value={calDate} onChange={(e) => setCalDate(e.target.value)} className="block border p-2 rounded-xl text-sm">
                  <option value="All">All Dates</option>
                  <option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option>
                  <option value="6">6</option><option value="7">7</option><option value="8">8</option><option value="9">9</option><option value="10">10</option>
                  <option value="11">11</option><option value="12">12</option><option value="13">13</option><option value="14">14</option><option value="15">15</option>
                  <option value="16">16</option><option value="17">17</option><option value="18">18</option><option value="19">19</option><option value="20">20</option>
                  <option value="21">21</option><option value="22">22</option><option value="23">23</option><option value="24">24</option><option value="25">25</option>
                  <option value="26">26</option><option value="27">27</option><option value="28">28</option><option value="29">29</option><option value="30">30</option><option value="31">31</option>
                </select>
              </div>
              <button onClick={() => { setCalMonth("All"); setCalDay("All"); setCalDate("All"); }} className="bg-gray-100 px-4 py-2 rounded-full text-xs font-bold self-end">Reset</button>
            </div>
            <p className="text-xs text-gray-500 mt-2">Showing: {myClasses.length} classes</p>
            <div className="flex flex-col gap-3 mt-3">
              {DAYS.map((d) => (
                <div key={d} className="bg-white rounded-3xl p-4 shadow-sm">
                  <p className="font-black border-b pb-1">{d}</p>
                  {myClasses.filter((c) => c.day === d).map((c) => (
                    <div key={c.id} className="bg-purple-100 rounded-xl p-2 mt-2">
                      <p className="text-sm font-bold">{c.title}</p>
                      <p className="text-xs">{c.date} {c.month} - {c.time} - {c.teacher}</p>
                    </div>
                  ))}
                  {myClasses.filter((c) => c.day === d).length === 0 && <p className="text-xs text-gray-400 mt-2">No Class</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "practice" && (
          <div>
            <h2 className="text-2xl font-black">Practice Room</h2>
            <p className="text-sm text-gray-500">Sab ek ke neeche ek - Pehle jaisa</p>
            <div className="bg-black text-white p-5 rounded-3xl text-center mt-4">
              <h3 className="font-black">METRONOME - {bpm} BPM</h3>
              <div className="flex justify-center gap-2 my-4">
                <div className={isPlaying ? "w-4 h-4 bg-red-500 rounded-full animate-ping" : "w-4 h-4 bg-gray-600 rounded-full"}></div>
                <div className={isPlaying ? "w-4 h-4 bg-orange-500 rounded-full animate-ping" : "w-4 h-4 bg-gray-600 rounded-full"}></div>
                <div className={isPlaying ? "w-4 h-4 bg-green-500 rounded-full animate-ping" : "w-4 h-4 bg-gray-600 rounded-full"}></div>
              </div>
              <p className="text-6xl font-black">{bpm}</p>
              <input type="range" min={40} max={200} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} className="w-full mt-3" />
              <div className="flex gap-2 mt-3">
                <button onClick={() => setBpm(60)} className="bg-white/20 px-3 py-1 rounded-full text-xs flex-1">Slow 60</button>
                <button onClick={() => setBpm(80)} className="bg-white/20 px-3 py-1 rounded-full text-xs flex-1">Normal 80</button>
                <button onClick={() => setBpm(120)} className="bg-white/20 px-3 py-1 rounded-full text-xs flex-1">Fast 120</button>
              </div>
              <button onClick={() => toggleMetronome()} className="w-full bg-orange-500 py-3 rounded-full font-bold mt-4">{isPlaying ? "Stop Metronome" : "Start Metronome - Tick Bajega"}</button>
              <p className="text-[11px] text-gray-400 mt-2">Pehli baar Allow mangega to Allow kar dena. Phone silent pe na ho.</p>
            </div>
            <div className="bg-white p-5 rounded-3xl text-center mt-3 shadow-sm">
              <h3 className="font-black">TIMER - {Math.floor(timer / 60)}:{String(timer % 60).padStart(2, "0")}</h3>
              <p className="text-xs text-gray-500">Target: 30 min daily</p>
              <button onClick={() => setTimerOn(!timerOn)} className="w-full bg-black text-white py-3 rounded-full font-bold mt-4">{timerOn ? "Pause" : "Start Practice"}</button>
              <button onClick={() => { setTimer(0); setTimerOn(false); alert("Practice Log Save Ho Gaya!"); }} className="w-full bg-green-500 text-white py-3 rounded-full font-bold mt-2">Practice Complete</button>
            </div>
            <div className="bg-white rounded-3xl p-4 shadow-sm mt-3">
              <h3 className="font-black">Practice Leaderboard</h3>
              {myStudents.map((s) => (
                <div key={s.id} className="flex justify-between border-b py-3">
                  <div><p className="font-bold">{s.name} - {s.level}</p><p className="text-xs text-gray-500">Streak: {s.streak} days</p></div>
                  <p className="font-bold">{s.practiceMin} min</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "progress" && (
          <div>
            <h2 className="text-2xl font-black">Progress</h2>
            <p className="text-sm text-gray-500">Har student ek ke neeche ek</p>
            <div className="flex flex-col gap-3 mt-4">
              {myStudents.map((s) => (
                <div key={s.id} className="bg-white p-4 rounded-3xl shadow-sm">
                  <div className="flex justify-between"><h3 className="font-black">{s.name}</h3><span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-bold">{s.level}</span></div>
                  <p className="text-xs text-gray-500 mt-1">Repertoire: {s.repertoire}</p>
                  <p className="text-xs mt-2">Pitch {s.pitch}% - Rhythm {s.rhythm}% - Technique {s.technique}% - Expression {s.expression}%</p>
                  <div className="w-full bg-gray-100 h-2 rounded-full mt-2"><div className="bg-orange-500 h-2 rounded-full" style={{ width: s.pitch + "%" }} /></div>
                  <button onClick={() => setSelectedStudent(s)} className="w-full bg-black text-white py-2 rounded-full text-xs font-bold mt-3">Parent Report Dekho</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "students" && (
          <div>
            <div className="flex gap-2 mb-3">
              <button onClick={() => setShowAdd(true)} className="bg-black text-white px-4 py-2 rounded-full text-xs font-bold flex-1">+ Ek Student</button>
              <button onClick={() => setShowExcel(true)} className="bg-green-600 text-white px-4 py-2 rounded-full text-xs font-bold flex-1">Excel Se 50 Ek Saath</button>
            </div>
            <div className="bg-white rounded-3xl p-4 shadow-sm">
              <h3 className="font-black mb-3">All Students - {myStudents.length}</h3>
              <div className="flex flex-col gap-2">
                {myStudents.map((s) => (
                  <div key={s.id} onClick={() => setSelectedStudent(s)} className="flex justify-between border-b py-3 cursor-pointer">
                    <div><p className="font-bold">{s.name}</p><p className="text-xs text-gray-500">{s.batch} - {s.email} - {s.phone}</p></div>
                    <div className="text-right"><p className="font-bold">Rs {s.fees}</p><p className="text-xs font-bold">{s.status}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "drive" && (
          <div>
            <h3 className="font-black mb-3">Drive Material</h3>
            <div className="flex flex-col gap-3">
              {myDrive.map((d) => (
                <a key={d.id} href={d.link} target="_blank" className="bg-white p-4 rounded-3xl shadow-sm block">
                  <h4 className="font-black">{d.title}</h4>
                  <p className="text-xs text-blue-600 mt-2">Open in Drive</p>
                </a>
              ))}
            </div>
          </div>
        )}

        {tab === "events" && <div><h2 className="text-2xl font-black">Events</h2><p className="text-sm mt-2">Winter Recital - 28 Dec - Trinity Exam - 15 Jan</p></div>}
        {tab === "teachers" && isAdmin && <div className="flex flex-col gap-3">{TEACHERS.map((t) => (<div key={t.id} className="bg-white p-4 rounded-3xl text-center"><div className="text-5xl">{t.img}</div><h3 className="font-black mt-2">{t.name}</h3><p className="text-sm text-gray-500">{t.inst}</p></div>))}</div>}
        {tab === "payments" && isAdmin && <div className="bg-white rounded-3xl p-4 shadow-sm"><h3 className="font-black mb-3">Payments - UPI ID: {UPI_ID}</h3><div className="flex flex-col gap-2">{students.map((s) => (<div key={s.id} className="flex justify-between items-center border rounded-2xl p-3"><div><p className="font-bold">{s.name}</p><p className="text-xs text-gray-500">{s.batch}</p></div>{s.status === "Paid" ? <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">Paid</span> : <button onClick={() => { setShowPay(s); setPayMethod("UPI"); }} className="bg-orange-500 text-white px-3 py-1.5 rounded-full text-xs font-bold">UPI Collect Rs {s.fees}</button>}</div>))}</div></div>}
        {tab === "batches" && <div className="flex flex-col gap-3">{myBatches.map((b) => (<div key={b.id} className="bg-white p-4 rounded-3xl shadow-sm"><h3 className="font-black">{b.name}</h3><p className="text-sm text-gray-500">{b.teacher} - {b.time}</p></div>))}</div>}
      </main>

      {showClass && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-md rounded-3xl p-5 my-4">
            <h3 className="font-black text-lg">Class Assign Karo</h3>
            <p className="text-xs text-gray-500">{isAdmin ? "Admin - Kisi bhi teacher ko assign kar sakte ho" : "Teacher - Tum khud assign kar rahe ho"}</p>
            <input value={newClass.title} onChange={(e) => setNewClass({ ...newClass, title: e.target.value })} placeholder="Ex: Guitar Extra Class" className="w-full border p-2.5 rounded-xl mt-3" />
            {isAdmin && (
              <select value={newClass.teacher} onChange={(e) => setNewClass({ ...newClass, teacher: e.target.value })} className="w-full border p-2.5 rounded-xl mt-2">
                {TEACHERS.map((t) => <option key={t.id} value={t.name}>{t.name} - {t.inst}</option>)}
              </select>
            )}
            <select value={newClass.batch} onChange={(e) => setNewClass({ ...newClass, batch: e.target.value })} className="w-full border p-2.5 rounded-xl mt-2">
              {BATCHES.map((b) => <option key={b.id} value={b.name}>{b.name}</option>)}
            </select>
            <div className="grid grid-cols-3 gap-2 mt-2">
              <select value={newClass.month} onChange={(e) => setNewClass({ ...newClass, month: e.target.value })} className="w-full border p-2.5 rounded-xl">{MONTHS.map((m) => <option key={m} value={m}>{m}</option>)}</select>
              <select value={newClass.day} onChange={(e) => setNewClass({ ...newClass, day: e.target.value })} className="w-full border p-2.5 rounded-xl">{DAYS.map((d) => <option key={d} value={d}>{d}</option>)}</select>
              <select value={newClass.date} onChange={(e) => setNewClass({ ...newClass, date: e.target.value })} className="w-full border p-2.5 rounded-xl"><option value="1">1</option><option value="15">15</option><option value="22">22</option><option value="23">23</option><option value="28">28</option></select>
            </div>
            <select value={newClass.time} onChange={(e) => setNewClass({ ...newClass, time: e.target.value })} className="w-full border p-2.5 rounded-xl mt-2">{TIMES.map((t) => <option key={t} value={t}>{t}</option>)}</select>
            <button onClick={addClass} className="w-full bg-purple-600 text-white py-3 rounded-full font-bold mt-3">Assign Karo</button>
            <button onClick={() => setShowClass(false)} className="w-full py-2 text-sm">Cancel</button>
          </div>
        </div>
      )}

      {showExcel && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-5">
            <h3 className="font-black text-lg">Excel Se Students Upload Karo</h3>
            <p className="text-sm text-gray-500 mt-1">50 students ek saath</p>
            <button onClick={downloadTemplate} className="w-full bg-blue-100 text-blue-700 py-2.5 rounded-full font-bold mt-3 text-sm">Template Download Karo</button>
            <input ref={fileRef} type="file" accept=".csv,.xlsx,.xls" onChange={handleExcelUpload} className="hidden" />
            <button onClick={() => fileRef.current.click()} className="w-full bg-green-600 text-white py-3 rounded-full font-bold mt-2">File Chuno</button>
            <button onClick={() => setShowExcel(false)} className="w-full py-2 text-sm">Cancel</button>
          </div>
        </div>
      )}

      {showPay && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-5">
            <h3 className="font-black">Fees - {showPay.name}</h3>
            <p className="text-sm text-gray-500">Rs {showPay.fees} - UPI ID: {UPI_ID}</p>
            <div className="flex gap-2 my-3">
              <button onClick={() => setPayMethod("UPI")} className={payMethod === "UPI" ? "flex-1 py-2 rounded-full font-bold text-sm bg-black text-white" : "flex-1 py-2 rounded-full font-bold text-sm bg-gray-100"}>UPI</button>
              <button onClick={() => setPayMethod("Cash")} className={payMethod === "Cash" ? "flex-1 py-2 rounded-full font-bold text-sm bg-black text-white" : "flex-1 py-2 rounded-full font-bold text-sm bg-gray-100"}>Cash</button>
            </div>
            {payMethod === "UPI" && <input value={utr} onChange={(e) => setUtr(e.target.value)} placeholder="UTR Number" className="w-full border p-2.5 rounded-xl" />}
            <div className="flex gap-2 mt-4">
              <button onClick={() => setShowPay(null)} className="flex-1 bg-gray-100 py-2.5 rounded-full font-bold">Cancel</button>
              <button onClick={() => markPaid(showPay.id)} className="flex-1 bg-green-500 text-white py-2.5 rounded-full font-bold">Mark Paid</button>
            </div>
          </div>
        </div>
      )}

      {selectedStudent && (
        <div className="fixed inset-0 bg-black/60 flex items-end sm:items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-5">
            <div className="flex justify-between"><h3 className="font-black">Parent Report - {selectedStudent.name}</h3><button onClick={() => setSelectedStudent(null)} className="bg-gray-100 px-3 py-1 rounded-full">X</button></div>
            <p className="text-sm mt-2">{selectedStudent.email} - {selectedStudent.phone}</p>
            <p className="text-sm">Level: {selectedStudent.level} - Fees: Rs {selectedStudent.fees} - {selectedStudent.status}</p>
            <button onClick={() => alert("WhatsApp Ready!")} className="w-full bg-green-500 text-white py-3 rounded-full font-bold mt-4">WhatsApp Pe Bhejo</button>
          </div>
        </div>
      )}

      {showTrial && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-5">
            <h3 className="font-black">Book Free Trial</h3>
            <input placeholder="Naam" className="w-full border p-2.5 rounded-xl mt-3" />
            <input placeholder="Phone" className="w-full border p-2.5 rounded-xl mt-2" />
            <input placeholder="Email ID" className="w-full border p-2.5 rounded-xl mt-2" />
            <button onClick={() => { setShowTrial(false); alert("Trial Booked!"); }} className="w-full bg-orange-500 text-white py-3 rounded-full font-bold mt-3">Book Trial</button>
          </div>
        </div>
      )}

      {showAdd && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-5">
            <h3 className="font-black text-lg">New Student Add Karo</h3>
            <input value={newStudent.name} onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })} placeholder="Naam" className="w-full border p-2.5 rounded-xl mt-3" />
            <input value={newStudent.phone} onChange={(e) => setNewStudent({ ...newStudent, phone: e.target.value })} placeholder="Phone Number" className="w-full border p-2.5 rounded-xl mt-2" />
            <input value={newStudent.email} onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })} placeholder="Email ID - aarav@gmail.com" className="w-full border p-2.5 rounded-xl mt-2" />
            <select value={newStudent.batch} onChange={(e) => setNewStudent({ ...newStudent, batch: e.target.value })} className="w-full border p-2.5 rounded-xl mt-2">
              {BATCHES.map((b) => <option key={b.id} value={b.name}>{b.name} - Rs {b.fees}</option>)}
            </select>
            <button onClick={addStudent} className="w-full bg-black text-white py-3 rounded-full font-bold mt-3">Add Student</button>
            <button onClick={() => setShowAdd(false)} className="w-full py-2 text-sm">Cancel</button>
          </div>
        </div>
      )}

      {showDrive && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-5">
            <h3 className="font-black">Drive Link Add</h3>
            <input value={newDrive.title} onChange={(e) => setNewDrive({ ...newDrive, title: e.target.value })} placeholder="Title" className="w-full border p-2.5 rounded-xl mt-3" />
            <select value={newDrive.inst} onChange={(e) => setNewDrive({ ...newDrive, inst: e.target.value })} className="w-full border p-2.5 rounded-xl mt-2"><option>Guitar</option><option>Piano</option><option>Tabla</option><option>Vocal</option></select>
            <input value={newDrive.link} onChange={(e) => setNewDrive({ ...newDrive, link: e.target.value })} placeholder="Drive Link" className="w-full border p-2.5 rounded-xl mt-2" />
            <button onClick={addDrive} className="w-full bg-blue-600 text-white py-3 rounded-full font-bold mt-3">Save</button>
          </div>
        </div>
      )}
    </div>
  );
}