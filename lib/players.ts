import { PlayerStat } from "./types";

const API_URL = "https://api.football-data.org/v4/competitions/PL/scorers?limit=100";

type ApiScorer = {
  player: { name: string };
  goals: number;
  assists: number | null;
};

type ApiScorersResponse = {
  scorers: ApiScorer[];
};

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

/** Finds a named player's live stats via fuzzy normalized-name comparison. */
export function matchPlayerStat(name: string, scorers: PlayerStat[]): PlayerStat | undefined {
  const target = normalize(name);
  return scorers.find((scorer) => {
    const candidate = normalize(scorer.name);
    return candidate === target || candidate.includes(target) || target.includes(candidate);
  });
}

export type ScorersResult = {
  scorers: PlayerStat[];
  fetchedAt: string;
};

/**
 * Fetches live Premier League goal/assist stats from football-data.org (free tier).
 * Only covers players who have registered at least one goal, so an option with zero
 * goals and zero assists simply won't be matched yet - callers should treat that as 0.
 * Returns null if no API key is configured or the request fails.
 */
export async function getLiveScorers(): Promise<ScorersResult | null> {
  const apiKey = process.env.FOOTBALL_DATA_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch(API_URL, {
      headers: { "X-Auth-Token": apiKey },
      next: { revalidate: 3600 },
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

    const data: ApiScorersResponse = await res.json();
    const scorers: PlayerStat[] = data.scorers.map((row) => ({
      name: row.player.name,
      goals: row.goals,
      assists: row.assists ?? 0,
    }));

    return { scorers, fetchedAt: new Date().toISOString() };
  } catch {
    return null;
  }
}
