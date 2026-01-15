"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

type AccentKey = "blue" | "mint" | "violet" | "amber" | "rose" | "mono";

const ACCENTS: Record<AccentKey, { label: string; hsl: string }> = {
  blue: { label: "Electric Blue", hsl: "210 100% 60%" },
  mint: { label: "Mint", hsl: "165 90% 45%" },
  violet: { label: "Violet", hsl: "265 95% 65%" },
  amber: { label: "Amber", hsl: "40 95% 55%" },
  rose: { label: "Rose", hsl: "345 85% 60%" },
  // Monochrome is theme-aware via CSS vars defined in globals.css.
  // Light: black accent on white. Dark: white accent on black.
  mono: { label: "Monochrome", hsl: "var(--mono-accent)" },
};

type AccentContextValue = {
  accent: AccentKey;
  setAccent: (a: AccentKey) => void;
  accents: typeof ACCENTS;
};

const AccentContext = createContext<AccentContextValue | null>(null);

export function AccentProvider({ children }: { children: React.ReactNode }) {
  const [accent, setAccentState] = useState<AccentKey>("blue");

  // Load saved accent
  useEffect(() => {
    const saved = window.localStorage.getItem("accent") as AccentKey | null;
    if (saved && saved in ACCENTS) setAccentState(saved);
  }, []);

  // Apply CSS var + persist
// inside AccentProvider.tsx useEffect that applies vars
  useEffect(() => {
    const hsl = ACCENTS[accent].hsl;
    document.documentElement.style.setProperty("--accent", hsl);

    // Most accents are bright enough to use white text.
    // Monochrome needs to flip with the theme (otherwise it becomes white-on-white in light mode).
    const fg = accent === "mono" ? "var(--mono-accent-foreground)" : "0 0% 100%";
    document.documentElement.style.setProperty("--accent-foreground", fg);

    window.localStorage.setItem("accent", accent);
  }, [accent]);

  const value = useMemo(
    () => ({
      accent,
      setAccent: setAccentState,
      accents: ACCENTS,
    }),
    [accent]
  );

  return <AccentContext.Provider value={value}>{children}</AccentContext.Provider>;
}

export function useAccent() {
  const ctx = useContext(AccentContext);
  if (!ctx) throw new Error("useAccent must be used within AccentProvider");
  return ctx;
}