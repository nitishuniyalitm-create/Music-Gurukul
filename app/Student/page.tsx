"use client";
import { useState } from "react";

const STUDENTS = [
  { name:"Aarav Sharma", inst:"Guitar", level:"Beginner", fees:1500, status:"Paid", method:"UPI", attendance:85, nextClass:"Today, 5:00 PM - Guitar Batch A", teacher:"Nitish Sir" },
  { name:"Priya Singh", inst:"Piano", level:"Intermediate", fees:2000, status:"Pending", method:"-", attendance:92, nextClass:"Today, 6:30 PM - Piano Batch B", teacher:"Nitish Sir" },
  { name:"Rohan Verma", inst:"Tabla", level:"Advanced", fees:1800, status:"Paid", method:"Cash", attendance:78, nextClass:"Tue, 5:00 PM - Tabla Batch A", teacher:"Nitish Sir" },
];

const TIMETABLE = [
  { day:"Mon", time:"5:00 PM", inst:"Guitar", batch:"Batch A" },
  { day:"Mon", time:"6:30 PM", inst:"Piano", batch:"Batch B" },
  { day:"Tue", time:"5:00 PM", inst:"Tabla", batch:"Batch A" },
  { day:"Wed", time:"5:00 PM", inst:"Guitar", batch:"Batch B" },
  { day:"Sat", time:"10:00 AM", inst:"Vocal", batch:"Weekend Special" },
];

export default function StudentDashboard(){
  const [selected, setSelected] = useState(STUDENTS[0]);
  const [tab, setTab] = useState("home");
  const [payMethod, setPayMethod] = useState("UPI");
  const [paid, setPaid] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-pink-50 to-blue-100">
      {/* TOP */}
      <header className="bg-white sticky top-0 z-20 border-b shadow-sm">
        <div className="max-w-3xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex gap-2 items-center">
            <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-pink-500 rounded-xl flex items-center justify-center text-xl">🎵</div>
            <div><h1 className="font-black">Music Gurukul</h1><p className="text-xs text-gray-500">Student Dashboard</p></div>
          </div>
          <select value={selected.name} onChange={e=>setSelected(STUDENTS.find(s=>s.name===e.target.value)!)} className="border rounded-full px-3 py-2 text-sm font-bold outline-none bg-gray-50">
            {STUDENTS.map(s=><option key={s.name}>{s.name}</option>)}
          </select>
        </div>
        <div className="max-w-3xl mx-auto px-4 pb-3 flex gap-2 overflow-x-auto">
          {[["home","🏠 Home"],["classes","🗓️ My Classes"],["tutorials","🎥 Tutorials"],["notes","📚 Notes"],["fees","💰 Fees"],["attendance","✅ Attendance"]].map(([id,label])=>(
            <button key={id} onClick={()=>setTab(id)} className={`px-4 py-2 rounded-full text-sm font-bold border whitespace-nowrap ${tab===id?"bg-black text-white":"bg-white"}`}>{label}</button>
          ))}
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-5">
        {tab==="home" && (
          <div>
            <h2 className="text-2xl font-black">Hello, {selected.name.split(" ")[0]}! 👋</h2>
            <p className="text-sm text-gray-600">Keep practicing, you are doing great! 🎶</p>

            <div className="bg-gradient-to-r from-violet-600 to-pink-500 text-white rounded-3xl p-5 mt-4 flex justify-between items-center">
              <div><p className="text-xs opacity-80">Next Class</p><p className="font-black text-lg">{selected.nextClass}</p><p className="text-xs">Teacher: {selected.teacher} • {selected.inst} - {selected.level}</p></div>
              <div className="text-4xl">🎸</div>
            </div>

            <div className="grid grid-cols-3 gap-3 my-4">
              <div className="bg-white rounded-3xl p-4 text-center border"><p className="text-2xl font-black text-green-600">{selected.attendance}%</p><p className="text-xs font-bold">Attendance</p></div>
              <div className="bg-white rounded-3xl p-4 text-center border"><p className="text-2xl font-black">{selected.inst}</p><p className="text-xs font-bold">{selected.level}</p></div>
              <div className="bg-white rounded-3xl p-4 text-center border"><p className="text-2xl font-black">{selected.status==="Paid"?"✅":"⚠️"}</p><p className="text-xs font-bold">Fees {selected.status}</p></div>
            </div>

            <div className="bg-white rounded-3xl border p-4">
              <h3 className="font-black mb-2">📢 Teacher Message</h3>
              <p className="text-sm bg-yellow-50 p-3 rounded-2xl">“Aarav, kal wale chords wali practice achhi thi! Aaj Barre Chords try karna. - Nitish Sir”</p>
            </div>
          </div>
        )}

        {tab==="classes" && (
          <div><h2 className="text-xl font-black mb-3">My Class Timings 🗓️</h2><div className="space-y-2">{TIMETABLE.map((t,i)=>(<div key={i} className="bg-white border rounded-2xl p-4 flex justify-between"><div><p className="font-bold">{t.inst} - {t.batch}</p><p className="text-xs text-gray-500">{t.day} • {t.time}</p></div><span className="bg-violet-100 text-violet-700 text-xs px-3 py-1.5 rounded-full font-bold">My Class</span></div>))}</div><div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mt-4"><p className="font-bold text-sm">💡 Tip: Class miss ho jaye to Tutorial se cover kar sakte ho!</p></div></div>
        )}

        {tab==="tutorials" && (
          <div><h2 className="text-xl font-black mb-3">My Tutorials 🎥</h2><div className="space-y-3">
            <div className="bg-white border rounded-3xl overflow-hidden"><div className="bg-gradient-to-br from-orange-400 to-red-500 aspect-video flex items-center justify-center text-5xl">🎸</div><div className="p-4"><h3 className="font-bold">Basic Chords - Part 1</h3><p className="text-xs text-gray-500">12 min • {selected.inst}</p><button className="bg-black text-white px-4 py-2 rounded-full text-sm font-bold mt-2">▶️ Watch Now</button></div></div>
            <div className="bg-white border rounded-3xl overflow-hidden"><div className="bg-gradient-to-br from-pink-400 to-purple-500 aspect-video flex items-center justify-center text-5xl">🎤</div><div className="p-4"><h3 className="font-bold">Riyaaz - Morning Practice</h3><p className="text-xs text-gray-500">10 min • All Levels</p><button className="bg-black text-white px-4 py-2 rounded-full text-sm font-bold mt-2">▶️ Watch Now</button></div></div>
          </div></div>
        )}

        {tab==="notes" && (
          <div><h2 className="text-xl font-black mb-3">My Notes & Syllabus 📚</h2><div className="space-y-3">
            <div className="bg-white border rounded-3xl p-4"><h3 className="font-black">📄 {selected.inst} - {selected.level} Syllabus</h3><ul className="text-sm mt-2 space-y-1 text-gray-600"><li>• Week 1: Basics & Practice</li><li>• Week 2: Chords / Scales</li><li>• Week 3: Songs Practice</li><li>• Week 4: Test + Performance</li></ul><a href="#" className="text-violet-600 font-bold text-sm mt-3 block">📁 Open My Drive Folder ↗</a></div>
            <div className="bg-white border rounded-3xl p-4"><h3 className="font-black">📝 My Personal Notes</h3><p className="text-sm text-gray-600 mt-1">Sir ne diye hue notes yahan dikhenge. Drive link se download kar sakte ho.</p><button className="bg-violet-100 text-violet-700 px-4 py-2 rounded-full text-sm font-bold mt-2">Download Notes PDF</button></div>
          </div></div>
        )}

        {tab==="fees" && (
          <div><h2 className="text-xl font-black mb-3">My Fees 💰</h2>
            <div className="bg-white border rounded-3xl p-5 text-center">
              <p className="text-sm text-gray-500">December Fees • {selected.inst}</p>
              <p className="text-4xl font-black my-2">₹{selected.fees}</p>
              <span className={`px-4 py-1.5 rounded-full text-sm font-bold ${paid || selected.status==="Paid"?"bg-green-100 text-green-700":"bg-red-100 text-red-700"}`}>{paid || selected.status==="Paid" ? `Paid ✅ ${paid?`via ${payMethod}`:`via ${selected.method}`}` : "Pending ⚠️"}</span>
              {(!paid && selected.status==="Pending") && (
                <div className="mt-4 text-left">
                  <p className="text-xs font-bold mb-2">Payment Method Choose Karo:</p>
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    <button onClick={()=>setPayMethod("UPI")} className={`border-2 py-3 rounded-2xl font-bold ${payMethod==="UPI"?"border-violet-600 bg-violet-50":"border-gray-200"}`}>📱 UPI<br/><span className="text-xs font-normal">GPay / PhonePe</span></button>
                    <button onClick={()=>setPayMethod("Cash")} className={`border-2 py-3 rounded-2xl font-bold ${payMethod==="Cash"?"border-orange-500 bg-orange-50":"border-gray-200"}`}>💵 Cash<br/><span className="text-xs font-normal">Sir ko de diya</span></button>
                  </div>
                  {payMethod==="UPI" && <div className="bg-violet-50 p-3 rounded-2xl text-sm mb-3"><p className="font-bold">UPI ID: nitish-music@okhdfcbank</p><p className="text-xs">Payment karke screenshot WhatsApp pe bhejo</p></div>}
                  <button onClick={()=>{setPaid(true); alert(`Fees Submitted via ${payMethod}! Sir ko request chali gayi ✅`)}} className="w-full bg-green-600 text-white py-3.5 rounded-2xl font-bold">Pay ₹{selected.fees} via {payMethod} →</button>
                </div>
              )}
              {(paid || selected.status==="Paid") && <p className="text-sm text-green-600 font-bold mt-3">Thank you! Receipt WhatsApp pe mil jayegi 🙏</p>}
            </div>
            <div className="bg-white border rounded-3xl p-4 mt-3"><h3 className="font-black text-sm">Fees History</h3><div className="flex justify-between text-sm mt-2"><span>Nov 2026</span><span className="font-bold text-green-600">Paid • UPI</span></div><div className="flex justify-between text-sm mt-1"><span>Oct 2026</span><span className="font-bold text-green-600">Paid • Cash</span></div></div>
          </div>
        )}

        {tab==="attendance" && (
          <div><h2 className="text-xl font-black mb-3">My Attendance ✅</h2>
            <div className="bg-white border rounded-3xl p-5 text-center"><p className="text-5xl font-black text-green-600">{selected.attendance}%</p><p className="text-sm text-gray-500">Total Attendance • 17 / 20 Classes Present</p><div className="w-full bg-gray-100 h-3 rounded-full mt-3 overflow-hidden"><div className="bg-green-500 h-3 rounded-full" style={{width:`${selected.attendance}%`}}></div></div></div>
            <div className="space-y-2 mt-3">{["Mon, 8 Dec - Present ✅","Tue, 9 Dec - Present ✅","Wed, 10 Dec - Absent ❌","Thu, 11 Dec - Present ✅","Fri, 12 Dec - Present ✅"].map((a,i)=>(<div key={i} className="bg-white border rounded-2xl p-3 flex justify-between text-sm font-bold"><span>{a.split(" - ")[0]}</span><span>{a.split(" - ")[1]}</span></div>))}</div>
          </div>
        )}
      </main>
    </div>
  );
}