export type PhysicsEnemy = {
  id: number
  lane: number
  y: number
  previousY?: number
  hp: number
  maxHp: number
  kind?: 'walker' | 'runner' | 'armored' | 'ranger' | 'boss'
  dying?: number
}

export type PhysicsProjectile = {
  id: number
  lane: number
  y: number
  previousY?: number
  damage: number
  owner: 'player' | 'enemy'
}

export const PHYSICS_STEP_SECONDS = 0.05
export const PLAYER_Y = 77
export const SHELL_Y = 53
export const ENEMY_BREACH_Y = 78

/** Continuous collision check along a frame's movement, avoiding fast-projectile tunnelling. */
export function sweptVerticalCollision(
  projectilePreviousY: number,
  projectileY: number,
  targetPreviousY: number,
  targetY: number,
  combinedRadius: number,
): boolean {
  const start = projectilePreviousY - targetPreviousY
  const end = projectileY - targetY
  if (start === 0 || end === 0 || start * end < 0) return true
  return Math.min(Math.abs(start), Math.abs(end)) <= combinedRadius
}

/** A spaced answer is mastery only after the scheduled review becomes due. */
export function isSpacedReviewMastered(previous: { lastCorrectAt?: number; nextReviewAt: number }, now: number): boolean {
  return previous.lastCorrectAt !== undefined && now >= previous.nextReviewAt && now - previous.lastCorrectAt >= 12 * 60 * 60 * 1000
}

/** A defeated enemy remains only while its death animation has time left. */
export function shouldRenderEnemy(enemy: { hp: number; dying?: number }): boolean {
  return enemy.hp > 0 || (enemy.dying !== undefined && enemy.dying > 0)
}

/** True only when an actor crosses a line during this step, not on every later frame. */
export function crossedLine(previousY: number, currentY: number, lineY: number): boolean {
  return previousY < lineY && currentY >= lineY
}

export function segmentCrossesBand(previousY: number, currentY: number, minY: number, maxY: number): boolean {
  const low = Math.min(previousY, currentY)
  const high = Math.max(previousY, currentY)
  return high >= minY && low <= maxY
}

export function enemySpeedPercentPerSecond(kind: PhysicsEnemy['kind'], level: number): number {
  const base = 4.1 + Math.min(2.4, Math.max(0, level - 1) * 0.12)
  const multiplier = kind === 'runner' ? 1.65 : kind === 'armored' ? 0.72 : kind === 'boss' ? 0.58 : 1
  return base * multiplier
}

/** Each recruit contributes two base damage; every two recruits add another simultaneous shot. */
export function squadVolleySize(soldiers: number, weaponLevel: number): number {
  return Math.min(6, Math.max(1, Math.ceil(Math.max(1, soldiers) / 2)) + Math.floor(Math.max(0, weaponLevel - 1) / 2))
}
export function squadBaseDamage(weaponLevel: number, soldiers: number, powerUpgrade: number, playerLevel: number, squadLevel: number): number {
  return Math.max(1, weaponLevel + Math.max(0, soldiers) * 2 + powerUpgrade * 2 + Math.floor(Math.max(0, playerLevel - 1) / 3) + Math.floor(Math.max(0, squadLevel - 1) / 2))
}
