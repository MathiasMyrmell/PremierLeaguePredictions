import { ExtraQuestion, Participant } from "./types";

/**
 * +1 for an exact position match, otherwise 1 point lost for every position of deviation
 * (e.g. off by 1 = 0 points, off by 3 = -2 points). See README for why this formula was
 * chosen over a literal "-1 x deviation" reading of the original rules.
 */
export function positionScore(predictedPosition: number, actualPosition: number): number {
  return 1 - Math.abs(predictedPosition - actualPosition);
}

export type TeamScoreRow = {
  teamId: string;
  predictedPosition: number;
  actualPosition: number | null;
  points: number | null;
};

export function scorePredictions(
  predictions: string[],
  actualPositions: Record<string, number>
): TeamScoreRow[] {
  return predictions.map((teamId, index) => {
    const predictedPosition = index + 1;
    const actualPosition = actualPositions[teamId] ?? null;
    const points = actualPosition === null ? null : positionScore(predictedPosition, actualPosition);
    return { teamId, predictedPosition, actualPosition, points };
  });
}

export function scoreExtraQuestion(
  question: ExtraQuestion,
  answer: string | string[] | undefined
): number | null {
  if (answer === undefined || question.correctAnswer === undefined) return null;

  if (question.type === "single-pick") {
    return answer === question.correctAnswer ? question.pointsPerCorrect : 0;
  }

  const correctOrder = question.correctAnswer as string[];
  const givenOrder = answer as string[];
  return correctOrder.reduce(
    (points, option, i) => points + (givenOrder[i] === option ? question.pointsPerCorrect : 0),
    0
  );
}

export type ExtraQuestionScoreRow = {
  questionId: string;
  points: number | null;
};

export type ParticipantScore = {
  participantSlug: string;
  participantName: string;
  teamScores: TeamScoreRow[];
  extraScores: ExtraQuestionScoreRow[];
  totalPoints: number;
  /** True while at least one team position or extra question is still unresolved. */
  pending: boolean;
};

export function scoreParticipant(
  participant: Participant,
  actualPositions: Record<string, number>,
  questions: ExtraQuestion[]
): ParticipantScore {
  const teamScores = scorePredictions(participant.predictions, actualPositions);
  const extraScores: ExtraQuestionScoreRow[] = questions.map((question) => ({
    questionId: question.id,
    points: scoreExtraQuestion(question, participant.extraAnswers[question.id]),
  }));

  const totalPoints =
    teamScores.reduce((sum, row) => sum + (row.points ?? 0), 0) +
    extraScores.reduce((sum, row) => sum + (row.points ?? 0), 0);

  const pending =
    teamScores.some((row) => row.points === null) || extraScores.some((row) => row.points === null);

  return {
    participantSlug: participant.slug,
    participantName: participant.name,
    teamScores,
    extraScores,
    totalPoints,
    pending,
  };
}

export function rankParticipants(scores: ParticipantScore[]): ParticipantScore[] {
  return [...scores].sort((a, b) => b.totalPoints - a.totalPoints);
}

export type CategoryScore = {
  id: string;
  label: string;
  points: number | null;
};

/** Breaks a participant's total down into one row for the table prediction and one per extra question. */
export function getCategoryBreakdown(
  score: ParticipantScore,
  questions: ExtraQuestion[],
  tableLabel: string
): CategoryScore[] {
  const tablePending = score.teamScores.some((row) => row.points === null);
  const tablePoints = tablePending
    ? null
    : score.teamScores.reduce((sum, row) => sum + (row.points ?? 0), 0);

  const categories: CategoryScore[] = [{ id: "table", label: tableLabel, points: tablePoints }];

  for (const question of questions) {
    const row = score.extraScores.find((extraScore) => extraScore.questionId === question.id);
    categories.push({ id: question.id, label: question.title, points: row?.points ?? null });
  }

  return categories;
}
