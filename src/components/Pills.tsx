export function Pills({ items }: { items: string[] }) {
    return (
      <div className="flex flex-wrap gap-2">
        {items.map((t) => (
          <span
            key={t}
            className="rounded-full border border-black/10 bg-white px-2.5 py-1 text-xs text-black/70
                       dark:border-white/15 dark:bg-black dark:text-white/70"
          >
            {t}
          </span>
        ))}
      </div>
    );
  }