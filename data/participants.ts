import { Participant } from "@/lib/types";

// One entry per participant. `predictions` must contain every team id from data/teams.ts
// exactly once, ordered from predicted 1st place to predicted 20th place.
//
// Workflow: when someone sends you their guesses, add (or edit) their entry here, commit,
// and push - the site redeploys automatically and their prediction is locked in.
export const participants: Participant[] = [
  {
    slug: "example-alice",
    name: "Alice (eksempel – erstatt meg)",
    predictions: [
      "liverpool",
      "arsenal",
      "man-city",
      "chelsea",
      "newcastle",
      "man-utd",
      "aston-villa",
      "spurs",
      "brighton",
      "nottm-forest",
      "crystal-palace",
      "bournemouth",
      "fulham",
      "brentford",
      "everton",
      "leeds",
      "coventry",
      "ipswich",
      "hull",
      "sunderland",
    ],
    extraAnswers: {
      "tenth-place": "brighton",
      "top-assister": ["Spiller A", "Spiller B", "Spiller C"],
      "top-scorer": ["Spiller X", "Spiller Y", "Spiller Z"],
    },
  },
  {
    slug: "example-bob",
    name: "Bob (eksempel – erstatt meg)",
    predictions: [
      "arsenal",
      "man-city",
      "liverpool",
      "newcastle",
      "chelsea",
      "aston-villa",
      "man-utd",
      "brighton",
      "spurs",
      "bournemouth",
      "fulham",
      "crystal-palace",
      "brentford",
      "nottm-forest",
      "leeds",
      "everton",
      "ipswich",
      "coventry",
      "sunderland",
      "hull",
    ],
    extraAnswers: {
      "tenth-place": "bournemouth",
      "top-assister": ["Spiller B", "Spiller C", "Spiller A"],
      "top-scorer": ["Spiller Y", "Spiller Z", "Spiller X"],
    },
  },
];
