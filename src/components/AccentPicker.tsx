"use client";

import { useAccent } from "@/components/AccentProvider";

export function AccentPicker() {
  const { accent, setAccent, accents } = useAccent();

  return (
    <label className="flex items-center gap-2 text-xs text-black/60 dark:text-white/60">
      <span className="hidden sm:inline">Accent</span>
      <select
        value={accent}
        onChange={(e) => setAccent(e.target.value as any)}
        className="rounded-full border border-black/10 bg-white px-3 py-2 text-xs text-black outline-none transition hover:bg-black/[0.03]
                   dark:border-white/15 dark:bg-black dark:text-white dark:hover:bg-white/[0.06]"
        aria-label="Accent color"
      >
        {Object.entries(accents).map(([key, v]) => (
          <option key={key} value={key}>
            {v.label}
          </option>
        ))}
      </select>
    </label>
  );
}