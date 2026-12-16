"use client";
import { useState, useEffect } from "react";

const INITIAL_STUDENTS = [
  { name: "Aarav Sharma", inst: "Guitar", level: "Beginner", fees: 1500, status: "Paid", present: true },
  { name: "Priya Singh", inst: "Piano", level: "Intermediate", fees: 2000, status: "Pending", present: true },
  { name: "Rohan Verma", inst: "Tabla", level: "Advanced", fees: 1800, status: "Paid", present: false },
  { name: "Ananya Gupta", inst: "Vocal", level: "Beginner", fees: 1200, status: "Paid", present: true },
];

export default function TeacherDashboard() {
  const [students] = useState(INITIAL_STUDENTS);
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(new Date().toDateString());
  }, []);

  const totalFees = students.reduce((sum, s) => sum + s.fees, 0);
  const paidCount = students.filter((s) => s.status === "Paid").length;
  const presentCount = students.filter((s) => s.present).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-pink-50 to-blue-100">
      <header className="bg-white sticky top-0 z-20 border-b shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex gap-2 items-center">
            <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-pink-500 rounded-xl flex items-center justify-center text-xl">🎵</div>
            <div>
              <h1 className="font-black">Music Gurukul</h1>
              <p className="text-xs text-gray-500">Teacher Dashboard</p>
            </div>
          </div>
          <a href="/Student" className="bg-violet-600 text-white px-4 py-2 rounded-full text-sm font-bold">Student View</a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6">
        <div>
          <h2 className="text-3xl font-black">Namaste Sir! 🙏</h2>
          <p className="text-gray-600 text-sm">{today} • Aapki classes ready hain</p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 my-4">
            <div className="bg-gradient-to-br from-violet-500 to-purple-600 text-white p-4 rounded-3xl"><p className="text-xs opacity-80">Total Students</p><p className="text-3xl font-black">{students.length}</p></div>
            <div className="bg-gradient-to-br from-green-400 to-emerald-600 text-white p-4 rounded-3xl"><p className="text-xs opacity-80">Today Present</p><p className="text-3xl font-black">{presentCount}</p></div>
            <div className="bg-gradient-to-br from-blue-400 to-indigo-600 text-white p-4 rounded-3xl"><p className="text-xs opacity-80">Fees Collected</p><p className="text-3xl font-black">₹{totalFees}</p></div>
            <div className="bg-gradient-to-br from-pink-400 to-rose-600 text-white p-4 rounded-3xl"><p className="text-xs opacity-80">Paid Students</p><p className="text-3xl font-black">{paidCount}</p></div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm p-4 mt-4">
          <h3 className="font-black text-lg mb-3">Students</h3>
          <div className="space-y-3">
            {students.map((s) => (
              <div key={s.name} className="flex justify-between items-center border rounded-2xl p-3">
                <div>
                  <p className="font-bold">{s.name}</p>
                  <p className="text-xs text-gray-500">{s.inst} • {s.level}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold">₹{s.fees}</p>
                  <span className={`text-xs px-2 py-1 rounded-full font-bold ${s.status === "Paid" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>{s.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}