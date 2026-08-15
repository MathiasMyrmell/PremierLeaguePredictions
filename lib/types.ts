export type Team = {
  id: string
  name: string
  /** Alternate names/abbreviations to help match this team against live API data (e.g. "Man City", "Spurs"). */
  aliases?: string[]
}

export type ExtraQuestionType = "single-pick" | "ranking"

export type ExtraQuestion = {
  id: string
  title: string
  description?: string
  type: ExtraQuestionType
  options: string[]
  /** Points awarded per correct pick (single-pick) or per correctly placed option (ranking). */
  pointsPerCorrect: number
  /** Filled in once the real-world answer is known. Single string for single-pick, ordered array for ranking. */
  correctAnswer?: string | string[]
  /** When set, options are player names and the rules page shows their current live goals/assists count. */
  liveStat?: "goals" | "assists"
}

export type Participant = {
  slug: string
  name: string
  /** Team ids ordered by predicted final position, index 0 = predicted 1st place. */
  predictions: string[]
  /** questionId -> answer (string for single-pick, ordered string[] for ranking) */
  extraAnswers: Record<string, string | string[]>
  /** Set once the admin has entered this participant's guesses; purely informational. */
  locked?: boolean
}

export type LiveStanding = {
  apiName: string
  position: number
  points: number
  playedGames: number
}

export type PlayerStat = {
  name: string
  goals: number
  assists: number
}
