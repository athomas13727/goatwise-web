"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppProviders";

const tabs = [
  { href: "/", label: "Practice", icon: "❓" },
  { href: "/scores", label: "Scores", icon: "📊" },
  { href: "/settings", label: "Settings", icon: "⚙️" },
] as const;

export function BottomNav() {
  const pathname = usePathname();
  const { session, hydrated } = useApp();

  // Hide nav during an active quiz/results flow on the home page
  const inQuizFlow =
    hydrated &&
    !!session &&
    (pathname === "/" || pathname === "");

  const hide =
    inQuizFlow ||
    pathname.startsWith("/quiz") ||
    pathname.startsWith("/results");

  if (hide) return null;

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-black/5 bg-white/95 backdrop-blur"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="mx-auto flex max-w-lg">
        {tabs.map((tab) => {
          const active =
            tab.href === "/"
              ? pathname === "/" || pathname === ""
              : pathname.startsWith(tab.href);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-1 flex-col items-center gap-0.5 py-2.5 text-xs font-semibold transition ${
                active ? "text-[var(--primary)]" : "text-[var(--muted)]"
              }`}
            >
              <span className="text-lg" aria-hidden>
                {tab.icon}
              </span>
              {tab.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
