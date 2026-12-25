import { survivalChallenges } from './arabic-survival-challenges'
import type { SurvivalProgress, SurvivalSkill } from './arabic-survival-progress'

export type SurvivalRoomId = 'training' | 'armory' | 'ammunition' | 'armor' | 'cloak' | 'heroes' | 'powers'
export type SurvivalHeroId = 'guardian' | 'ranger' | 'medic' | 'scholar' | 'warden'
export type SurvivalItemId = 'rifle' | 'piercing-rounds' | 'burst-rounds' | 'field-armor' | 'shadow-cloak' | 'aegis-pulse'

export type UnlockRule = { skill?: SurvivalSkill; mastered: number; total?: number }

export const survivalRooms: Array<{ id: SurvivalRoomId; name: string; subtitle: string; description: string; rule: UnlockRule }> = [
  { id: 'training', name: 'Training Hall', subtitle: 'Review & mastery', description: 'Study new concepts and revisit questions that are ready for review.', rule: { mastered: 0 } },
  { id: 'armory', name: 'Armory', subtitle: 'Weapons & upgrades', description: 'Unlock weapons that change range, damage and firing patterns.', rule: { skill: 'VOCABULARY', mastered: 1 } },
  { id: 'ammunition', name: 'Ammunition Workshop', subtitle: 'Special rounds', description: 'Choose unlimited special ammunition that increases damage and changes its effect.', rule: { skill: 'SARF', mastered: 1 } },
  { id: 'armor', name: 'Armor Hall', subtitle: 'Protection', description: 'Improve health capacity and reduce incoming damage.', rule: { skill: 'NAHW', mastered: 1 } },
  { id: 'cloak', name: 'Cloak Chamber', subtitle: 'Evasion & concealment', description: 'Unlock temporary evasion and threat-avoidance abilities.', rule: { skill: 'COMMUNICATION', mastered: 1 } },
  { id: 'heroes', name: 'Hero Hall', subtitle: 'Support roster', description: 'Recruit companions and deploy up to five at once.', rule: { mastered: 1 } },
  { id: 'powers', name: 'Powers Sanctum', subtitle: 'Special abilities', description: 'Unlock powerful squad-wide abilities for difficult levels.', rule: { mastered: 3 } },
]

export const survivalItems: Array<{ id: SurvivalItemId; room: SurvivalRoomId; slot: SurvivalEquipmentSlot; name: string; type: string; description: string; effect: string; rule: UnlockRule }> = [
  { id: 'rifle', room: 'armory', slot: 'weapon', name: 'Pathfinder Rifle', type: 'Primary weapon', description: 'A reliable automatic rifle with balanced fire rate and damage.', effect: '+20% projectile damage', rule: { skill: 'VOCABULARY', mastered: 2 } },
  { id: 'piercing-rounds', room: 'ammunition', slot: 'ammo', name: 'Piercing Rounds', type: 'Special ammunition', description: 'Unlimited armor-piercing rounds for sustained damage against armored targets.', effect: 'Ignores part of enemy armor', rule: { skill: 'SARF', mastered: 2 } },
  { id: 'burst-rounds', room: 'ammunition', slot: 'ammo', name: 'Burst Rounds', type: 'Special ammunition', description: 'Unlimited burst rounds that spread damage across nearby enemies.', effect: 'Small area damage', rule: { skill: 'SARF', mastered: 3 } },
  { id: 'field-armor', room: 'armor', slot: 'armor', name: 'Field Armor', type: 'Armor', description: 'Reinforced plates reduce incoming projectile damage.', effect: '−15% projectile damage received', rule: { skill: 'NAHW', mastered: 2 } },
  { id: 'shadow-cloak', room: 'cloak', slot: 'cloak', name: 'Shadow Cloak', type: 'Cloak', description: 'A brief concealment pulse lowers enemy targeting frequency.', effect: 'Ranged enemies fire less often', rule: { skill: 'COMMUNICATION', mastered: 2 } },
  { id: 'aegis-pulse', room: 'powers', slot: 'power', name: 'Aegis Pulse', type: 'Special power', description: 'A defensive pulse protects the squad for a short interval.', effect: 'Temporary damage reduction', rule: { mastered: 4 } },
]

export const survivalHeroes: Array<{ id: SurvivalHeroId; name: string; role: string; ability: string; rule: UnlockRule }> = [
  { id: 'guardian', name: 'Guardian', role: 'Defender', ability: 'Absorbs one enemy projectile at regular intervals.', rule: { skill: 'NAHW', mastered: 1 } },
  { id: 'ranger', name: 'Ranger', role: 'Marksman', ability: 'Adds an accurate automatic support shot.', rule: { skill: 'VOCABULARY', mastered: 1 } },
  { id: 'medic', name: 'Medic', role: 'Recovery', ability: 'Restores a small amount of health between encounters.', rule: { skill: 'COMMUNICATION', mastered: 1 } },
  { id: 'scholar', name: 'Scholar', role: 'Tactician', ability: 'Increases experience earned from every enemy defeated.', rule: { skill: 'NAHW', mastered: 2 } },
  { id: 'warden', name: 'Warden', role: 'Protector', ability: 'Creates a brief protective shield.', rule: { skill: 'SARF', mastered: 1 } },
]

export type SurvivalEquipmentSlot = 'weapon' | 'ammo' | 'armor' | 'cloak' | 'power'
export type SurvivalLoadout = {
  equippedItems: Partial<Record<SurvivalEquipmentSlot, SurvivalItemId>>
  deployedHeroIds: SurvivalHeroId[]
}

const LOADOUT_KEY = 'arabic-survival-loadout-v1'
export const emptySurvivalLoadout = (): SurvivalLoadout => ({ equippedItems: {}, deployedHeroIds: [] })

export function readSurvivalLoadout(): SurvivalLoadout {
  try {
    const raw = localStorage.getItem(LOADOUT_KEY)
    if (!raw) return emptySurvivalLoadout()
    const parsed = JSON.parse(raw) as Partial<SurvivalLoadout>
    return {
      equippedItems: Object.fromEntries(
        Object.entries(parsed.equippedItems || {}).filter(([slot, id]) =>
          ['weapon', 'ammo', 'armor', 'cloak', 'power'].includes(slot) &&
          survivalItems.some(item => item.id === id && item.slot === slot),
        ),
      ) as SurvivalLoadout['equippedItems'],
      deployedHeroIds: Array.isArray(parsed.deployedHeroIds)
        ? parsed.deployedHeroIds.filter((id): id is SurvivalHeroId => survivalHeroes.some(hero => hero.id === id)).slice(0, 5)
        : [],
    }
  } catch {
    return emptySurvivalLoadout()
  }
}

export function saveSurvivalLoadout(loadout: SurvivalLoadout): void {
  try { localStorage.setItem(LOADOUT_KEY, JSON.stringify(loadout)) } catch { /* optional local persistence */ }
}

export function masteredCounts(progress: SurvivalProgress): Record<SurvivalSkill, number> {
  const mastered = new Set(progress.masteredChallengeIds)
  const counts: Record<SurvivalSkill, number> = { VOCABULARY: 0, SARF: 0, NAHW: 0, COMMUNICATION: 0 }
  survivalChallenges.forEach(challenge => {
    if (mastered.has(challenge.id)) counts[challenge.skill] += 1
  })
  return counts
}

export function learnedCounts(progress: SurvivalProgress): Record<SurvivalSkill, number> {
  const credited = new Set(progress.uniqueCorrectChallengeIds)
  const counts: Record<SurvivalSkill, number> = { VOCABULARY: 0, SARF: 0, NAHW: 0, COMMUNICATION: 0 }
  survivalChallenges.forEach(challenge => { if (credited.has(challenge.id)) counts[challenge.skill] += 1 })
  return counts
}
export function unlockProgress(progress: SurvivalProgress, rule: UnlockRule): { current: number; target: number; skill?: SurvivalSkill; complete: boolean } {
  const counts = learnedCounts(progress)
  const current = rule.skill ? counts[rule.skill] : progress.uniqueCorrectChallengeIds.length
  return { current, target: rule.mastered, skill: rule.skill, complete: current >= rule.mastered }
}
export function meetsUnlockRule(progress: SurvivalProgress, rule: UnlockRule): boolean {
  return unlockProgress(progress, rule).complete
}

export function unlockedRoomIds(progress: SurvivalProgress): SurvivalRoomId[] {
  return survivalRooms.filter(room => meetsUnlockRule(progress, room.rule)).map(room => room.id)
}

export function unlockedItemIds(progress: SurvivalProgress): SurvivalItemId[] {
  return survivalItems.filter(item => meetsUnlockRule(progress, item.rule)).map(item => item.id)
}

export function unlockedHeroIds(progress: SurvivalProgress): SurvivalHeroId[] {
  return survivalHeroes.filter(hero => meetsUnlockRule(progress, hero.rule)).map(hero => hero.id)
}
