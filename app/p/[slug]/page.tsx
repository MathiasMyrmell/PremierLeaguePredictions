import { notFound } from "next/navigation";
import { participants } from "@/data/participants";
import { extraQuestions } from "@/data/extra-questions";
import { getTeam } from "@/data/teams";
import { getLiveStandings } from "@/lib/standings";
import { scoreParticipant } from "@/lib/scoring";
import BackButton from "@/components/BackButton";

export function generateStaticParams() {
  return participants.map((participant) => ({ slug: participant.slug }));
}

function pointsColor(points: number | null | undefined) {
  if (points === null || points === undefined) return "text-zinc-400";
  if (points > 0) return "text-emerald-600";
  if (points < 0) return "text-red-600";
  return "text-zinc-500";
}

function formatAnswer(value: string): string {
  return getTeam(value)?.name ?? value;
}

export default async function ParticipantPage({ params }: PageProps<"/p/[slug]">) {
  const { slug } = await params;
  const participant = participants.find((candidate) => candidate.slug === slug);
  if (!participant) notFound();

  const standings = await getLiveStandings();
  const positions = standings?.positions ?? {};
  const score = scoreParticipant(participant, positions, extraQuestions);
  const guessesLocked = !standings?.hasSeasonStarted;

  return (
    <div className="flex flex-col gap-6">
      <BackButton />

      <header>
        <h1 className="text-2xl font-bold text-[var(--pl-purple)]">{participant.name}</h1>
        {guessesLocked ? (
          <p className="mt-1 text-sm text-zinc-500">Gjetningene låses opp når sesongen starter.</p>
        ) : (
          <>
            <p className="mt-1 text-3xl font-extrabold">
              {score.totalPoints} <span className="text-base font-medium text-zinc-500">poeng</span>
            </p>
            {score.pending && (
              <p className="mt-1 text-xs text-amber-600">Noen resultater er ikke klare ennå</p>
            )}
          </>
        )}
      </header>

      {guessesLocked ? (
        <div className="rounded-xl border border-dashed border-zinc-300 bg-white px-4 py-6 text-center text-sm text-zinc-500">
          For å hindre at noen kopierer andres gjetninger, holdes alle gjetninger skjult helt til
          sesongen har startet.
        </div>
      ) : (
        <>
          <section>
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-500">
              Tabellplasseringer
            </h2>
            <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50 text-left text-xs uppercase text-zinc-500">
                    <th className="px-3 py-2">#</th>
                    <th className="px-3 py-2">Lag</th>
                    <th className="px-3 py-2 text-center">Faktisk</th>
                    <th className="px-3 py-2 text-right">P</th>
                  </tr>
                </thead>
                <tbody>
                  {score.teamScores.map((row) => {
                    const team = getTeam(row.teamId);
                    return (
                      <tr key={row.teamId} className="border-b border-zinc-100 last:border-0">
                        <td className="px-3 py-2 text-zinc-500">{row.predictedPosition}</td>
                        <td className="px-3 py-2 font-medium">{team?.name ?? row.teamId}</td>
                        <td className="px-3 py-2 text-center text-zinc-500">{row.actualPosition ?? "–"}</td>
                        <td className={`px-3 py-2 text-right font-semibold ${pointsColor(row.points)}`}>
                          {row.points ?? "–"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-500">
              Ekstra gjetninger
            </h2>
            <div className="flex flex-col gap-2">
              {extraQuestions.map((question) => {
                const scoreRow = score.extraScores.find((row) => row.questionId === question.id);
                const answer = participant.extraAnswers[question.id];
                return (
                  <div key={question.id} className="rounded-xl border border-zinc-200 bg-white px-4 py-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-medium">{question.title}</p>
                        <p className="mt-1 text-sm text-zinc-600">
                          {Array.isArray(answer)
                            ? answer.map(formatAnswer).join(" → ")
                            : answer
                              ? formatAnswer(answer)
                              : "Ikke besvart"}
                        </p>
                      </div>
                      <span className={`shrink-0 text-lg font-bold ${pointsColor(scoreRow?.points)}`}>
                        {scoreRow?.points ?? "–"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
