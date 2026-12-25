export type AssetRank = { rank: number; stars: number; level: number }
export type AssetProgress = { version: 1; credits: number; assets: Record<string, AssetRank>; creditedChallengeIds: string[] }
const KEY = 'arabic-survival-asset-progress-v1'
export const emptyAssetProgress = (): AssetProgress => ({ version: 1, credits: 0, assets: {}, creditedChallengeIds: [] })
export function readAssetProgress(): AssetProgress {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return emptyAssetProgress()
    const value = JSON.parse(raw) as Partial<AssetProgress>
    const assets: Record<string, AssetRank> = {}
    Object.entries(value.assets || {}).forEach(([id, rank]) => {
      if (!rank || typeof rank !== 'object') return
      assets[id] = { rank: Math.max(1, Number(rank.rank) || 1), stars: Math.max(0, Math.min(5, Number(rank.stars) || 0)), level: Math.max(0, Math.min(10, Number(rank.level) || 0)) }
    })
    return { version: 1, credits: Math.max(0, Number(value.credits) || 0), assets, creditedChallengeIds: Array.isArray(value.creditedChallengeIds) ? value.creditedChallengeIds.filter((id): id is string => typeof id === 'string') : [] }
  } catch { return emptyAssetProgress() }
}
export function saveAssetProgress(value: AssetProgress): void {
  try { localStorage.setItem(KEY, JSON.stringify(value)) } catch { /* local persistence is optional */ }
}
export function awardAssetCredits(value: AssetProgress, amount: number, challengeId?: string): AssetProgress {
  return { ...value, credits: value.credits + Math.max(0, Math.floor(amount)), creditedChallengeIds: challengeId && !value.creditedChallengeIds.includes(challengeId) ? [...value.creditedChallengeIds, challengeId] : value.creditedChallengeIds }
}
/** Backfill two credits for each previously credited distinct question in older saves. */
export function reconcileAssetCredits(value: AssetProgress, challengeIds: string[]): AssetProgress {
  const missing = [...new Set(challengeIds)].filter(id => !value.creditedChallengeIds.includes(id))
  if (!missing.length) return value
  // Older saves already received live credit awards; only backfill when no credit balance exists.
  const backfill = value.credits === 0 ? missing.length * 2 : 0
  return { ...value, credits: value.credits + backfill, creditedChallengeIds: [...value.creditedChallengeIds, ...missing] }
}
export function assetRank(value: AssetProgress, id: string): AssetRank {
  return value.assets[id] || { rank: 1, stars: 0, level: 0 }
}
export function assetUpgradeCost(rank: AssetRank): number {
  if (rank.stars < 5) return 5 + rank.stars * 2
  if (rank.level < 10) return 8 + rank.level * 2
  return 25 + (rank.rank - 1) * 10
}
export function upgradeAsset(value: AssetProgress, id: string): AssetProgress {
  const current = assetRank(value, id)
  const cost = assetUpgradeCost(current)
  if (value.credits < cost) return value
  const next = current.stars < 5 ? { ...current, stars: current.stars + 1 }
    : current.level < 10 ? { ...current, level: current.level + 1 }
      : { rank: current.rank + 1, stars: 0, level: 0 }
  return { ...value, credits: value.credits - cost, assets: { ...value.assets, [id]: next } }
}
export function assetUpgradeLabel(rank: AssetRank): string {
  if (rank.stars < 5) return `Promote to ${rank.stars + 1}★`
  if (rank.level < 10) return `Upgrade rank level ${rank.level + 1}/10`
  return `Advance to rank ${rank.rank + 1}`
}

/** A small, bounded combat bonus from stars, rank levels and promotions. */
export function assetStrength(rank: AssetRank): number {
  return Math.min(1.5, (rank.rank - 1) * 0.12 + rank.stars * 0.04 + rank.level * 0.015)
}
