"use client";
import { useState } from "react";
import { SYLLABUS, TIMETABLE, UPI_ID, rupees, useStudents, useToday } from "../lib/data";
import Gate from "../lib/Gate";

const card = "bg-white border rounded-3xl p-4";

export default function Page() {
  return <Gate><StudentPage /></Gate>;
}

function StudentPage() {
  const { students } = useStudents();
  const { date } = useToday();
  const [id, setId] = useState<number | null>(null);
  const me = students.find((s) => s.id === id) ?? students[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-pink-50 to-blue-100 text-gray-900">
      <header className="bg-white border-b px-4 py-3">
        <div className="max-w-2xl mx-auto flex justify-between items-center">
          <h1 className="font-black text-violet-700">🎵 Music Gurukul</h1>
          <a href="/" className="border px-3 py-2 rounded-full text-sm font-bold">Teacher View</a>
        </div>
      </header>

      {!me && <p className="p-6 text-center">Abhi koi record nahi mila. Teacher se apna email add karwao.</p>}
      {me && (
        <main className="max-w-2xl mx-auto px-4 py-5 space-y-3">
          <select aria-label="Apna naam chuno" value={me.id} onChange={(e) => setId(Number(e.target.value))} className="w-full border rounded-xl px-3 py-3 bg-white font-bold">
            {students.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          <div>
            <h2 className="text-3xl font-black">Namaste {me.name.split(" ")[0]}! 🙏</h2>
            <p className="text-sm text-gray-600">{date}</p>
            <p className="text-sm text-gray-600">{me.inst} • {me.level}</p>
          </div>

          <section className={card}>
            <h3 className="font-black">💰 Fees: {rupees(me.fees)}</h3>
            {me.status === "Paid" ? (
              <p className="text-green-700 font-bold text-sm">Paid via {me.method} ✅</p>
            ) : (
              <p className="text-red-700 font-bold text-sm break-all">Pending. UPI: {UPI_ID}</p>
            )}
          </section>

          <section className={card}>
            <h3 className="font-black">🗓️ Meri Classes</h3>
            {TIMETABLE.filter((t) => t.inst === me.inst).map((t) => (
              <p key={t.day + t.time} className="text-sm mt-1">{t.day} • {t.time} • {t.batch}</p>
            ))}
          </section>

          {SYLLABUS[me.inst] && (
            <section className={card}>
              <h3 className="font-black">📚 Syllabus</h3>
              {SYLLABUS[me.inst].map((x, i) => <p key={x} className="text-sm mt-1">Level {i + 1}: {x}</p>)}
            </section>
          )}

          <a href={me.drive} target="_blank" rel="noreferrer" className="block text-center bg-violet-600 text-white py-3 rounded-2xl font-bold">📁 Mera Drive Folder</a>
        </main>
      )}
    </div>
  );
}
