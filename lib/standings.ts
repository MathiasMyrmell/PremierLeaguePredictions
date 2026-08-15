import { teams } from "@/data/teams";
import { LiveStanding } from "./types";

const API_URL = "https://api.football-data.org/v4/competitions/PL/standings";

type ApiStandingRow = {
  position: number;
  points: number;
  playedGames: number;
  team: {
    name: string;
    shortName?: string;
    tla?: string;
  };
};

type ApiStandingsResponse = {
  standings: {
    type: string;
    table: ApiStandingRow[];
  }[];
};

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

/** Matches a live API team name against our internal team ids via fuzzy normalized-name comparison. */
export function matchTeamId(apiTeamName: string, apiShortName?: string, apiTla?: string): string | undefined {
  const candidates = [apiTeamName, apiShortName, apiTla]
    .filter((value): value is string => Boolean(value))
    .map(normalize);

  const team = teams.find((candidateTeam) => {
    const names = [candidateTeam.name, ...(candidateTeam.aliases ?? [])].map(normalize);
    return names.some((name) =>
      candidates.some((candidate) => candidate === name || candidate.includes(name) || name.includes(candidate))
    );
  });

  return team?.id;
}

export type StandingsResult = {
  /** teamId -> current league position */
  positions: Record<string, number>;
  raw: LiveStanding[];
  fetchedAt: string;
  /** False before the first matches of the season have been played. */
  hasSeasonStarted: boolean;
};

/**
 * Fetches the live Premier League table from football-data.org (free tier).
 * Returns null if no API key is configured or the request fails, so pages can
 * degrade gracefully instead of crashing.
 */
export async function getLiveStandings(): Promise<StandingsResult | null> {
  const apiKey = process.env.FOOTBALL_DATA_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch(API_URL, {
      headers: { "X-Auth-Token": apiKey },
      next: { revalidate: 3600 },
    });

    // football-data.org throttles per-minute; the response reports remaining
    // quota so we can warn before we ever actually hit the limit (requests are
    // already cached for an hour above, so this should stay near the ceiling).
    const remaining = res.headers.get("X-Requests-Available-Minute");
    if (remaining !== null && Number(remaining) <= 1) {
      console.warn(`football-data.org rate limit nearly reached: ${remaining} requests left this minute`);
    }

    if (res.status === 429) {
      console.warn("football-data.org rate limit exceeded, skipping this fetch");
      return null;
    }

    if (!res.ok) return null;

    const data: ApiStandingsResponse = await res.json();
    const table = data.standings.find((standing) => standing.type === "TOTAL")?.table ?? [];

    const raw: LiveStanding[] = table.map((row) => ({
      apiName: row.team.name,
      position: row.position,
      points: row.points,
      playedGames: row.playedGames,
    }));

    // Before a ball is kicked, football-data.org reports every team at position 1
    // with 0 games played - that's not a real ranking, so don't score against it.
    const hasSeasonStarted = raw.some((row) => row.playedGames > 0);

    const positions: Record<string, number> = {};
    if (hasSeasonStarted) {
      for (const row of table) {
        const teamId = matchTeamId(row.team.name, row.team.shortName, row.team.tla);
        if (teamId) positions[teamId] = row.position;
      }
    }

    return { positions, raw, fetchedAt: new Date().toISOString(), hasSeasonStarted };
  } catch {
    return null;
  }
}

/**
 * Fetches the league table as it stood right after a specific past matchday, for
 * reconstructing season-progress history. Only call this for matchdays that have
 * actually finished - the API's behavior for in-progress/future matchdays is undefined,
 * so callers should derive `matchday` from completed games rather than guessing ahead.
 * Cached indefinitely since a finished matchday's table never changes.
 */
export async function getStandingsAtMatchday(matchday: number): Promise<Record<string, number> | null> {
  const apiKey = process.env.FOOTBALL_DATA_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch(`${API_URL}?matchday=${matchday}`, {
      headers: { "X-Auth-Token": apiKey },
      next: { revalidate: false },
    });

    const remaining = res.headers.get("X-Requests-Available-Minute");
    if (remaining !== null && Number(remaining) <= 1) {
      console.warn(`football-data.org rate limit nearly reached: ${remaining} requests left this minute`);
    }

    if (res.status === 429) {
      console.warn("football-data.org rate limit exceeded, skipping this fetch");
      return null;
    }

    if (!res.ok) return null;

    const data: ApiStandingsResponse = await res.json();
    const table = data.standings.find((standing) => standing.type === "TOTAL")?.table ?? [];
    if (table.length === 0) return null;

    const positions: Record<string, number> = {};
    for (const row of table) {
      const teamId = matchTeamId(row.team.name, row.team.shortName, row.team.tla);
      if (teamId) positions[teamId] = row.position;
    }

    return positions;
  } catch {
    return null;
  }
}
