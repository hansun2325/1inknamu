"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "밝은 화면으로 전환" : "어두운 화면으로 전환"}
      className="rounded-full border border-neutral-200 bg-white p-2.5 text-lg shadow-sm transition hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
    >
      {/* 첫 렌더 전에는 비워 두어 깜빡임 방지 */}
      <span aria-hidden className="block h-6 w-6 leading-6">
        {dark === null ? "" : dark ? "☀️" : "🌙"}
      </span>
    </button>
  );
}
