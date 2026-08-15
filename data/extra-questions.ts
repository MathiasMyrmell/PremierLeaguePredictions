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
    title: "Ranger sesongens toppassist",
    description: "Ranger disse tre spillerne fra flest til færrest målgivende pasninger.",
    type: "ranking",
    options: ["Spiller A", "Spiller B", "Spiller C"],
    pointsPerCorrect: 1,
    liveStat: "assists",
    // correctAnswer: ["Spiller B", "Spiller A", "Spiller C"],
  },
  {
    id: "top-scorer",
    title: "Ranger sesongens toppscorer",
    description: "Ranger disse tre spillerne fra flest til færrest mål.",
    type: "ranking",
    options: ["Spiller X", "Spiller Y", "Spiller Z"],
    pointsPerCorrect: 1,
    liveStat: "goals",
    // correctAnswer: ["Spiller Y", "Spiller X", "Spiller Z"],
  },
];
