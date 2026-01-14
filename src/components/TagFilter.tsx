"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";

export function TagFilter({
  allTags,
  onChange,
}: {
  allTags: string[];
  onChange: (tags: string[]) => void;
}) {
  const [selected, setSelected] = useState<string[]>([]);

  function toggle(tag: string) {
    setSelected((prev) => {
      const next = prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag];
      onChange(next);
      return next;
    });
  }

  const hasAny = selected.length > 0;

  return (
    <div className="flex flex-wrap gap-2">
      <button
        className={clsx(
          "rounded-full border px-3 py-1 text-sm",
          hasAny ? "opacity-100" : "opacity-60"
        )}
        onClick={() => {
          setSelected([]);
          onChange([]);
        }}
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
              active ? "bg-black text-white" : "hover:bg-black/5"
            )}
          >
            {tag}
          </button>
        );
      })}
    </div>
  );
}