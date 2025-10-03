"use client";
import { useEffect, useState } from "react";

/**
 * ThemeToggle
 * - Toggles light/dark by adding/removing the `dark` class on <html>
 * - Persists choice in localStorage
 * - Respects system preference on first load
 * - No extra deps (Tailwind's 'dark' mode compatible)
 */
export default function ThemeToggle() {
  const KEY = "theme"; // 'light' | 'dark'
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Initialize from storage or prefers-color-scheme
  useEffect(() => {
    const stored = localStorage.getItem(KEY) as "light" | "dark" | null;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = stored ?? (prefersDark ? "dark" : "light");
    applyTheme(initial);
  }, []);

  function applyTheme(next: "light" | "dark") {
    setTheme(next);
    const root = document.documentElement; // <html>
    root.classList.toggle("dark", next === "dark");
    localStorage.setItem(KEY, next);
  }

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => applyTheme(theme === "dark" ? "light" : "dark")}
      className="
        inline-flex items-center gap-2 rounded-lg border px-3 py-2
        text-sm font-medium transition-colors
        border-slate-300 bg-white hover:bg-slate-50 text-slate-700
        dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200
        shadow-sm
      "
    >
      {theme === "dark" ? (
        <>
          {/* Sun icon */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.8 1.42-1.42zm10.48 0l1.79-1.8 1.41 1.41-1.8 1.79-1.4-1.4zM12 4V1h-0v3h0zm0 19v-3h0v3h0zM4 12H1v0h3v0zm19 0h-3v0h3v0zM6.76 19.16l-1.42 1.42-1.79-1.8 1.41-1.41 1.8 1.79zm12.07-.38l1.8 1.79-1.41 1.41-1.79-1.8 1.4-1.4zM12 7a5 5 0 100 10 5 5 0 000-10z"/>
          </svg>
          Light
        </>
      ) : (
        <>
          {/* Moon icon */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
          </svg>
          Dark
        </>
      )}
    </button>
  );
}
