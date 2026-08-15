import { Participant } from "./types";
import { scorePredictions } from "./scoring";
import { getLiveStandings, getStandingsAtMatchday } from "./standings";

export type SeasonProgressSeries = {
  slug: string;
  name: string;
  /** Cumulative table-prediction points after each round in `rounds`, same order/length. */
  points: number[];
};

export type SeasonProgress = {
  rounds: number[];
  series: SeasonProgressSeries[];
};

/**
 * Reconstructs each participant's table-prediction score after every completed round, by
 * re-scoring their predictions against the league table as it stood at that matchday. The
 * number of completed rounds is derived from the minimum "played games" count across teams
 * in the live table (rather than the API's own "current matchday" field, whose semantics -
 * next round vs. in-progress round - aren't reliably documented), so we never request a
 * matchday snapshot for a round that hasn't actually finished.
 */
export async function getSeasonProgress(participants: Participant[]): Promise<SeasonProgress | null> {
  const current = await getLiveStandings();
  if (!current || !current.hasSeasonStarted) return null;

  const lastCompletedMatchday = Math.min(...current.raw.map((row) => row.playedGames));
  if (lastCompletedMatchday < 1) return null;

  const rounds: number[] = [];
  const pointsByParticipant = new Map<string, number[]>(participants.map((p) => [p.slug, []]));

  for (let matchday = 1; matchday <= lastCompletedMatchday; matchday++) {
    const positions = await getStandingsAtMatchday(matchday);
    if (!positions) break;

    rounds.push(matchday);
    for (const participant of participants) {
      const rows = scorePredictions(participant.predictions, positions);
      const total = rows.reduce((sum, row) => sum + (row.points ?? 0), 0);
      pointsByParticipant.get(participant.slug)!.push(total);
    }
  }

  if (rounds.length === 0) return null;

  const series: SeasonProgressSeries[] = participants.map((participant) => ({
    slug: participant.slug,
    name: participant.name,
    points: pointsByParticipant.get(participant.slug)!,
  }));

  return { rounds, series };
}
