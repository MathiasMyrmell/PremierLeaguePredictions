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
      "top-assister": ["Jeremy Doku", "Dominik Szoboszlai", "Morgan Rogers", "Martin Ødegaard"],
      "top-scorer": ["Benjamin Šeško", "Alexander Isak", "João Pedro", "Viktor Gyökeres"],
      "manager-sacked-first": "everton",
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
      "top-assister": ["Dominik Szoboszlai", "Morgan Rogers", "Martin Ødegaard", "Jeremy Doku"],
      "top-scorer": ["Alexander Isak", "Viktor Gyökeres", "Benjamin Šeško", "João Pedro"],
      "manager-sacked-first": "hull",
    },
  },
];
