export type LegacyChallengeRecord = { correct?: unknown }

/** Recover one-time unlock credits from older saves that tracked per-question correct totals. */
export function recoverUniqueCorrectIds(
  stored: unknown,
  challengeRecords: Record<string, LegacyChallengeRecord>,
  validChallengeIds: string[],
): string[] {
  const valid = new Set(validChallengeIds)
  const savedIds = Array.isArray(stored) ? stored.filter((id): id is string => typeof id === 'string') : []
  const recoveredIds = Object.entries(challengeRecords)
    .filter(([, record]) => typeof record?.correct === 'number' && record.correct > 0)
    .map(([id]) => id)
  return [...new Set([...savedIds, ...recoveredIds])].filter(id => valid.has(id))
}
