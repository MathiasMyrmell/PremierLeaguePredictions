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

const WIDTH = 320;
const ROW_HEIGHT = 16;
const MARGIN = { top: 10, right: 12, bottom: 10, left: 30 };
const PLOT_WIDTH = WIDTH - MARGIN.left - MARGIN.right;

export default function SeasonChart({ rounds, series }: Props) {
  const allPoints = series.flatMap((s) => s.points);
  const minX = Math.min(0, ...allPoints);
  const maxX = Math.max(0, ...allPoints);
  const xRange = maxX - minX || 1;

  const plotHeight = rounds.length > 1 ? (rounds.length - 1) * ROW_HEIGHT : ROW_HEIGHT;
  const height = MARGIN.top + MARGIN.bottom + plotHeight;

  const xFor = (value: number) => MARGIN.left + ((value - minX) / xRange) * PLOT_WIDTH;
  const yFor = (index: number) =>
    MARGIN.top + (rounds.length > 1 ? index * ROW_HEIGHT : plotHeight / 2);
  const zeroX = xFor(0);

  // Cap round labels so they stay readable even across a full 38-round season.
  const labelStep = Math.max(1, Math.ceil(rounds.length / 19));
  const rankedForLegend = [...series].sort((a, b) => (b.points.at(-1) ?? 0) - (a.points.at(-1) ?? 0));

  return (
    <div className="flex flex-col gap-3">
      <svg
        viewBox={`0 0 ${WIDTH} ${height}`}
        className="w-full"
        role="img"
        aria-label="Poengutvikling per runde"
      >
        <line x1={zeroX} x2={zeroX} y1={MARGIN.top} y2={height - MARGIN.bottom} stroke="#d4d4d8" strokeDasharray="4 4" />

        {rounds.map((round, i) =>
          i % labelStep === 0 ? (
            <text key={round} x={MARGIN.left - 6} y={yFor(i) + 3} fontSize={9} textAnchor="end" fill="#71717a">
              {round}
            </text>
          ) : null
        )}

        {series.map((s, seriesIndex) => {
          const color = COLORS[seriesIndex % COLORS.length];
          const path = s.points.map((value, i) => `${i === 0 ? "M" : "L"}${xFor(value)},${yFor(i)}`).join(" ");
          const lastIndex = s.points.length - 1;
          return (
            <g key={s.slug}>
              <path d={path} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
              <circle cx={xFor(s.points[lastIndex])} cy={yFor(lastIndex)} r={3} fill={color} />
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
