import { extraQuestions } from "@/data/extra-questions";
import { getLiveScorers, matchPlayerStat } from "@/lib/players";

const statLabels = { goals: "mål", assists: "assists" } as const;

export default async function RulesPage() {
  const liveQuestions = extraQuestions.filter((question) => question.liveStat);
  const scorers = await getLiveScorers();

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-2xl font-bold text-[var(--pl-purple)]">Regler</h1>
      </header>

      <section className="flex flex-col gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
          Innsats
        </h2>
        <p className="text-sm leading-relaxed text-zinc-700">
          Det koster <span className="font-semibold">kr 500</span> å delta. Vinneren tar hele
          potten — winner takes all.
        </p>
      </section>

      <section className="flex flex-col gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
          Tabellgjetning
        </h2>
        <p className="text-sm leading-relaxed text-zinc-700">
          Alle gjetter sluttplasseringen til alle 20 lagene før sesongen starter.
        </p>
        <ul className="ml-4 list-disc text-sm leading-relaxed text-zinc-700">
          <li>
            Korrekt plassering: <span className="font-semibold text-emerald-600">+1 poeng</span>
          </li>
          <li>
            Hver plassering du bommer med koster ett poeng mindre: å bomme med 1 gir 0 poeng,
            bomme med 2 gir -1, bomme med 3 gir -2, og så videre.
          </li>
        </ul>
        <p className="text-sm leading-relaxed text-zinc-700">
          Kort sagt: <span className="font-mono">poeng = 1 − |gjettet plassering − faktisk plassering|</span>
        </p>
      </section>

      <section className="flex flex-col gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
          Ekstra gjetninger
        </h2>
        <p className="text-sm leading-relaxed text-zinc-700">
          Noen bonusspørsmål satt av administrator. Svarene låses når de er sendt inn, og poeng
          legges til når det faktiske resultatet er kjent.
        </p>
        <ul className="ml-4 list-disc text-sm leading-relaxed text-zinc-700">
          {extraQuestions.map((question) => (
            <li key={question.id}>
              <span className="font-medium">{question.title}</span> — {question.pointsPerCorrect}{" "}
              poeng {question.type === "ranking" ? "per riktig plassering" : "for riktig svar"}
            </li>
          ))}
        </ul>
      </section>

      {liveQuestions.length > 0 && (
        <section className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white px-4 py-4">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
              Live stilling
            </h2>
            {!scorers && (
              <p className="mt-1 text-xs text-zinc-500">
                Live tall utilgjengelig — sett FOOTBALL_DATA_API_KEY for å aktivere.
              </p>
            )}
          </div>
          {liveQuestions.map((question) => {
            const stat = question.liveStat!;
            const rows = question.options
              .map((name) => ({
                name,
                value: scorers ? matchPlayerStat(name, scorers.scorers)?.[stat] ?? 0 : null,
              }))
              .sort((a, b) => (b.value ?? 0) - (a.value ?? 0));

            return (
              <div key={question.id}>
                <p className="text-sm font-medium">{question.title}</p>
                <ul className="mt-1 flex flex-col gap-1">
                  {rows.map((row) => (
                    <li
                      key={row.name}
                      className="flex items-center justify-between text-sm text-zinc-700"
                    >
                      <span>{row.name}</span>
                      <span className="font-semibold">
                        {row.value ?? "–"} {statLabels[stat]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </section>
      )}

      <section className="flex flex-col gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
          Poengberegning
        </h2>
        <p className="text-sm leading-relaxed text-zinc-700">
          Totalpoeng = summen av alle poeng fra tabellgjetningen + summen av alle poeng fra ekstra
          gjetninger. Høyest poengsum ved sesongslutt vinner.
        </p>
      </section>
    </div>
  );
}
