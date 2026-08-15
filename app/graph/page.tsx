import { participants } from "@/data/participants";
import { getSeasonProgress } from "@/lib/season-progress";
import SeasonChart from "@/components/SeasonChart";

export default async function GraphPage() {
  const progress = await getSeasonProgress(participants);

  return (
    <div className="flex flex-col gap-4">
      <header>
        <h1 className="text-2xl font-bold text-[var(--pl-purple)]">Poengutvikling</h1>
        <p className="mt-1 text-sm text-zinc-500">Poeng fra tabellgjetningen etter hver spilte runde.</p>
      </header>

      {!progress ? (
        <p className="text-sm text-zinc-500">
          Sesongen har ikke startet ennå — grafen vises her når de første rundene er spilt.
        </p>
      ) : (
        <div className="rounded-xl border border-zinc-200 bg-white px-4 py-4">
          <SeasonChart rounds={progress.rounds} series={progress.series} />
        </div>
      )}
    </div>
  );
}
