export type PlayerUpgrade = 'power' | 'vitality' | 'command'
export type SurvivalProfile = {
  version: 1
  playerLevel: number
  playerXp: number
  soldierLevel: number
  soldierXp: number
  totalKills: number
  upgradePoints: number
  upgrades: Record<PlayerUpgrade, number>
}
const PROFILE_KEY = 'arabic-survival-profile-v1'
export function emptySurvivalProfile(): SurvivalProfile {
  return { version: 1, playerLevel: 1, playerXp: 0, soldierLevel: 1, soldierXp: 0, totalKills: 0, upgradePoints: 0, upgrades: { power: 0, vitality: 0, command: 0 } }
}
export function readSurvivalProfile(): SurvivalProfile {
  try {
    const raw = localStorage.getItem(PROFILE_KEY)
    if (!raw) return emptySurvivalProfile()
    const value = JSON.parse(raw) as Partial<SurvivalProfile>
    const base = emptySurvivalProfile()
    return {
      ...base, ...value,
      playerLevel: Math.max(1, Number(value.playerLevel) || 1),
      playerXp: Math.max(0, Number(value.playerXp) || 0),
      soldierLevel: Math.max(1, Number(value.soldierLevel) || 1),
      soldierXp: Math.max(0, Number(value.soldierXp) || 0),
      totalKills: Math.max(0, Number(value.totalKills) || 0),
      upgradePoints: Math.max(0, Number(value.upgradePoints) || 0),
      upgrades: { ...base.upgrades, ...(value.upgrades || {}) },
    }
  } catch { return emptySurvivalProfile() }
}
export function saveSurvivalProfile(profile: SurvivalProfile): void {
  try { localStorage.setItem(PROFILE_KEY, JSON.stringify(profile)) } catch { /* local save is optional */ }
}
/** XP is stored within the current level; each level threshold increases with rank. */
export function awardSurvivalXp(current: SurvivalProfile, playerGain: number, soldierGain: number, kills = 0): SurvivalProfile {
  let playerLevel = current.playerLevel
  let playerXp = current.playerXp + Math.max(0, playerGain)
  let upgradePoints = current.upgradePoints
  while (playerXp >= playerLevel * 100) {
    playerXp -= playerLevel * 100
    playerLevel += 1
    upgradePoints += 1
  }
  let soldierLevel = current.soldierLevel
  let soldierXp = current.soldierXp + Math.max(0, soldierGain)
  while (soldierXp >= soldierLevel * 80) {
    soldierXp -= soldierLevel * 80
    soldierLevel += 1
  }
  return { ...current, playerLevel, playerXp, soldierLevel, soldierXp, upgradePoints, totalKills: current.totalKills + Math.max(0, kills) }
}
