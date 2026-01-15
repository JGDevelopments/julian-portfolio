import "./globals.css";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AccentProvider } from "@/components/AccentProvider";
import { SpeedInsights } from "@vercel/speed-insights/next"

export const metadata: Metadata = {
  title: "Julian — Full-Stack Developer (React + AWS)",
  description:
    "Portfolio of Julian — full-stack developer focused on React, TypeScript, AWS, and data-driven UIs.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-white text-black antialiased dark:bg-black dark:text-white">
        <ThemeProvider>
          <AccentProvider>
            <SiteHeader />
            {children}
            <SpeedInsights/>
            <footer className="mt-16 border-t border-black/10 dark:border-white/10">
              <div className="mx-auto max-w-5xl px-6 py-10 text-sm text-black/60 dark:text-white/60">
                © {new Date().getFullYear()} Julian. Built with Next.js.
              </div>
            </footer>
          </AccentProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}