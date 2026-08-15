"use client";

import { useState } from "react";
import Link from "next/link";
import { CategoryScore } from "@/lib/scoring";

type Props = {
  rank: number;
  slug: string;
  name: string;
  totalPoints: number;
  pending: boolean;
  categories: CategoryScore[];
};

function pointsColor(points: number | null) {
  if (points === null) return "text-zinc-400";
  if (points > 0) return "text-emerald-600";
  if (points < 0) return "text-red-600";
  return "text-zinc-500";
}

export default function LeaderboardRow({ rank, slug, name, totalPoints, pending, categories }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <li className="rounded-xl border border-zinc-200 bg-white shadow-sm">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-4 py-3 text-left active:bg-zinc-100"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-sm font-semibold text-zinc-600">
            {rank}
          </span>
          <div>
            <p className="font-medium leading-tight">{name}</p>
            {pending && <p className="text-xs text-amber-600">Venter på resultat</p>}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-[var(--pl-purple)]">{totalPoints}</span>
          <svg
            className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform ${open ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {open && (
        <div className="border-t border-zinc-100 px-4 py-3">
          <ul className="flex flex-col gap-1.5">
            {categories.map((category) => (
              <li key={category.id} className="flex items-center justify-between gap-3 text-sm">
                <span className="text-zinc-600">{category.label}</span>
                <span className={`shrink-0 font-semibold ${pointsColor(category.points)}`}>
                  {category.points ?? "–"}
                </span>
              </li>
            ))}
          </ul>
          <Link
            href={`/p/${slug}`}
            className="mt-3 flex items-center justify-center rounded-lg bg-[var(--pl-purple)] px-3 py-2 text-sm font-medium text-white active:opacity-80"
          >
            Se gjetninger
          </Link>
        </div>
      )}
    </li>
  );
}
