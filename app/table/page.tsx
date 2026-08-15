import { getLiveStandings } from "@/lib/standings";

export default async function TablePage() {
  const standings = await getLiveStandings();

  return (
    <div className="flex flex-col gap-4">
      <header>
        <h1 className="text-2xl font-bold text-[var(--pl-purple)]">Tabellen</h1>
        <p className="mt-1 text-sm text-zinc-500">
          {standings
            ? `Oppdatert ${new Date(standings.fetchedAt).toLocaleString("nb-NO")}`
            : "Livetabell utilgjengelig"}
        </p>
      </header>

      {!standings ? (
        <p className="text-sm text-zinc-500">
          Sett miljøvariabelen FOOTBALL_DATA_API_KEY for å vise Premier League-tabellen her.
        </p>
      ) : !standings.hasSeasonStarted ? (
        <p className="text-sm text-zinc-500">
          Sesongen har ikke startet ennå — tabellen (og alles poengsum) vises her når de første
          kampene er spilt.
        </p>
      ) : (
        <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50 text-left text-xs uppercase text-zinc-500">
                <th className="px-3 py-2">#</th>
                <th className="px-3 py-2">Lag</th>
                <th className="px-3 py-2 text-center">K</th>
                <th className="px-3 py-2 text-right">P</th>
              </tr>
            </thead>
            <tbody>
              {standings.raw.map((row) => (
                <tr key={row.apiName} className="border-b border-zinc-100 last:border-0">
                  <td className="px-3 py-2 text-zinc-500">{row.position}</td>
                  <td className="px-3 py-2 font-medium">{row.apiName}</td>
                  <td className="px-3 py-2 text-center text-zinc-500">{row.playedGames}</td>
                  <td className="px-3 py-2 text-right font-semibold">{row.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
