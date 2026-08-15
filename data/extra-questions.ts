import { ExtraQuestion } from "@/lib/types";
import { teams } from "./teams";

// Admin-defined bonus questions. Add/remove/edit questions here as you like.
//
// - "single-pick": participant picks one option from `options`. Worth `pointsPerCorrect`
//   if it matches `correctAnswer` (a single string), 0 otherwise.
// - "ranking": participant orders all of `options`. Worth `pointsPerCorrect` for every
//   slot that matches `correctAnswer` (an array in the same order as options).
//
// Leave `correctAnswer` unset until the real-world result is known - the site will show
// those questions as "pending" and exclude them from totals until you fill it in.
//
// Set `liveStat: "goals" | "assists"` on a question to show each option's current live
// count on the rules page (handy for tracking progress toward a top-scorer/top-assister
// bet). When set, `options` must be the players' real, full names exactly as they appear
// on football-data.org, so the live lookup can match them.
export const extraQuestions: ExtraQuestion[] = [
  {
    id: "tenth-place",
    title: "Hvilket lag blir nummer 10?",
    type: "single-pick",
    options: teams.map((team) => team.id),
    pointsPerCorrect: 2,
    // correctAnswer: "brentford",
  },
  {
    id: "top-assister",
    title: "Ranger de fire spillerne på assists",
    description:
      "Ranger disse fire spillerne innbyrdes fra flest til færrest målgivende pasninger denne sesongen. Det er rekkefølgen mellom de fire som gir poeng - ikke om noen av dem faktisk blir sesongens toppassist.",
    type: "ranking",
    options: ["Jeremy Doku", "Dominik Szoboszlai", "Morgan Rogers", "Martin Ødegaard"],
    pointsPerCorrect: 1,
    liveStat: "assists",
    // correctAnswer: ["Jeremy Doku", "Dominik Szoboszlai", "Morgan Rogers", "Martin Ødegaard"],
  },
  {
    id: "top-scorer",
    title: "Ranger de fire spillerne på mål",
    description:
      "Ranger disse fire spillerne innbyrdes fra flest til færrest mål denne sesongen. Det er rekkefølgen mellom de fire som gir poeng - ikke om noen av dem faktisk blir sesongens toppscorer.",
    type: "ranking",
    options: ["Benjamin Šeško", "Alexander Isak", "João Pedro", "Viktor Gyökeres"],
    pointsPerCorrect: 1,
    liveStat: "goals",
    // correctAnswer: ["Benjamin Šeško", "Alexander Isak", "João Pedro", "Viktor Gyökeres"],
  },
  {
    id: "manager-sacked-first",
    title: "Hvilken klubb sparker sin manager først?",
    description:
      "Velg klubben du tror gir sin manager sparken først denne sesongen. Vi bruker klubbnavnet i stedet for managernavnet, siden det er mer robust for endringer underveis.",
    type: "single-pick",
    options: teams.map((team) => team.id),
    pointsPerCorrect: 3,
    // correctAnswer: "everton",
  },
];
