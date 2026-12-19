"use client";
import { useState, useEffect } from "react";

// ===== TEACHERS + LOGIN =====
const TEACHERS = [
  { id: 1, name: "Nitish Sir", username: "nitish", password: "guitar123", inst: "Guitar", exp: "8 Yrs", img: "🎸" },
  { id: 2, name: "Priya Mam", username: "priya", password: "piano123", inst: "Piano", exp: "6 Yrs", img: "🎹" },
  { id: 3, name: "Rohan Sir", username: "rohan", password: "tabla123", inst: "Tabla", exp: "10 Yrs", img: "🥁" },
  { id: 4, name: "Ananya Mam", username: "ananya", password: "vocal123", inst: "Vocal", exp: "5 Yrs", img: "🎤" },
];

const BATCHES = [
  { id: 1, name: "Guitar - Morning", inst: "Guitar", teacher: "Nitish Sir", time: "7-8 AM", days: "Mon, Wed, Fri", seats: 10, filled: 8, fees: 1500 },
  { id: 2, name: "Guitar - Evening", inst: "Guitar", teacher: "Nitish Sir", time: "5-6 PM", days: "Tue, Thu, Sat", seats: 12, filled: 11, fees: 1500 },
  { id: 3, name: "Piano - Kids", inst: "Piano", teacher: "Priya Mam", time: "4-5 PM", days: "Mon, Wed, Fri", seats: 8, filled: 5, fees: 2000 },
  { id: 4, name: "Tabla - Beginner", inst: "Tabla", teacher: "Rohan Sir", time: "6-7 PM", days: "Tue, Thu", seats: 10, filled: 9, fees: 1800 },
  { id: 5, name: "Vocal - All Age", inst: "Vocal", teacher: "Ananya Mam", time: "8-9 AM", days: "Sat, Sun", seats: 15, filled: 12, fees: 1200 },
];

const INITIAL_STUDENTS = [
  { id: 1, name: "Aarav Sharma", batch: "Guitar - Morning", teacher: "Nitish Sir", fees: 1500, status: "Paid", method: "UPI", present: true },
  { id: 2, name: "Priya Singh", batch: "Piano - Kids", teacher: "Priya Mam", fees: 2000, status: "Pending", method: "-", present: true },
  { id: 3, name: "Rohan Verma", batch: "Tabla - Beginner", teacher: "Rohan Sir", fees: 1800, status: "Paid", method: "Cash", present: false },
  { id: 4, name: "Ananya Gupta", batch: "Vocal - All Age", teacher: "Ananya Mam", fees: 1200, status: "Pending", method: "-", present: true },
  { id: 5, name: "Kabir Mehta", batch: "Guitar - Evening", teacher: "Nitish Sir", fees: 1500, status: "Paid", method: "Cash", present: true },
  { id: 6, name: "Sara Ali", batch: "Piano - Kids", teacher: "Priya Mam", fees: 2000, status: "Paid", method: "UPI", present: false },
];

export default function App() {
  const [user, setUser] = useState<any>(null); // null = not logged in
  const [loginId, setLoginId] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState("");
  const [tab, setTab] = useState("dashboard");
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [showPay, setShowPay] = useState<any>(null);
  const [payMethod, setPayMethod] = useState("Cash");
  const [utr, setUtr] = useState("");

  // Login yaad rahe - refresh pe logout na ho
  useEffect(() => {
    const saved = localStorage.getItem("gurukul_user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const doLogin = () => {
    // Admin
    if (loginId === "admin" && loginPass === "admin123") {
      const admin = { name: "Admin - Nitish", role: "admin", inst: "All" };
      setUser(admin); localStorage.setItem("gurukul_user", JSON.stringify(admin)); return;
    }
    // Teacher
    const t = TEACHERS.find(x => x.username === loginId.toLowerCase() && x.password === loginPass);
    if (t) {
      const teacherUser = { name: t.name, role: "teacher", inst: t.inst, teacherName: t.name };
      setUser(teacherUser); localStorage.setItem("gurukul_user", JSON.stringify(teacherUser)); setLoginError("");
    } else {
      setLoginError("Galat ID ya Password! Dobara try karo.");
    }
  };

  const doLogout = () => { setUser(null); localStorage.removeItem("gurukul_user"); setLoginId(""); setLoginPass(""); };

  // ===== LOGIN SCREEN =====
  if (!user) {
    return (
      <div className="min-h-screen bg-[#FFF8F0] flex items-center justify-center p-4">
        <div className="bg-white w-full max-w-md rounded-[30px] shadow-xl p-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center text-3xl mx-auto">🎵</div>
            <h1 className="font-black text-2xl mt-3">Music Gurukul</h1>
            <p className="text-sm text-gray-500">Dehradun • Teacher / Admin Login</p>
          </div>

          <label className="text-xs font-bold mt-5 block">LOGIN ID</label>
          <input value={loginId} onChange={e => setLoginId(e.target.value)} placeholder="Ex: nitish / admin" className="w-full border-2 p-3 rounded-2xl mt-1" />
          <label className="text-xs font-bold mt-3 block">PASSWORD</label>
          <input type="password" value={loginPass} onChange={e => setLoginPass(e.target.value)} placeholder="Password" className="w-full border-2 p-3 rounded-2xl mt-1" onKeyDown={e => e.key === "Enter" && doLogin()} />
          {loginError && <p className="text-red-500 text-sm font-bold mt-2">{loginError}</p>}

          <button onClick={doLogin} className="w-full bg-black text-white py-3.5 rounded-full font-bold mt-4">Login Karo →</button>

          <div className="bg-gray-50 rounded-2xl p-3 mt-4 text-xs">
            <p className="font-black mb-2">Demo Login - Test Karne Ke Liye:</p>
            <p>👑 Admin: <b>admin / admin123</b> - Sab dikhega</p>
            <p>🎸 Nitish Sir: <b>nitish / guitar123</b></p>
            <p>🎹 Priya Mam: <b>priya / piano123</b></p>
            <p>🥁 Rohan Sir: <b>rohan / tabla123</b></p>
            <p>🎤 Ananya Mam: <b>ananya / vocal123</b></p>
            <p className="text-gray-400 mt-2">Baad me ye password badal denge.</p>
          </div>

          <div className="flex gap-2 mt-3">
            <button onClick={() => { setLoginId("admin"); setLoginPass("admin123"); }} className="flex-1 bg-orange-100 text-orange-700 py-2 rounded-full text-xs font-bold">Admin se Login</button>
            <button onClick={() => { setLoginId("nitish"); setLoginPass("guitar123"); }} className="flex-1 bg-gray-100 py-2 rounded-full text-xs font-bold">Teacher se Login</button>
          </div>
        </div>
      </div>
    );
  }

  // ===== FILTER - Teacher ko sirf apna dikhega =====
  const isAdmin = user.role === "admin";
  const myBatches = isAdmin ? BATCHES : BATCHES.filter(b => b.teacher === user.teacherName);
  const myStudents = isAdmin ? students : students.filter(s => s.teacher === user.teacherName);
  const myCollected = myStudents.filter(s => s.status === "Paid").reduce((a, s) => a + s.fees, 0);
  const myPending = myStudents.filter(s => s.status === "Pending").reduce((a, s) => a + s.fees, 0);

  const togglePresent = (id: number) => setStudents(students.map(s => s.id === id ? { ...s, present: !s.present } : s));
  const markPaid = (id: number) => { setStudents(students.map(s => s.id === id ? { ...s, status: "Paid", method: payMethod } : s)); setShowPay(null); alert("Paid Mark Ho Gaya!"); };

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <header className="bg-white sticky top-0 z-20 border-b shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex gap-2 items-center">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-xl">🎵</div>
            <div><h1 className="font-black leading-none">Music Gurukul</h1><p className="text-[11px] text-gray-500">{isAdmin ? "Admin Dashboard" : `${user.name} • ${user.inst} Teacher`}</p></div>
          </div>
          <div className="flex gap-2 items-center">
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${isAdmin ? "bg-black text-white" : "bg-orange-100 text-orange-700"}`}>{isAdmin ? "ADMIN" : "TEACHER"}</span>
            <button onClick={doLogout} className="bg-red-50 text-red-600 px-4 py-2 rounded-full text-sm font-bold">Logout</button>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 flex gap-2 pb-2 overflow-x-auto">
          {["dashboard", "batches", "students", ...(isAdmin ? ["teachers", "payments"] : [])].map(t => (
            <button key={t} onClick={() => setTab(t)} className={`px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap ${tab === t ? "bg-black text-white" : "bg-gray-100"}`}>{t === "payments" ? "PAYMENTS / COLLECTION" : t.toUpperCase()}</button>
          ))}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-5">
        {tab === "dashboard" && (
          <>
            <h2 className="text-2xl font-black">Namaste, {user.name}! 🙏</h2>
            <p className="text-sm text-gray-500">{isAdmin ? "Poora Gurukul - Sab Teachers ka hisaab" : `Sirf tumhari ${user.inst} batches - Dusre teacher ka data nahi dikhega`}</p>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 my-4">
              <div className="bg-black text-white p-4 rounded-3xl"><p className="text-xs opacity-70">My Students</p><p className="text-3xl font-black">{myStudents.length}</p></div>
              <div className="bg-green-500 text-white p-4 rounded-3xl"><p className="text-xs opacity-80">Collected</p><p className="text-3xl font-black">₹{myCollected}</p></div>
              <div className="bg-red-500 text-white p-4 rounded-3xl"><p className="text-xs opacity-80">Pending</p><p className="text-3xl font-black">₹{myPending}</p></div>
              <div className="bg-orange-500 text-white p-4 rounded-3xl"><p className="text-xs opacity-80">My Batches</p><p className="text-3xl font-black">{myBatches.length}</p></div>
            </div>

            {/* ATTENDANCE - Teacher ka main kaam */}
            <div className="bg-white rounded-3xl p-4 shadow-sm">
              <h3 className="font-black mb-1">Aaj ki Attendance - {new Date().toDateString()}</h3>
              <p className="text-xs text-gray-500 mb-3">Student ke naam pe dabao - Present / Absent ho jayega</p>
              <div className="space-y-2">
                {myStudents.map(s => (
                  <div key={s.id} className="flex justify-between items-center border rounded-2xl p-3">
                    <div><p className="font-bold">{s.name}</p><p className="text-xs text-gray-500">{s.batch} • ₹{s.fees} • {s.status}</p></div>
                    <button onClick={() => togglePresent(s.id)} className={`px-4 py-2 rounded-full text-xs font-bold ${s.present ? "bg-green-500 text-white" : "bg-gray-100 text-gray-500"}`}>{s.present ? "✓ Present" : "Absent"}</button>
                  </div>
                ))}
                {myStudents.length === 0 && <p className="text-sm text-gray-500">Is teacher ke abhi koi student nahi hai.</p>}
              </div>
              <button onClick={() => alert(`Attendance Save Ho Gayi! ${myStudents.filter(s => s.present).length}/${myStudents.length} Present`)} className="w-full bg-black text-white py-3 rounded-full font-bold mt-4">Attendance Save Karo</button>
            </div>
          </>
        )}

        {tab === "batches" && (
          <div className="grid md:grid-cols-2 gap-3">
            {myBatches.map(b => (
              <div key={b.id} className="bg-white p-4 rounded-3xl shadow-sm">
                <h3 className="font-black">{b.name}</h3>
                <p className="text-sm text-gray-500">👨‍🏫 {b.teacher} • 🕒 {b.time} • 📅 {b.days}</p>
                <p className="text-sm font-bold mt-1">Fees: ₹{b.fees}/month • {b.filled}/{b.seats} Filled</p>
                <div className="w-full bg-gray-100 h-2 rounded-full mt-2"><div className="bg-orange-500 h-2 rounded-full" style={{ width: `${(b.filled / b.seats) * 100}%` }} /></div>
              </div>
            ))}
          </div>
        )}

        {tab === "students" && (
          <div className="bg-white rounded-3xl p-4 shadow-sm">
            <h3 className="font-black mb-3">My Students - {myStudents.length}</h3>
            {myStudents.map(s => (
              <div key={s.id} className="flex justify-between border-b py-3">
                <div><p className="font-bold">{s.name}</p><p className="text-xs text-gray-500">{s.batch}</p></div>
                <div className="text-right"><p className="font-bold">₹{s.fees}</p><p className={`text-xs font-bold ${s.status === "Paid" ? "text-green-600" : "text-red-500"}`}>{s.status} • {s.method}</p></div>
              </div>
            ))}
          </div>
        )}

        {tab === "teachers" && isAdmin && (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
            {TEACHERS.map(t => (
              <div key={t.id} className="bg-white p-4 rounded-3xl shadow-sm text-center">
                <div className="text-5xl">{t.img}</div>
                <h3 className="font-black mt-2">{t.name}</h3>
                <p className="text-sm text-gray-500">{t.inst} • Login: {t.username}</p>
                <p className="text-xs bg-yellow-50 p-2 rounded-xl mt-2">Password: <b>{t.password}</b><br />Teacher ko ye bhej do</p>
              </div>
            ))}
          </div>
        )}

        {tab === "payments" && isAdmin && (
          <div className="bg-white rounded-3xl p-4 shadow-sm">
            <h3 className="font-black mb-3">Payments / Collection - Sirf Admin Dekhega</h3>
            <p className="text-xs text-gray-500 mb-3">Teacher ko ye tab dikhega hi nahi. Isliye collection safe hai.</p>
            {students.map(s => (
              <div key={s.id} className="flex justify-between items-center border rounded-2xl p-3 mb-2">
                <div><p className="font-bold">{s.name}</p><p className="text-xs text-gray-500">{s.batch} • Teacher: {s.teacher}</p></div>
                {s.status === "Paid" ? <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">✓ Paid • {s.method}</span> :
                  <button onClick={() => setShowPay(s)} className="bg-orange-500 text-white px-3 py-1.5 rounded-full text-xs font-bold">Collect ₹{s.fees}</button>}
              </div>
            ))}
          </div>
        )}
      </main>

      {showPay && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-5">
            <h3 className="font-black">Fees Collect - {showPay.name}</h3>
            <p className="text-sm text-gray-500">₹{showPay.fees} • {showPay.batch}</p>
            <div className="flex gap-2 my-3">
              {["Cash", "UPI"].map(m => <button key={m} onClick={() => setPayMethod(m)} className={`flex-1 py-2 rounded-full font-bold text-sm ${payMethod === m ? "bg-black text-white" : "bg-gray-100"}`}>{m}</button>)}
            </div>
            {payMethod === "UPI" && <input value={utr} onChange={e => setUtr(e.target.value)} placeholder="UTR Number daalo" className="w-full border p-2 rounded-xl" />}
            <div className="flex gap-2 mt-4">
              <button onClick={() => setShowPay(null)} className="flex-1 bg-gray-100 py-2.5 rounded-full font-bold">Cancel</button>
              <button onClick={() => markPaid(showPay.id)} className="flex-1 bg-green-500 text-white py-2.5 rounded-full font-bold">✓ Mark Paid</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}