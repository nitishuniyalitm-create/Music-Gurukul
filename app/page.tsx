"use client";
import { useState, useEffect } from "react";

// ===== CONFIG - Yahan apni UPI / Supabase baad me daal dena =====
const UPI_ID = "musicgurukul@okhdfc"; // <-- Yahan apni UPI ID daal dena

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

const PLANS = [
  { name: "Monthly", price: 1500, desc: "1 Mahina, 12 Classes" },
  { name: "3 Months", price: 4000, desc: "3 Mahina, 36 Classes, 500 Bachat", popular: true },
  { name: "6 Months", price: 7500, desc: "6 Mahina + Free Certificate" },
];

// Default data - Sirf pehli baar dikhega, uske baad tumhara data dikhega
const DEFAULT_STUDENTS = [
  { id: 1, name: "Aarav Sharma", batch: "Guitar - Morning", teacher: "Nitish Sir", fees: 1500, status: "Paid", method: "UPI", present: true, phone: "" },
];
const DEFAULT_DRIVE = [
  { id: 1, title: "Guitar - Basic Chords PDF", inst: "Guitar", link: "https://drive.google.com", type: "📄 PDF" },
];

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [loginId, setLoginId] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState("");
  const [tab, setTab] = useState("dashboard");
  const [students, setStudents] = useState<any[]>([]);
  const [driveLinks, setDriveLinks] = useState<any[]>([]);
  const [loaded, setLoaded] = useState(false);

  const [showPay, setShowPay] = useState<any>(null);
  const [showTrial, setShowTrial] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [showDrive, setShowDrive] = useState(false);
  const [payMethod, setPayMethod] = useState("Cash");
  const [utr, setUtr] = useState("");
  const [newStudent, setNewStudent] = useState({ name: "", batch: "Guitar - Morning", phone: "" });
  const [newDrive, setNewDrive] = useState({ title: "", inst: "Guitar", link: "" });
  const [search, setSearch] = useState("");

  // ===== PERMANENT DATA - LOAD =====
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("gurukul_user");
      if (savedUser) setUser(JSON.parse(savedUser));

      const savedStudents = localStorage.getItem("gurukul_students");
      if (savedStudents) setStudents(JSON.parse(savedStudents));
      else setStudents(DEFAULT_STUDENTS);

      const savedDrive = localStorage.getItem("gurukul_drive");
      if (savedDrive) setDriveLinks(JSON.parse(savedDrive));
      else setDriveLinks(DEFAULT_DRIVE);
    } catch { setStudents(DEFAULT_STUDENTS); setDriveLinks(DEFAULT_DRIVE); }
    setLoaded(true);
  }, []);

  // ===== PERMANENT DATA - SAVE (Har change pe auto save) =====
  useEffect(() => { if (loaded) localStorage.setItem("gurukul_students", JSON.stringify(students)); }, [students, loaded]);
  useEffect(() => { if (loaded) localStorage.setItem("gurukul_drive", JSON.stringify(driveLinks)); }, [driveLinks, loaded]);

  const doLogin = () => {
    if (loginId === "admin" && loginPass === "admin123") {
      const a = { name: "Admin - Nitish", role: "admin", inst: "All" };
      setUser(a); localStorage.setItem("gurukul_user", JSON.stringify(a)); return;
    }
    const t = TEACHERS.find(x => x.username === loginId.toLowerCase().trim() && x.password === loginPass.trim());
    if (t) {
      const u = { name: t.name, role: "teacher", inst: t.inst, teacherName: t.name };
      setUser(u); localStorage.setItem("gurukul_user", JSON.stringify(u)); setLoginError("");
    } else setLoginError("Galat ID ya Password!");
  };
  const doLogout = () => { setUser(null); localStorage.removeItem("gurukul_user"); };

  const exportData = () => {
    const data = JSON.stringify({ students, driveLinks }, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "music-gurukul-backup.json"; a.click();
    alert("Backup download ho gaya! Isko safe rakh lo.");
  };

  if (!loaded) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  if (!user) {
    return (
      <div className="min-h-screen bg-[#FFF8F0] flex items-center justify-center p-4">
        <div className="bg-white w-full max-w-md rounded-[30px] shadow-xl p-6">
          <div className="text-center"><div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center text-3xl mx-auto">🎵</div>
          <h1 className="font-black text-2xl mt-3">Music Gurukul</h1><p className="text-sm text-gray-500">Dehradun • Teacher / Admin Login</p></div>
          <input value={loginId} onChange={e => setLoginId(e.target.value)} placeholder="Login ID - admin" className="w-full border-2 p-3 rounded-2xl mt-5" />
          <input type="password" value={loginPass} onChange={e => setLoginPass(e.target.value)} placeholder="Password - admin123" className="w-full border-2 p-3 rounded-2xl mt-2" onKeyDown={e => e.key === "Enter" && doLogin()} />
          {loginError && <p className="text-red-500 text-sm font-bold mt-2">{loginError}</p>}
          <button onClick={doLogin} className="w-full bg-black text-white py-3.5 rounded-full font-bold mt-4">Login Karo →</button>
          <div className="bg-gray-50 rounded-2xl p-3 mt-4 text-xs"><p className="font-black">Demo:</p><p>Admin: <b>admin / admin123</b></p><p>Nitish: <b>nitish / guitar123</b></p><p>Priya: <b>priya / piano123</b></p><p>Rohan: <b>rohan / tabla123</b></p><p>Ananya: <b>ananya / vocal123</b></p></div>
          <p className="text-[11px] text-center text-gray-400 mt-3">Data ab browser me save hoga - Code badalne pe nahi udega ✅</p>
        </div>
      </div>
    );
  }

  const isAdmin = user.role === "admin";
  const myBatches = isAdmin ? BATCHES : BATCHES.filter(b => b.teacher === user.teacherName);
  const filteredStudents = (isAdmin ? students : students.filter(s => s.teacher === user.teacherName)).filter(s => s.name.toLowerCase().includes(search.toLowerCase()));
  const myDrive = isAdmin ? driveLinks : driveLinks.filter(d => d.inst === user.inst);
  const myCollected = (isAdmin ? students : students.filter(s => s.teacher === user.teacherName)).filter(s => s.status === "Paid").reduce((a, s) => a + s.fees, 0);
  const myPending = (isAdmin ? students : students.filter(s => s.teacher === user.teacherName)).filter(s => s.status === "Pending").reduce((a, s) => a + s.fees, 0);

  const togglePresent = (id: number) => setStudents(students.map(s => s.id === id ? { ...s, present: !s.present } : s));
  const markPaid = (id: number) => { setStudents(students.map(s => s.id === id ? { ...s, status: "Paid", method: payMethod } : s)); setShowPay(null); setUtr(""); alert("Paid Ho Gaya + Receipt Ready!"); };
  const deleteStudent = (id: number) => { if (confirm("Delete karna hai?")) setStudents(students.filter(s => s.id !== id)); };
  const addStudent = () => {
    if (!newStudent.name) return alert("Naam likho");
    const batch = BATCHES.find(b => b.name === newStudent.batch);
    setStudents([...students, { id: Date.now(), name: newStudent.name, batch: newStudent.batch, teacher: batch?.teacher || "Nitish Sir", fees: batch?.fees || 1500, status: "Pending", method: "-", present: false, phone: newStudent.phone }]);
    setShowAdd(false); setNewStudent({ name: "", batch: "Guitar - Morning", phone: "" });
  };
  const addDrive = () => {
    if (!newDrive.title || !newDrive.link) return alert("Title + Link dono daalo");
    setDriveLinks([...driveLinks, { id: Date.now(), title: newDrive.title, inst: newDrive.inst, link: newDrive.link, type: "🔗 Link" }]);
    setShowDrive(false); setNewDrive({ title: "", inst: "Guitar", link: "" });
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <header className="bg-white sticky top-0 z-20 border-b shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex gap-2 items-center"><div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-xl">🎵</div>
          <div><h1 className="font-black leading-none">Music Gurukul</h1><p className="text-[11px] text-gray-500">{isAdmin ? "Admin" : `${user.name} • ${user.inst} Teacher`}</p></div></div>
          <div className="flex gap-2">
            <button onClick={exportData} className="bg-green-50 text-green-700 px-3 py-2 rounded-full text-xs font-bold">⬇ Backup</button>
            <button onClick={doLogout} className="bg-red-50 text-red-600 px-3 py-2 rounded-full text-xs font-bold">Logout</button>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 flex gap-2 pb-2 overflow-x-auto">
          {["dashboard", "batches", "students", "drive", "plans", ...(isAdmin ? ["teachers", "payments"] : [])].map(t => (
            <button key={t} onClick={() => setTab(t)} className={`px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap ${tab === t ? "bg-black text-white" : "bg-gray-100"}`}>{t === "drive" ? "📁 DRIVE" : t.toUpperCase()}</button>
          ))}
        </div>
        <div className="max-w-6xl mx-auto px-4 flex gap-2 pb-3">
          <button onClick={() => setShowTrial(true)} className="bg-orange-500 text-white px-3 py-2 rounded-full text-xs font-bold flex-1">+ Trial</button>
          <button onClick={() => setShowAdd(true)} className="bg-black text-white px-3 py-2 rounded-full text-xs font-bold flex-1">+ New Student</button>
          <button onClick={() => setShowDrive(true)} className="bg-blue-600 text-white px-3 py-2 rounded-full text-xs font-bold flex-1">+ Drive Link</button>
        </div>
        <div className="max-w-6xl mx-auto px-4 pb-3"><input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Student ka naam dhoondo..." className="w-full border p-2.5 rounded-full text-sm" /></div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-5">
        {tab === "dashboard" && (
          <>
            <h2 className="text-2xl font-black">Namaste, {user.name}! 🙏</h2>
            <p className="text-xs text-green-600 font-bold mt-1">✅ Data Auto-Save ON hai - Ab data nahi udega</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 my-4">
              <div className="bg-black text-white p-4 rounded-3xl"><p className="text-xs opacity-70">Students</p><p className="text-3xl font-black">{filteredStudents.length}</p></div>
              <div className="bg-green-500 text-white p-4 rounded-3xl"><p className="text-xs opacity-80">Collected</p><p className="text-3xl font-black">₹{myCollected}</p></div>
              <div className="bg-red-500 text-white p-4 rounded-3xl"><p className="text-xs opacity-80">Pending</p><p className="text-3xl font-black">₹{myPending}</p></div>
              <div className="bg-orange-500 text-white p-4 rounded-3xl"><p className="text-xs opacity-80">Batches</p><p className="text-3xl font-black">{myBatches.length}</p></div>
            </div>
            <div className="bg-white rounded-3xl p-4 shadow-sm">
              <h3 className="font-black">Aaj ki Attendance - {new Date().toDateString()}</h3>
              <div className="space-y-2 mt-3">
                {filteredStudents.map(s => (
                  <div key={s.id} className="flex justify-between items-center border rounded-2xl p-3">
                    <div><p className="font-bold">{s.name}</p><p className="text-xs text-gray-500">{s.batch} • ₹{s.fees} • {s.status} • {s.method} {s.phone ? `• 📞 ${s.phone}` : ""}</p></div>
                    <div className="flex gap-2">
                      <button onClick={() => togglePresent(s.id)} className={`px-3 py-2 rounded-full text-xs font-bold ${s.present ? "bg-green-500 text-white" : "bg-gray-100"}`}>{s.present ? "✓ Present" : "Absent"}</button>
                      {s.status === "Pending" && <button onClick={() => setShowPay(s)} className="bg-orange-500 text-white px-3 py-2 rounded-full text-xs font-bold">Collect</button>}
                      {isAdmin && <button onClick={() => deleteStudent(s.id)} className="bg-red-50 text-red-500 px-2 py-2 rounded-full text-xs">🗑</button>}
                    </div>
                  </div>
                ))}
                {filteredStudents.length === 0 && <p className="text-sm text-gray-500">Koi student nahi mila. + New Student se add karo.</p>}
              </div>
              <button onClick={() => alert("Attendance Save Ho Gayi! (Auto-Save ON)")} className="w-full bg-black text-white py-3 rounded-full font-bold mt-4">Attendance Save Karo</button>
            </div>
          </>
        )}
        {tab === "batches" && <div className="grid md:grid-cols-2 gap-3">{myBatches.map(b => <div key={b.id} className="bg-white p-4 rounded-3xl shadow-sm"><h3 className="font-black">{b.name}</h3><p className="text-sm text-gray-500">{b.teacher} • {b.time} • {b.days}</p><p className="text-sm font-bold mt-1">Fees ₹{b.fees} • {b.filled}/{b.seats} Filled</p><div className="w-full bg-gray-100 h-2 rounded-full mt-2"><div className="bg-orange-500 h-2 rounded-full" style={{ width: `${(b.filled / b.seats) * 100}%` }} /></div></div>)}</div>}
        {tab === "students" && <div className="bg-white rounded-3xl p-4 shadow-sm"><h3 className="font-black mb-3">All Students - {filteredStudents.length}</h3>{filteredStudents.map(s => <div key={s.id} className="flex justify-between border-b py-3"><div><p className="font-bold">{s.name}</p><p className="text-xs text-gray-500">{s.batch} • {s.teacher} {s.phone ? `• ${s.phone}` : ""}</p></div><div className="text-right"><p className="font-bold">₹{s.fees}</p><p className={`text-xs font-bold ${s.status === "Paid" ? "text-green-600" : "text-red-500"}`}>{s.status} • {s.method}</p></div></div>)}</div>}
        {tab === "drive" && <div><div className="flex justify-between mb-3"><h3 className="font-black text-lg">📁 Drive Material</h3><button onClick={() => setShowDrive(true)} className="bg-blue-600 text-white px-4 py-2 rounded-full text-xs font-bold">+ Add Link</button></div><div className="grid md:grid-cols-2 gap-3">{myDrive.map(d => <a key={d.id} href={d.link} target="_blank" className="bg-white p-4 rounded-3xl shadow-sm block"><p className="text-xs font-bold text-blue-600">{d.type} • {d.inst}</p><h4 className="font-black mt-1">{d.title}</h4><p className="text-xs text-gray-500 truncate mt-1">{d.link}</p><p className="text-xs font-bold text-blue-600 mt-2">Open in Drive →</p></a>)}</div></div>}
        {tab === "plans" && <div className="grid md:grid-cols-3 gap-3">{PLANS.map(p => <div key={p.name} className={`p-5 rounded-3xl shadow-sm ${p.popular ? "bg-black text-white" : "bg-white"}`}><h3 className="font-black text-xl">{p.name}</h3><p className="text-3xl font-black my-2">₹{p.price}</p><p className="text-sm opacity-70">{p.desc}</p><button onClick={() => setShowTrial(true)} className="w-full mt-4 bg-orange-500 text-white py-2 rounded-full font-bold">Enroll Now</button></div>)}</div>}
        {tab === "teachers" && isAdmin && <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">{TEACHERS.map(t => <div key={t.id} className="bg-white p-4 rounded-3xl shadow-sm text-center"><div className="text-5xl">{t.img}</div><h3 className="font-black mt-2">{t.name}</h3><p className="text-sm text-gray-500">{t.inst} • ID: {t.username}</p><p className="text-xs bg-yellow-50 p-2 rounded-xl mt-2">Pass: <b>{t.password}</b></p></div>)}</div>}
        {tab === "payments" && isAdmin && <div className="bg-white rounded-3xl p-4 shadow-sm"><h3 className="font-black mb-3">Payments - Sirf Admin</h3><p className="text-xs text-gray-500 mb-3">UPI ID: <b>{UPI_ID}</b></p>{students.map(s => <div key={s.id} className="flex justify-between items-center border rounded-2xl p-3 mb-2"><div><p className="font-bold">{s.name}</p><p className="text-xs text-gray-500">{s.batch} • {s.teacher}</p></div>{s.status === "Paid" ? <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">✓ Paid • {s.method}</span> : <button onClick={() => setShowPay(s)} className="bg-orange-500 text-white px-3 py-1.5 rounded-full text-xs font-bold">Collect ₹{s.fees}</button>}</div>)}</div>}
      </main>

      {showPay && <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4"><div className="bg-white w-full max-w-md rounded-3xl p-5"><h3 className="font-black">Fees Collect - {showPay.name}</h3><p className="text-sm text-gray-500">₹{showPay.fees} • {showPay.batch}</p><div className="flex gap-2 my-3">{["Cash", "UPI"].map(m => <button key={m} onClick={() => setPayMethod(m)} className={`flex-1 py-2 rounded-full font-bold text-sm ${payMethod === m ? "bg-black text-white" : "bg-gray-100"}`}>{m}</button>)}</div>{payMethod === "UPI" && <div><p className="text-xs text-center">UPI ID: <b>{UPI_ID}</b></p><input value={utr} onChange={e => setUtr(e.target.value)} placeholder="UTR Number daalo" className="w-full border p-2 rounded-xl mt-2" /></div>}<div className="flex gap-2 mt-4"><button onClick={() => setShowPay(null)} className="flex-1 bg-gray-100 py-2.5 rounded-full font-bold">Cancel</button><button onClick={() => markPaid(showPay.id)} className="flex-1 bg-green-500 text-white py-2.5 rounded-full font-bold">✓ Mark Paid</button></div></div></div>}
      {showTrial && <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4"><div className="bg-white w-full max-w-md rounded-3xl p-5"><h3 className="font-black text-lg">Book Free Trial 🎵</h3><input placeholder="Student ka naam" className="w-full border p-2.5 rounded-xl mt-3" /><input placeholder="Phone Number" className="w-full border p-2.5 rounded-xl mt-2" /><select className="w-full border p-2.5 rounded-xl mt-2"><option>Guitar</option><option>Piano</option><option>Tabla</option><option>Vocal</option></select><button onClick={() => { setShowTrial(false); alert("Trial Booked!"); }} className="w-full bg-orange-500 text-white py-3 rounded-full font-bold mt-3">Book Trial - FREE</button><button onClick={() => setShowTrial(false)} className="w-full py-2 text-sm">Cancel</button></div></div>}
      {showAdd && <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4"><div className="bg-white w-full max-w-md rounded-3xl p-5"><h3 className="font-black text-lg">New Student Add Karo</h3><input value={newStudent.name} onChange={e => setNewStudent({ ...newStudent, name: e.target.value })} placeholder="Naam" className="w-full border p-2.5 rounded-xl mt-3" /><input value={newStudent.phone} onChange={e => setNewStudent({ ...newStudent, phone: e.target.value })} placeholder="Phone Number" className="w-full border p-2.5 rounded-xl mt-2" /><select value={newStudent.batch} onChange={e => setNewStudent({ ...newStudent, batch: e.target.value })} className="w-full border p-2.5 rounded-xl mt-2">{BATCHES.map(b => <option key={b.id} value={b.name}>{b.name} - ₹{b.fees}</option>)}</select><button onClick={addStudent} className="w-full bg-black text-white py-3 rounded-full font-bold mt-3">Add Student - Auto Save Hoga</button><button onClick={() => setShowAdd(false)} className="w-full py-2 text-sm">Cancel</button></div></div>}
      {showDrive && <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4"><div className="bg-white w-full max-w-md rounded-3xl p-5"><h3 className="font-black text-lg">📁 Drive Link Add Karo</h3><input value={newDrive.title} onChange={e => setNewDrive({ ...newDrive, title: e.target.value })} placeholder="Ex: Guitar Chords PDF" className="w-full border p-2.5 rounded-xl mt-3" /><select value={newDrive.inst} onChange={e => setNewDrive({ ...newDrive, inst: e.target.value })} className="w-full border p-2.5 rounded-xl mt-2"><option>Guitar</option><option>Piano</option><option>Tabla</option><option>Vocal</option></select><input value={newDrive.link} onChange={e => setNewDrive({ ...newDrive, link: e.target.value })} placeholder="Google Drive Link Paste Karo" className="w-full border p-2.5 rounded-xl mt-2" /><button onClick={addDrive} className="w-full bg-blue-600 text-white py-3 rounded-full font-bold mt-3">Save Link - Auto Save Hoga</button><button onClick={() => setShowDrive(false)} className="w-full py-2 text-sm">Cancel</button></div></div>}
    </div>
  );
}