import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AccentPicker } from "@/components/AccentPicker";

const nav = [
  { href: "/projects", label: "Projects" },
  { href: "/verizon", label: "Verizon Suite" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/70 backdrop-blur dark:border-white/10 dark:bg-black/60">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-6 py-3">
        <Link href="/" className="font-semibold tracking-tight">
          Julian<span className="text-black/50 dark:text-white/60">.dev</span>
        </Link>

        <nav className="flex items-center gap-2 text-sm">
          <div className="hidden md:flex items-center">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-2 text-black/70 transition hover:bg-black/[0.03] hover:text-black
                           dark:text-white/70 dark:hover:bg-white/[0.06] dark:hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <ThemeToggle />
            <AccentPicker />
          </div>

          <Link
            href="/projects"
            className="rounded-full border border-[hsl(var(--accent-foreground))] bg-[hsl(var(--accent))] px-4 py-2 text-sm font-medium text-[hsl(var(--accent-foreground))] transition hover:opacity-90
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent))] focus-visible:ring-offset-2
                       focus-visible:ring-offset-white dark:focus-visible:ring-offset-black"
          >
            View Work
          </Link>
        </nav>
      </div>
    </header>
  );
}
