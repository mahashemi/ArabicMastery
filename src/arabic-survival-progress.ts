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
}

export type SurvivalProgress = {
  version: 1
  totalAttempts: number
  totalCorrect: number
  completedRuns: number
  survivedRuns: number
  bestLevel: number
  skills: Record<SurvivalSkill, SkillProgress>
  challenges: Record<string, ChallengeProgress>
  lastPlayedAt: number | null
}

const STORAGE_KEY = 'arabic-survival-progress-v1'
const EMPTY_SKILL = (): SkillProgress => ({ attempts: 0, correct: 0 })

export function emptySurvivalProgress(): SurvivalProgress {
  return {
    version: 1,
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
    lastPlayedAt: null,
  }
}

export function readSurvivalProgress(): SurvivalProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptySurvivalProgress()
    const parsed = JSON.parse(raw) as Partial<SurvivalProgress>
    if (parsed.version !== 1 || !parsed.skills || !parsed.challenges) return emptySurvivalProgress()
    const empty = emptySurvivalProgress()
    return {
      ...empty,
      ...parsed,
      skills: {
        VOCABULARY: { ...empty.skills.VOCABULARY, ...parsed.skills.VOCABULARY },
        SARF: { ...empty.skills.SARF, ...parsed.skills.SARF },
        NAHW: { ...empty.skills.NAHW, ...parsed.skills.NAHW },
        COMMUNICATION: { ...empty.skills.COMMUNICATION, ...parsed.skills.COMMUNICATION },
      },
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

export function recordSurvivalAnswer(
  current: SurvivalProgress,
  challengeId: number,
  skill: SurvivalSkill,
  correct: boolean,
  now = Date.now(),
): SurvivalProgress {
  const key = String(challengeId)
  const previous = current.challenges[key] || { attempts: 0, correct: 0, streak: 0, nextReviewAt: now }
  const streak = correct ? previous.streak + 1 : 0
  // Correct retrievals return after 1, 3, then 7 days; an incorrect answer is queued sooner.
  const intervalDays = [1, 3, 7][Math.min(2, Math.max(0, streak - 1))]
  const nextReviewAt = correct ? now + intervalDays * 24 * 60 * 60 * 1000 : now + 10 * 60 * 1000
  const skillProgress = current.skills[skill]
  return {
    ...current,
    totalAttempts: current.totalAttempts + 1,
    totalCorrect: current.totalCorrect + (correct ? 1 : 0),
    skills: {
      ...current.skills,
      [skill]: {
        attempts: skillProgress.attempts + 1,
        correct: skillProgress.correct + (correct ? 1 : 0),
      },
    },
    challenges: {
      ...current.challenges,
      [key]: {
        attempts: previous.attempts + 1,
        correct: previous.correct + (correct ? 1 : 0),
        streak,
        nextReviewAt,
      },
    },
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
