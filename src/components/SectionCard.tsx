import React from "react";

export function SectionCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-black/10 bg-black/[0.03] p-6
                        dark:border-white/10 dark:bg-white/[0.03]">
      <h2 className="text-sm font-semibold tracking-tight">{title}</h2>
      <div className="mt-4 text-sm leading-relaxed text-black/75 dark:text-white/75">
        {children}
      </div>
    </section>
  );
}