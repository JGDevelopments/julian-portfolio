"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = mounted ? resolvedTheme === "dark" : false;

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={[
        "relative inline-flex h-9 w-[72px] items-center rounded-full border transition",
        "border-black/10 bg-white hover:bg-black/[0.03]",
        "dark:border-white/15 dark:bg-black dark:hover:bg-white/[0.06]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent))] focus-visible:ring-offset-2",
        "focus-visible:ring-offset-white dark:focus-visible:ring-offset-black",
      ].join(" ")}
    >
      {/* Track icons */}
      <span className="absolute left-2 flex items-center justify-center text-black/50 dark:text-white/50">
        <Sun size={14} />
      </span>
      <span className="absolute right-2 flex items-center justify-center text-black/50 dark:text-white/50">
        <Moon size={14} />
      </span>

      {/* Knob */}
      <span
        className={[
          "absolute h-7 w-7 rounded-full transition-transform duration-200",
          "bg-[hsl(var(--accent))]",
          isDark ? "translate-x-[38px]" : "translate-x-[4px]",
        ].join(" ")}
      />
    </button>
  );
}