"use client";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("mg-theme", next ? "dark" : "light"); } catch {}
  };
  return (
    <button
      onClick={toggle}
      aria-label="Theme badlo"
      className="bg-white fixed top-3 right-3 z-[60] w-11 h-11 rounded-full text-xl flex items-center justify-center"
    >
      {dark ? "☀️" : "🌙"}
    </button>
  );
}
