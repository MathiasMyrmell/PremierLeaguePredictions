"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Ledertavle" },
  { href: "/table", label: "Tabell" },
  { href: "/graph", label: "Graf" },
  { href: "/rules", label: "Regler" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-10 border-t border-zinc-200 bg-white/95 backdrop-blur pb-[calc(env(safe-area-inset-bottom)+0.75rem)]">
      <div className="mx-auto flex max-w-lg">
        {links.map((link) => {
          const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex flex-1 flex-col items-center justify-center gap-0.5 py-3 text-xs font-medium transition-colors ${
                active ? "text-[var(--pl-purple)]" : "text-zinc-500"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${active ? "bg-[var(--pl-purple)]" : "bg-transparent"}`}
              />
              {link.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
