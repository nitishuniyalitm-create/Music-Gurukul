"use client";
import { useState, useEffect } from "react";

type Student = { id:number; name:string; phone:string; inst:string; level:string; fees:number; status:string; method:string; drive:string; present:boolean };

const INSTRUMENTS = [
  { n:"Guitar", e:"🎸", c:"from-orange-400 to-red-400" },
  { n:"Piano", e:"🎹", c:"from-blue-400 to-cyan-400" },
  { n:"Tabla", e:"🥁", c:"from-amber-400 to-yellow-500" },
  { n:"Vocal", e:"🎤", c:"from-pink-400 to-purple-500" },
  { n:"Violin", e:"🎻", c:"from-violet-400 to-purple-600" },
  { n:"Drums", e:"🥁", c:"from-green-400 to-emerald-500" },
];

const INITIAL: Student[] = [
  { id:1, name:"Aarav Sharma", phone:"98765 43210", inst:"Guitar", level:"Beginner", fees:1500, status:"Paid", method:"UPI", drive:"https://drive.google.com", present:true },
  { id:2, name:"Priya Singh", phone:"98765 43211", inst:"Piano", level:"Intermediate", fees:2000, status:"Pending", method:"-", drive:"https://drive.google.com", present:false },
  { id:3, name:"Rohan Verma", phone:"98765 43212", inst:"Tabla", level:"Advanced", fees:1800, status:"Paid", method:"Cash", drive:"https://drive.google.com", present:true },
  { id:4, name:"Sneha Gupta", phone:"98765 43213", inst:"Vocal", level:"Beginner", fees:1200, status:"Pending", method:"-", drive:"https://drive.google.com", present:false },
  { id:5, name:"Kabir Mehta", phone:"98765 43214", inst:"Violin", level:"Intermediate", fees:2200, status:"Paid", method:"UPI", drive:"https://drive.google.com", present:true },
  { id:6, name:"Ishita Rawat", phone:"98765 43215", inst:"Drums", level:"Beginner", fees:1500, status:"Paid", method:"Cash", drive:"https://drive.google.com", present:true },
];

const TIMETABLE = [
  { day:"Mon", time:"5:00 PM", inst:"Guitar", batch:"Batch A - Beginner", count:5 },
  { day:"Mon", time:"6:30 PM", inst:"Piano", batch:"Batch B - Intermediate", count:3 },
  { day:"Tue", time:"5:00 PM", inst:"Tabla", batch:"Batch A - Advanced", count:4 },
  { day:"Tue", time:"6:30 PM", inst:"Vocal", batch:"Batch A - Beginner", count:6 },
  { day:"Wed", time:"5:00 PM", inst:"Guitar", batch:"Batch B - Intermediate", count:4 },
  { day:"Thu", time:"5:00 PM", inst:"Violin", batch:"Batch A", count:3 },
  { day:"Fri", time:"5:00 PM", inst:"Drums", batch:"Batch A", count:4 },
  { day:"Sat", time:"10:00 AM", inst:"Vocal", batch:"Weekend Special", count:8 },
  { day:"Sat", time:"12:00 PM", inst:"Piano", batch:"Weekend Special", count:5 },
];

export default function Home(){
  const [tab, setTab] = useState("dashboard");
  const [students, setStudents] = useState<Student[]>(INITIAL);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [day, setDay] = useState("Mon");
  const [payIdx, setPayIdx] = useState<number|null>(null);
  const [payMethod, setPayMethod] = useState("UPI");
  const [form, setForm] = useState({name:"",phone:"",inst:"Guitar",level:"Beginner",fees:"",drive:""});

  useEffect(()=>{
    const saved = localStorage.getItem("music-students");
    if(saved) setStudents(JSON.parse(saved));
  },[]);
  useEffect(()=>{ localStorage.setItem("music-students", JSON.stringify(students)); },[students]);

  const addStudent = ()=>{
    if(!form.name) return alert("Naam to daalo!");
    setStudents([{id:Date.now(), name:form.name, phone:form.phone||"—", inst:form.inst, level:form.level, fees:Number(form.fees)||1500, status:"Pending", method:"-", drive:form.drive||"#", present:false}, ...students]);
    setForm({name:"",phone:"",inst:"Guitar",level:"Beginner",fees:"",drive:""});
    setTab("students");
  };

  const filtered = students.filter(s => (filter==="All"||s.inst===filter) && s.name.toLowerCase().includes(search.toLowerCase()));
  const tabs = [["dashboard","🏠 Dashboard"],["students","👨‍🎓 Students"],["timetable","🗓️ Time Table"],["attendance","✅ Attendance"],["tutorials","🎥 Tutorials"],["notes","📚 Notes"],["fees","💰 Fees"]];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-pink-50 via-violet-50 to-blue-50">
      <header className="bg-white/90 sticky top-0 z-20 border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex gap-3 items-center">
            <div className="w-11 h-11 bg-gradient-to-br from-violet-600 via-pink-500 to-orange-400 rounded-2xl flex items-center justify-center text-2xl">🎵</div>
            <div><h1 className="font-black text-xl bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">Music Gurukul</h1><p className="text-xs text-gray-500">Teacher Dashboard • Nitish Sir 🎶</p></div>
          </div>
          <button onClick={()=>setTab("students")} className="bg-gradient-to-r from-violet-600 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-bold">+ Add Student</button>
        </div>
        <div className="max-w-7xl mx-auto px-4 pb-3 flex gap-2 overflow-x-auto">
          {tabs.map(([id,label])=>(
            <button key={id} onClick={()=>setTab(id)} className={`px-4 py-2 rounded-full text-sm font-bold border whitespace-nowrap ${tab===id?"bg-black text-white":"bg-white"}`}>{label}</button>
          ))}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-5">
        {tab==="dashboard" && (
          <div>
            <h2 className="text-3xl font-black">Namaste Sir! 🙏</h2>
            <p className="text-gray-600 text-sm">{new Date().toDateString()} • Aapki classes ready hain</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 my-4">
              <div className="bg-gradient-to-br from-violet-500 to-purple-600 text-white p-4 rounded-3xl"><p className="text-xs opacity-80">Total Students</p><p className="text-3xl font-black">{students.length}</p></div>
              <div className="bg-gradient-to-br from-green-400 to-emerald-600 text-white p-4 rounded-3xl"><p className="text-xs opacity-80">Today Present</p><p className="text-3xl font-black">{students.filter(s=>s.present).length}</p></div>
              <div className="bg-gradient-to-br from-orange-400 to-pink-500 text-white p-4 rounded-3xl"><p className="text-xs opacity-80">Fees Collected</p><p className="text-3xl font-black">₹{students.filter(s=>s.status==="Paid").reduce((a,b)=>a+b.fees,0).toLocaleString("en-IN")}</p><p className="text-xs">Pending ₹{students.filter(s=>s.status==="Pending").reduce((a,b)=>a+b.fees,0)}</p></div>
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white p-4 rounded-3xl"><p className="text-xs opacity-80">Next Class</p><p className="font-bold">🎸 Guitar - Batch A</p><p className="text-xs">Today, 5:00 PM</p></div>
            </div>
            <h3 className="font-black text-lg mb-2">🎨 Instrument Wise</h3>
            <div className="grid grid-cols-3 lg:grid-cols-6 gap-3 mb-5">
              {INSTRUMENTS.map(it=>(
                <div key={it.n} onClick={()=>{setFilter(it.n); setTab("students")}} className={`bg-gradient-to-br ${it.c} text-white rounded-3xl p-3 cursor-pointer`}><p className="text-2xl">{it.e}</p><p className="font-bold text-sm">{it.n}</p><p className="text-xs">{students.filter(s=>s.inst===it.n).length} Students</p></div>
              ))}
            </div>
            <div className="grid lg:grid-cols-2 gap-4">
              <div className="bg-white rounded-3xl border p-4"><h3 className="font-black mb-3">🗓️ Aaj Ka Time Table</h3>{TIMETABLE.slice(0,3).map((t,i)=>(<div key={i} className="flex justify-between bg-gray-50 p-3 rounded-2xl mb-2"><div><p className="font-bold text-sm">{t.inst} - {t.batch}</p><p className="text-xs">{t.time}</p></div><span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-bold">Upcoming</span></div>))}<button onClick={()=>setTab("timetable")} className="w-full bg-gray-100 py-2 rounded-xl text-sm font-bold">Full Time Table →</button></div>
              <div className="bg-white rounded-3xl border p-4"><h3 className="font-black mb-3">💰 Fees Pending</h3>{students.filter(s=>s.status==="Pending").map(s=>(<div key={s.id} className="flex justify-between bg-red-50 p-3 rounded-2xl mb-2"><div><p className="font-bold text-sm">{s.name}</p><p className="text-xs">₹{s.fees} • {s.inst}</p></div><button onClick={()=>setPayIdx(students.indexOf(s))} className="bg-green-600 text-white text-xs px-3 py-2 rounded-full font-bold">Collect</button></div>))}</div>
            </div>
          </div>
        )}

        {tab==="students" && (
          <div>
            <div className="flex justify-between mb-3"><h2 className="text-2xl font-black">All Students</h2><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍 Search..." className="border rounded-full px-4 py-2 text-sm w-64 outline-none bg-white"/></div>
            <div className="flex gap-2 overflow-x-auto pb-3">{["All",...INSTRUMENTS.map(i=>i.n)].map(f=>(<button key={f} onClick={()=>setFilter(f)} className={`border px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap ${filter===f?"bg-violet-600 text-white":"bg-white"}`}>{f}</button>))}</div>
            <div className="bg-white border rounded-3xl p-4 mb-4 grid md:grid-cols-4 gap-2">
              <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Student Name" className="border rounded-xl px-3 py-2.5 text-sm"/>
              <input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="Phone" className="border rounded-xl px-3 py-2.5 text-sm"/>
              <select value={form.inst} onChange={e=>setForm({...form,inst:e.target.value})} className="border rounded-xl px-3 py-2.5 text-sm">{INSTRUMENTS.map(i=><option key={i.n}>{i.n}</option>)}</select>
              <select value={form.level} onChange={e=>setForm({...form,level:e.target.value})} className="border rounded-xl px-3 py-2.5 text-sm"><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select>
              <input value={form.fees} onChange={e=>setForm({...form,fees:e.target.value})} placeholder="Fees ₹" type="number" className="border rounded-xl px-3 py-2.5 text-sm"/>
              <input value={form.drive} onChange={e=>setForm({...form,drive:e.target.value})} placeholder="Drive Link" className="border rounded-xl px-3 py-2.5 text-sm md:col-span-2"/>
              <button onClick={addStudent} className="bg-black text-white rounded-xl py-2.5 text-sm font-bold">Add Student →</button>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">{filtered.map(s=>{ const idx=students.indexOf(s); const col=INSTRUMENTS.find(i=>i.n===s.inst)?.c||""; return (
              <div key={s.id} className="bg-white border rounded-3xl p-4"><div className="flex justify-between"><div className={`w-11 h-11 bg-gradient-to-br ${col} text-white rounded-full flex items-center justify-center font-black`}>{s.name[0]}</div><span className={`text-xs font-bold px-2 py-1 rounded-full h-fit ${s.status==="Paid"?"bg-green-100 text-green-700":"bg-red-100 text-red-700"}`}>{s.status} {s.status==="Paid"?`• ${s.method}`:""}</span></div><h3 className="font-bold mt-2">{s.name}</h3><p className="text-xs text-gray-500">📞 {s.phone} • {s.level}</p><p className="text-xs mt-2"><span className="bg-gray-100 px-2 py-1 rounded-full font-bold">{s.inst}</span> <span className="bg-gray-100 px-2 py-1 rounded-full">₹{s.fees}/month</span></p><div className="flex gap-2 mt-3"><a href={s.drive} target="_blank" className="flex-1 text-center bg-violet-50 text-violet-700 py-2.5 rounded-xl text-xs font-bold">📁 Drive Link</a><button onClick={()=>setPayIdx(idx)} className="flex-1 bg-black text-white py-2.5 rounded-xl text-xs font-bold">{s.status==="Paid"?"Paid ✅":"Collect Fees"}</button></div></div>
            )})}</div>
          </div>
        )}

        {tab==="timetable" && (
          <div><h2 className="text-2xl font-black mb-3">Weekly Time Table 🗓️</h2><div className="flex gap-2 overflow-x-auto pb-3">{["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(d=>(<button key={d} onClick={()=>setDay(d)} className={`border px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap ${day===d?"bg-pink-500 text-white":"bg-white"}`}>{d}</button>))}</div><div className="space-y-3">{TIMETABLE.filter(t=>t.day===day).map((t,i)=>(<div key={i} className="bg-white border rounded-3xl p-4 flex justify-between"><div><p className="font-bold">{t.inst} - {t.batch}</p><p className="text-xs text-gray-500">{t.day} • {t.time} • {t.count} Students</p></div><span className="bg-violet-100 text-violet-700 text-xs px-3 py-1.5 rounded-full font-bold">Class</span></div>))}{TIMETABLE.filter(t=>t.day===day).length===0 && <div className="bg-white border rounded-3xl p-6 text-center font-bold">Is din koi class nahi hai 🎉</div>}</div></div>
        )}

        {tab==="attendance" && (
          <div><h2 className="text-2xl font-black mb-3">Today's Attendance ✅</h2><div className="space-y-2">{students.map((s,i)=>(<div key={s.id} className="bg-white border rounded-2xl p-3 flex justify-between items-center"><div className="flex gap-3 items-center"><div className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center font-bold">{s.name[0]}</div><div><p className="font-bold text-sm">{s.name}</p><p className="text-xs text-gray-500">{s.inst}</p></div></div><div className="flex gap-2"><button onClick={()=>{const n=[...students]; n[i].present=true; setStudents(n)}} className={`px-4 py-2 rounded-full text-xs font-bold ${s.present?"bg-green-600 text-white":"bg-gray-100"}`}>✅ Present</button><button onClick={()=>{const n=[...students]; n[i].present=false; setStudents(n)}} className={`px-4 py-2 rounded-full text-xs font-bold ${!s.present?"bg-red-500 text-white":"bg-gray-100"}`}>❌ Absent</button></div></div>))}</div><button onClick={()=>alert("Attendance Save Ho Gayi! ✅")} className="mt-4 w-full bg-green-600 text-white py-3.5 rounded-2xl font-bold">Save Attendance ✅</button></div>
        )}

        {tab==="tutorials" && (
          <div><h2 className="text-2xl font-black mb-4">Video Tutorials 🎥</h2><div className="grid md:grid-cols-3 gap-3">{[{t:"Basic Chords - Part 1",c:"Guitar",e:"🎸",g:"from-orange-400 to-red-500"},{t:"Teen Taal - Full Lesson",c:"Tabla",e:"🥁",g:"from-amber-400 to-yellow-500"},{t:"Riyaaz - Morning Practice",c:"Vocal",e:"🎤",g:"from-pink-400 to-purple-500"}].map((v,i)=>(<div key={i} className="bg-white border rounded-3xl overflow-hidden"><div className={`bg-gradient-to-br ${v.g} aspect-video flex items-center justify-center text-5xl`}>{v.e}</div><div className="p-4"><span className="text-xs bg-violet-100 px-2 py-1 rounded-full font-bold">{v.c}</span><h3 className="font-bold mt-2">{v.t}</h3><a href="#" className="text-violet-600 text-sm font-bold mt-2 block">▶️ Open Drive Link ↗</a></div></div>))}</div></div>
        )}

        {tab==="notes" && (
          <div><h2 className="text-2xl font-black mb-4">Notes & Syllabus 📚</h2><div className="grid md:grid-cols-2 gap-3">{[{t:"🎸 Guitar Syllabus",d:["Level 1: Basic Chords","Level 2: Barre Chords","Level 3: Fingerstyle"]},{t:"🎹 Piano Syllabus",d:["Level 1: Notes","Level 2: Scales","Level 3: Classical + Bollywood"]},{t:"🥁 Tabla Syllabus",d:["Level 1: Kayda, Teen Taal","Level 2: Rela, Tukda","Level 3: Lehera, Solo"]},{t:"🎤 Vocal Syllabus",d:["Level 1: Sargam","Level 2: Ragas - Yaman","Level 3: Bandish, Taal"]}].map((n,i)=>(<div key={i} className="bg-white border rounded-3xl p-4"><h3 className="font-black">{n.t}</h3><ul className="text-sm mt-2 space-y-1 text-gray-600">{n.d.map(x=><li key={x}>• {x}</li>)}</ul><a href="#" className="text-violet-600 font-bold text-sm mt-3 block">📁 Open Drive Folder ↗</a></div>))}</div></div>
        )}

        {tab==="fees" && (
          <div><div className="flex justify-between mb-3"><h2 className="text-2xl font-black">Fees - December 💰</h2><div className="flex gap-2"><span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-xs font-bold">UPI: ₹{students.filter(s=>s.status==="Paid"&&s.method==="UPI").reduce((a,b)=>a+b.fees,0)}</span><span className="bg-orange-100 text-orange-700 px-3 py-1.5 rounded-full text-xs font-bold">Cash: ₹{students.filter(s=>s.status==="Paid"&&s.method==="Cash").reduce((a,b)=>a+b.fees,0)}</span></div></div><div className="bg-gradient-to-r from-violet-600 to-pink-500 text-white rounded-3xl p-4 mb-4 flex justify-between"><div><p className="text-xs opacity-80">UPI ID for Students</p><p className="font-black">nitish-music@okhdfcbank</p></div><button onClick={()=>alert("UPI ID Copied!")} className="bg-white text-violet-700 px-4 py-2 rounded-full text-sm font-bold">Copy UPI ID</button></div><div className="space-y-2">{students.map((s,i)=>(<div key={s.id} className="bg-white border rounded-3xl p-4 flex justify-between items-center"><div><p className="font-bold">{s.name}</p><p className="text-xs text-gray-500">{s.inst} • ₹{s.fees} {s.status==="Paid"?`• Paid via ${s.method}`:""}</p></div><div className="flex gap-2"><span className={`text-xs font-bold px-3 py-1.5 rounded-full ${s.status==="Paid"?"bg-green-100 text-green-700":"bg-red-100 text-red-700"}`}>{s.status} {s.status==="Paid"?`• ${s.method}`:""}</span>{s.status==="Paid"?<button onClick={()=>{const n=[...students]; n[i].status="Pending"; n[i].method="-"; setStudents(n)}} className="bg-gray-100 px-4 py-2 rounded-full text-xs font-bold">Mark Pending</button>:<button onClick={()=>setPayIdx(i)} className="bg-green-600 text-white px-4 py-2 rounded-full text-xs font-bold">Collect - UPI / Cash</button>}<button onClick={()=>alert(`WhatsApp Reminder sent to ${s.name}`)} className="bg-green-50 text-green-700 px-3 py-2 rounded-full text-xs font-bold">WhatsApp ↗</button></div></div>))}</div></div>
        )}
      </main>

      {payIdx!==null && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-5 w-full max-w-sm">
            <h3 className="font-black text-lg">Collect Fees - {students[payIdx]?.name}</h3><p className="text-sm text-gray-500 mb-4">₹{students[payIdx]?.fees} • {students[payIdx]?.inst}</p>
            <p className="text-xs font-bold mb-2">Payment Method:</p>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <button onClick={()=>setPayMethod("UPI")} className={`border-2 py-3 rounded-2xl font-bold ${payMethod==="UPI"?"border-violet-600 bg-violet-50":"border-gray-200"}`}>📱 UPI<br/><span className="text-xs font-normal">GPay / PhonePe</span></button>
              <button onClick={()=>setPayMethod("Cash")} className={`border-2 py-3 rounded-2xl font-bold ${payMethod==="Cash"?"border-orange-500 bg-orange-50":"border-gray-200"}`}>💵 Cash<br/><span className="text-xs font-normal">Haath me liya</span></button>
            </div>
            <div className="flex gap-2"><button onClick={()=>setPayIdx(null)} className="flex-1 bg-gray-100 py-3 rounded-xl font-bold">Cancel</button><button onClick={()=>{const n=[...students]; n[payIdx].status="Paid"; n[payIdx].method=payMethod; setStudents(n); setPayIdx(null);}} className="flex-1 bg-green-600 text-white py-3 rounded-xl font-bold">✅ Mark Paid</button></div>
          </div>
        </div>
      )}
    </div>
  );
}