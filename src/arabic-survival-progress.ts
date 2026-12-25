export type SurvivalSkill = 'VOCABULARY' | 'SARF' | 'NAHW' | 'COMMUNICATION'

export type SkillProgress = {
  attempts: number
  correct: number
}

export type ChallengeProgress = {
  attempts: number
  correct: number
  streak: number
  nextReviewAt: number
  lastAnsweredAt?: number
  lastCorrectAt?: number
}

export type SurvivalProgress = {
  version: 2
  totalAttempts: number
  totalCorrect: number
  completedRuns: number
  survivedRuns: number
  bestLevel: number
  skills: Record<SurvivalSkill, SkillProgress>
  challenges: Record<string, ChallengeProgress>
  seenChallengeIds: string[]
  masteredChallengeIds: string[]
  uniqueCorrectChallengeIds: string[]
  learningPoints: number
  lastPlayedAt: number | null
}

const STORAGE_KEY = 'arabic-survival-progress-v1'
const EMPTY_SKILL = (): SkillProgress => ({ attempts: 0, correct: 0 })

export function emptySurvivalProgress(): SurvivalProgress {
  return {
    version: 2,
    totalAttempts: 0,
    totalCorrect: 0,
    completedRuns: 0,
    survivedRuns: 0,
    bestLevel: 0,
    skills: {
      VOCABULARY: EMPTY_SKILL(),
      SARF: EMPTY_SKILL(),
      NAHW: EMPTY_SKILL(),
      COMMUNICATION: EMPTY_SKILL(),
    },
    challenges: {},
    seenChallengeIds: [],
    masteredChallengeIds: [],
    uniqueCorrectChallengeIds: [],
    learningPoints: 0,
    lastPlayedAt: null,
  }
}

export function readSurvivalProgress(): SurvivalProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptySurvivalProgress()
    const parsed = JSON.parse(raw) as Partial<SurvivalProgress> & { version?: number }
    if ((parsed.version !== 1 && parsed.version !== 2) || !parsed.skills || !parsed.challenges) return emptySurvivalProgress()
    const empty = emptySurvivalProgress()
    return {
      ...empty,
      ...parsed,
      version: 2,
      skills: {
        VOCABULARY: { ...empty.skills.VOCABULARY, ...parsed.skills.VOCABULARY },
        SARF: { ...empty.skills.SARF, ...parsed.skills.SARF },
        NAHW: { ...empty.skills.NAHW, ...parsed.skills.NAHW },
        COMMUNICATION: { ...empty.skills.COMMUNICATION, ...parsed.skills.COMMUNICATION },
      },
      challenges: parsed.challenges,
      seenChallengeIds: Array.isArray(parsed.seenChallengeIds) ? parsed.seenChallengeIds : Object.keys(parsed.challenges),
      masteredChallengeIds: Array.isArray(parsed.masteredChallengeIds) ? parsed.masteredChallengeIds : [],
      uniqueCorrectChallengeIds: Array.isArray(parsed.uniqueCorrectChallengeIds) ? parsed.uniqueCorrectChallengeIds : [],
      learningPoints: typeof parsed.learningPoints === 'number' ? parsed.learningPoints : 0,
    }
  } catch {
    return emptySurvivalProgress()
  }
}

export function saveSurvivalProgress(progress: SurvivalProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // Storage may be disabled or full; gameplay should continue without persistence.
  }
}

export function recordSurvivalChallengeSeen(
  current: SurvivalProgress,
  challengeId: string,
  now = Date.now(),
): SurvivalProgress {
  const previous = current.challenges[challengeId]
  return {
    ...current,
    seenChallengeIds: current.seenChallengeIds.includes(challengeId)
      ? current.seenChallengeIds
      : [...current.seenChallengeIds, challengeId],
    challenges: previous ? current.challenges : {
      ...current.challenges,
      [challengeId]: { attempts: 0, correct: 0, streak: 0, nextReviewAt: now + 10 * 60 * 1000 },
    },
  }
}

export function recordSurvivalAnswer(
  current: SurvivalProgress,
  challengeId: string,
  skill: SurvivalSkill,
  correct: boolean,
  now = Date.now(),
): SurvivalProgress {
  const seen = recordSurvivalChallengeSeen(current, challengeId, now)
  const previous = seen.challenges[challengeId] || { attempts: 0, correct: 0, streak: 0, nextReviewAt: now }
  const streak = correct ? previous.streak + 1 : 0
  const intervalDays = [1, 3, 7][Math.min(2, Math.max(0, streak - 1))]
  const nextReviewAt = correct ? now + intervalDays * 24 * 60 * 60 * 1000 : now + 10 * 60 * 1000
  const skillProgress = seen.skills[skill]
  const firstCorrect = correct && !seen.uniqueCorrectChallengeIds.includes(challengeId)
  const spacedCorrect = correct && previous.lastCorrectAt !== undefined && now - previous.lastCorrectAt >= 12 * 60 * 60 * 1000
  const newlyMastered = spacedCorrect && !seen.masteredChallengeIds.includes(challengeId)
  return {
    ...seen,
    totalAttempts: seen.totalAttempts + 1,
    totalCorrect: seen.totalCorrect + (correct ? 1 : 0),
    skills: {
      ...seen.skills,
      [skill]: {
        attempts: skillProgress.attempts + 1,
        correct: skillProgress.correct + (correct ? 1 : 0),
      },
    },
    challenges: {
      ...seen.challenges,
      [challengeId]: {
        attempts: previous.attempts + 1,
        correct: previous.correct + (correct ? 1 : 0),
        streak,
        nextReviewAt,
        lastAnsweredAt: now,
        lastCorrectAt: correct ? now : previous.lastCorrectAt,
      },
    },
    uniqueCorrectChallengeIds: firstCorrect
      ? [...seen.uniqueCorrectChallengeIds, challengeId]
      : seen.uniqueCorrectChallengeIds,
    masteredChallengeIds: newlyMastered
      ? [...seen.masteredChallengeIds, challengeId]
      : seen.masteredChallengeIds,
    learningPoints: seen.learningPoints + (newlyMastered ? 2 : firstCorrect ? 1 : 0),
    lastPlayedAt: now,
  }
}

export function recordSurvivalRun(
  current: SurvivalProgress,
  survived: boolean,
  level: number,
  now = Date.now(),
): SurvivalProgress {
  return {
    ...current,
    completedRuns: current.completedRuns + 1,
    survivedRuns: current.survivedRuns + (survived ? 1 : 0),
    bestLevel: Math.max(current.bestLevel, level),
    lastPlayedAt: now,
  }
}

export function countDueReviews(progress: SurvivalProgress, now = Date.now()): number {
  return Object.values(progress.challenges).filter(item => item.nextReviewAt <= now).length
}
