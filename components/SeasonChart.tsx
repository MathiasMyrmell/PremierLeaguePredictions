import { SeasonProgressSeries } from "@/lib/season-progress";

type Props = {
  rounds: number[];
  series: SeasonProgressSeries[];
};

const COLORS = [
  "#38003c",
  "#e11d48",
  "#2563eb",
  "#16a34a",
  "#d97706",
  "#7c3aed",
  "#0891b2",
  "#db2777",
];

const WIDTH = 640;
const HEIGHT = 280;
const MARGIN = { top: 12, right: 12, bottom: 24, left: 28 };
const PLOT_WIDTH = WIDTH - MARGIN.left - MARGIN.right;
const PLOT_HEIGHT = HEIGHT - MARGIN.top - MARGIN.bottom;

export default function SeasonChart({ rounds, series }: Props) {
  const allPoints = series.flatMap((s) => s.points);
  const minY = Math.min(0, ...allPoints);
  const maxY = Math.max(0, ...allPoints);
  const yRange = maxY - minY || 1;

  const xFor = (index: number) =>
    MARGIN.left + (rounds.length > 1 ? (index / (rounds.length - 1)) * PLOT_WIDTH : PLOT_WIDTH / 2);
  const yFor = (value: number) => MARGIN.top + (1 - (value - minY) / yRange) * PLOT_HEIGHT;
  const zeroY = yFor(0);

  // Cap x-axis labels so they stay readable on a phone screen even late in the season.
  const labelStep = Math.max(1, Math.ceil(rounds.length / 6));
  const rankedForLegend = [...series].sort((a, b) => (b.points.at(-1) ?? 0) - (a.points.at(-1) ?? 0));

  return (
    <div className="flex flex-col gap-3">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="w-full" role="img" aria-label="Poengutvikling per runde">
        <line x1={MARGIN.left} x2={WIDTH - MARGIN.right} y1={zeroY} y2={zeroY} stroke="#d4d4d8" strokeDasharray="4 4" />

        {rounds.map((round, i) =>
          i % labelStep === 0 ? (
            <text key={round} x={xFor(i)} y={HEIGHT - 6} fontSize={10} textAnchor="middle" fill="#71717a">
              {round}
            </text>
          ) : null
        )}

        {series.map((s, seriesIndex) => {
          const color = COLORS[seriesIndex % COLORS.length];
          const path = s.points.map((value, i) => `${i === 0 ? "M" : "L"}${xFor(i)},${yFor(value)}`).join(" ");
          const lastIndex = s.points.length - 1;
          return (
            <g key={s.slug}>
              <path d={path} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
              <circle cx={xFor(lastIndex)} cy={yFor(s.points[lastIndex])} r={3} fill={color} />
            </g>
          );
        })}
      </svg>

      <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
        {rankedForLegend.map((s) => {
          const color = COLORS[series.findIndex((original) => original.slug === s.slug) % COLORS.length];
          return (
            <li key={s.slug} className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: color }} />
              <span className="text-zinc-700">{s.name}</span>
              <span className="font-semibold text-zinc-900">{s.points.at(-1)}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
