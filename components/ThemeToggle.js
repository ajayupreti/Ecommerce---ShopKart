"use client";

import { useEffect, useState } from "react";

const ORDER = ["system", "light", "dark"];

function apply(theme) {
  const root = document.documentElement;
  if (theme === "system") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", theme);
}

export default function ThemeToggle() {
  // Start "system" so server and first client render match; sync to the
  // stored value once mounted (mounted also gates a neutral pre-hydration icon).
  const [state, setState] = useState({ theme: "system", mounted: false });
  const { theme, mounted } = state;

  useEffect(() => {
    let stored = "system";
    try {
      stored = window.localStorage.getItem("theme") || "system";
    } catch {}
    // One-time sync from an external store (localStorage) on mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState({ theme: stored, mounted: true });
  }, []);

  function cycle() {
    const next = ORDER[(ORDER.indexOf(theme) + 1) % ORDER.length];
    setState({ theme: next, mounted: true });
    apply(next);
    try {
      window.localStorage.setItem("theme", next);
    } catch {}
  }

  const label = { system: "System", light: "Light", dark: "Dark" }[theme];

  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={`Theme: ${label}. Click to change.`}
      title={`Theme: ${label}`}
      className="grid h-9 w-9 place-items-center rounded-lg text-foreground transition-colors hover:bg-foreground/5"
    >
      {/* Avoid a hydration mismatch: render a neutral icon until mounted. */}
      {!mounted || theme === "system" ? (
        <MonitorIcon />
      ) : theme === "light" ? (
        <SunIcon />
      ) : (
        <MoonIcon />
      )}
    </button>
  );
}

const svg = "h-5 w-5";

function SunIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={svg} aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={svg} aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

function MonitorIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={svg} aria-hidden="true">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}
