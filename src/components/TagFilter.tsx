"use client";

import clsx from "clsx";

export function TagFilter({
  allTags = [],
  selected = [],
  onChange,
}: {
  allTags?: string[];
  selected?: string[];
  onChange: (tags: string[]) => void;
}) {
  const hasAny = selected.length > 0;

  function toggle(tag: string) {
    const next = selected.includes(tag)
      ? selected.filter((t) => t !== tag)
      : [...selected, tag];

    onChange(next);
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button
        className={clsx(
          "rounded-full border px-3 py-1 text-sm transition",
          "border-black/10 text-black/80 hover:bg-black/[0.03]",
          "dark:border-white/15 dark:text-white/80 dark:hover:bg-white/[0.06]",
          hasAny ? "opacity-100" : "opacity-60"
        )}
        onClick={() => onChange([])}
        aria-label="Clear filters"
      >
        Clear
      </button>

      {allTags.map((tag) => {
        const active = selected.includes(tag);
        return (
          <button
            key={tag}
            onClick={() => toggle(tag)}
            className={clsx(
              "rounded-full border px-3 py-1 text-sm transition",
              "border-black/10 hover:bg-black/[0.03]",
              "dark:border-white/15 dark:hover:bg-white/[0.06]",
              active
                ? "bg-[hsl(var(--accent))] text-[hsl(var(--accent-foreground))] border-transparent"
                : "text-black/80 dark:text-white/80"
            )}
          >
            {tag}
          </button>
        );
      })}
    </div>
  );
}