import { participants } from "@/data/participants";
import { extraQuestions } from "@/data/extra-questions";
import { getLiveStandings } from "@/lib/standings";
import { scoreParticipant, rankParticipants, getCategoryBreakdown } from "@/lib/scoring";
import LeaderboardRow from "@/components/LeaderboardRow";

export default async function LeaderboardPage() {
  const standings = await getLiveStandings();
  const positions = standings?.positions ?? {};

  const scores = participants.map((participant) =>
    scoreParticipant(participant, positions, extraQuestions)
  );
  const ranked = rankParticipants(scores);

  return (
    <div className="flex flex-col gap-4">
      <header>
        <h1 className="text-2xl font-bold text-[var(--pl-purple)]">Ledertavle</h1>
        <p className="mt-1 text-sm text-zinc-500">
          {standings
            ? `Tabellen oppdatert ${new Date(standings.fetchedAt).toLocaleString("nb-NO")}`
            : "Livetabell utilgjengelig — sett FOOTBALL_DATA_API_KEY for å aktivere poengberegning."}
        </p>
      </header>

      {ranked.length === 0 ? (
        <p className="text-sm text-zinc-500">Ingen deltakere ennå. Legg dem til i data/participants.ts.</p>
      ) : (
        <ol className="flex flex-col gap-2">
          {ranked.map((score, index) => (
            <LeaderboardRow
              key={score.participantSlug}
              rank={index + 1}
              slug={score.participantSlug}
              name={score.participantName}
              totalPoints={score.totalPoints}
              pending={score.pending}
              categories={getCategoryBreakdown(score, extraQuestions, "Tabellplassering")}
            />
          ))}
        </ol>
      )}
    </div>
  );
}
