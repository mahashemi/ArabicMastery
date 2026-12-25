import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, Heart, Users, Crosshair, Volume2, RotateCcw, Zap, Pause, Info, Package, X, Play, LogOut, ChevronLeft, Sparkles, Coins, Maximize2, Minimize2, Shield } from 'lucide-react'
import './arabic-survival.css'
import { AllySprite, EnemySprite, GuardianSprite, HeroSprite, PickupSprite, ShellSprite, SupportHeroSprite } from './arabic-survival-art'
import { countDueReviews, readSurvivalProgress, recordSurvivalAnswer, recordSurvivalChallengeSeen, recordSurvivalRun, saveSurvivalProgress, type SurvivalProgress } from './arabic-survival-progress'
import { nextSurvivalChallengeIndex, survivalChallenges } from './arabic-survival-challenges'
import { crossedLine, enemySpeedPercentPerSecond, PHYSICS_STEP_SECONDS, PLAYER_Y, SHELL_Y, segmentCrossesBand, shouldRenderEnemy, squadBaseDamage, squadVolleySize, sweptVerticalCollision } from './arabic-survival-engine'
import { readSurvivalLoadout, saveSurvivalLoadout, survivalHeroes, survivalItems, survivalRooms, unlockedHeroIds, unlockedItemIds, unlockedRoomIds, masteredCounts, learnedCounts, unlockProgress, type SurvivalLoadout, type SurvivalRoomId } from './arabic-survival-loadout'
import { awardSurvivalXp, readSurvivalProfile, saveSurvivalProfile, type SurvivalProfile } from './arabic-survival-profile'
import { assetRank, assetStrength, assetUpgradeCost, assetUpgradeLabel, awardAssetCredits, readAssetProgress, reconcileAssetCredits, saveAssetProgress, upgradeAsset, type AssetProgress } from './arabic-survival-asset-progression'

type PickupKind = 'soldiers' | 'ammo' | 'weapon' | 'health'
type Pickup = { id: number; lane: number; y: number; kind: PickupKind }
type Enemy = { id: number; lane: number; laneSpan?: number; y: number; previousY?: number; hp: number; maxHp: number; kind: 'walker' | 'runner' | 'armored' | 'ranger' | 'boss'; nextShotTick: number; hitFlash?: number; dying?: number }
type Projectile = { id: number; lane: number; y: number; previousY?: number; offsetX?: number; damage: number; owner: 'player' | 'enemy'; special?: 'piercing' | 'burst' }

const arabicFont = '"UthmanicHafs","KFGQPC Uthman Taha Naskh","Amiri Quran","Scheherazade New","Traditional Arabic",serif'
const formatTime = (seconds: number) => `${Math.floor(seconds / 60).toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`
const pickupInfo: Record<PickupKind, { icon: string; label: string }> = {
  soldiers: { icon: '✚', label: '+2 SOLDIERS' },
  ammo: { icon: '▰', label: 'AMMO POWER' },
  weapon: { icon: '⚡', label: 'FIREPOWER' },
  health: { icon: '♥', label: '+15 HEALTH' },
}
const roomExamples: Record<SurvivalRoomId, string> = {
  training: 'Review a new word, then retrieve it again after its review interval.',
  armory: 'The Pathfinder Rifle adds projectile damage to your automatic volleys.',
  ammunition: 'Piercing rounds counter armored enemies; burst rounds damage nearby enemies.',
  armor: 'Field Armor reduces incoming projectile damage.',
  cloak: 'Shadow Cloak slows ranged enemy firing frequency.',
  heroes: 'The Ranger adds automatic support fire beside your own squad.',
  powers: 'Aegis Pulse creates a temporary damage-reduction window.',
}

function speakArabic(text: string) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  const voice = window.speechSynthesis.getVoices().find(item => item.lang.toLowerCase().startsWith('ar'))
  if (voice) utterance.voice = voice
  utterance.lang = voice?.lang || 'ar'
  utterance.rate = 0.78
  window.speechSynthesis.speak(utterance)
}

export default function ArabicSurvival() {
  const [running, setRunning] = useState(false)
  const [paused, setPaused] = useState(false)
  const [level, setLevel] = useState(1)
  const [profile, setProfile] = useState<SurvivalProfile>(readSurvivalProfile)
  const [assetProgress, setAssetProgress] = useState<AssetProgress>(readAssetProgress)
  const [trainingFocus, setTrainingFocus] = useState<typeof survivalChallenges[number]['skill'] | null>(null)
  const [consoleTab, setConsoleTab] = useState<'command' | 'inventory' | 'rooms'>('command')
  const [inventoryDetailId, setInventoryDetailId] = useState<typeof survivalItems[number]['id'] | null>(null)
  const [unlockInfo, setUnlockInfo] = useState<{ title: string; requirement: string; example: string; where: string } | null>(null)
  const [supportInfoOpen, setSupportInfoOpen] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [timeLeft, setTimeLeft] = useState(75)
  const [health, setHealth] = useState(100)
  const [ammoPower, setAmmoPower] = useState(1)
  const [soldiers, setSoldiers] = useState(1)
  const [weaponLevel, setWeaponLevel] = useState(1)
  const [shellHp, setShellHp] = useState(8)
  const [monsterReleased, setMonsterReleased] = useState(false)
  const [score, setScore] = useState(0)
  const [lane, setLane] = useState(2)
  const [pickups, setPickups] = useState<Pickup[]>([])
  const [enemies, setEnemies] = useState<Enemy[]>([])
  const [projectiles, setProjectiles] = useState<Projectile[]>([])
  const [pickupNotice, setPickupNotice] = useState('')
  const [quizOpen, setQuizOpen] = useState(false)
  const [hubOpen, setHubOpen] = useState(false)
  const [selectedRoom, setSelectedRoom] = useState<SurvivalRoomId>('training')
  const [loadout, setLoadout] = useState<SurvivalLoadout>(readSurvivalLoadout)
  const [playerDamaged, setPlayerDamaged] = useState(false)
  const [challengeIndex, setChallengeIndex] = useState(() => { const progress = readSurvivalProgress(); return nextSurvivalChallengeIndex(progress.seenChallengeIds, progress.challenges) })
  const [answeredChallenges, setAnsweredChallenges] = useState<string[]>([])
  const [feedback, setFeedback] = useState('')
  const [hintVisible, setHintVisible] = useState(false)
  const [ended, setEnded] = useState<'survived' | 'defeated' | null>(null)
  const [learningProgress, setLearningProgress] = useState<SurvivalProgress>(readSurvivalProgress)
  const battlefieldRef = useRef<HTMLElement | null>(null)
  const runRecordedRef = useRef(false)
  const tickRef = useRef(0)
  const laneRef = useRef(lane)
  const pickupsRef = useRef(pickups)
  const enemiesRef = useRef<Enemy[]>([])
  const projectilesRef = useRef<Projectile[]>([])
  const shellRef = useRef(shellHp)
  const releasedRef = useRef(monsterReleased)
  const soldiersRef = useRef(soldiers)
  const weaponRef = useRef(weaponLevel)
  const loadoutRef = useRef(loadout)
  const profileRef = useRef(profile)
  const assetProgressRef = useRef(assetProgress)
  const guardianBlockReadyRef = useRef(0)
  const medicReadyRef = useRef(0)
  laneRef.current = lane
  pickupsRef.current = pickups
  enemiesRef.current = enemies
  projectilesRef.current = projectiles
  shellRef.current = shellHp
  releasedRef.current = monsterReleased
  soldiersRef.current = soldiers
  weaponRef.current = weaponLevel
  loadoutRef.current = loadout
  profileRef.current = profile
  assetProgressRef.current = assetProgress

  useEffect(() => {
    const reconciled = reconcileAssetCredits(assetProgress, learningProgress.uniqueCorrectChallengeIds)
    if (reconciled !== assetProgress) {
      assetProgressRef.current = reconciled
      setAssetProgress(reconciled)
      saveAssetProgress(reconciled)
    }
  }, [learningProgress.uniqueCorrectChallengeIds])

  useEffect(() => {
    const syncFullscreen = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', syncFullscreen)
    return () => document.removeEventListener('fullscreenchange', syncFullscreen)
  }, [])

  const challengeAvailable = challengeIndex >= 0
  const challenge = survivalChallenges[challengeIndex] || survivalChallenges[0]
  const answered = challengeAvailable && answeredChallenges.includes(challenge.id)
  const overallAccuracy = learningProgress.totalAttempts ? Math.round(learningProgress.totalCorrect / learningProgress.totalAttempts * 100) : 0
  const dueReviews = countDueReviews(learningProgress)
  const roomUnlocks = new Set(unlockedRoomIds(learningProgress))
  const itemUnlocks = new Set(unlockedItemIds(learningProgress))
  const heroUnlocks = new Set(unlockedHeroIds(learningProgress))
  const masteryBySkill = masteredCounts(learningProgress)
  const learnedBySkill = learnedCounts(learningProgress)
  const maxHealth = 100 + profile.upgrades.vitality * 10
  const statusLine = useMemo(() => {
    if (paused) return 'PAUSED · Open the console to manage your squad and inventory.'
    if (!running && !ended) return 'Choose a lane and collect supplies. The squad fires automatically.'
    if (ended === 'survived') return 'The timer is clear. Your squad survived this level.'
    if (ended === 'defeated') return 'Your health reached zero. Regroup and try again.'
    if (monsterReleased) return 'Guardian released! It is fighting automatically beside your squad.'
    return 'Dodge between lanes, collect supplies and keep moving forward.'
  }, [running, paused, ended, monsterReleased])

  function toggleFullscreen() {
    const target = battlefieldRef.current
    if (!target) return
    if (document.fullscreenElement) void document.exitFullscreen()
    else if (target.requestFullscreen) void target.requestFullscreen()
  }

  useEffect(() => {
    if (!running || paused) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      const target = event.target as HTMLElement | null
      if (target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable) return
      event.preventDefault()
      setLane(current => Math.max(0, Math.min(7, current + (event.key === 'ArrowLeft' ? -1 : 1))))
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [running, paused])

  useEffect(() => {
    if (!running || paused) return
    const timer = window.setInterval(() => {
      tickRef.current += 1
      const tick = tickRef.current
      if (tick % 20 === 0) { setElapsed(value => value + 1); setTimeLeft(value => Math.max(0, value - 1)) }

      // Fixed 50 ms simulation step. Velocities are arena-height percentages per second.
      let nextEnemies: Enemy[] = enemiesRef.current.map(enemy => ({
        ...enemy, previousY: enemy.y,
        y: enemy.y + (enemy.dying ? 0 : enemySpeedPercentPerSecond(enemy.kind, level) * PHYSICS_STEP_SECONDS),
        dying: enemy.dying ? enemy.dying - 1 : undefined,
        hitFlash: enemy.hitFlash ? enemy.hitFlash - 1 : undefined,
      }))
      let nextProjectiles: Projectile[] = projectilesRef.current.map(shot => ({
        ...shot, previousY: shot.y,
        y: shot.y + (shot.owner === 'player' ? -50 : 28) * PHYSICS_STEP_SECONDS,
      }))
      let nextPickups = pickupsRef.current

      if (tick % 36 === 1) {
        const ordinal = Math.floor(tick / 36)
        const isBoss = ordinal > 0 && ordinal % 17 === 0
        const kind: Enemy['kind'] = isBoss ? 'boss' : level >= 3 && ordinal % 5 === 0 ? 'armored' : level >= 2 && ordinal % 3 === 0 ? 'runner' : 'walker'
        const laneSpan = isBoss ? (level >= 4 ? 3 : 2) : 1
        const maxStart = 8 - laneSpan
        const enemyLane = isBoss ? Math.floor(Math.random() * (maxStart + 1)) : Math.floor(Math.random() * 8)
        const baseHp = isBoss ? 35 + level * 12 : 2 + Math.floor((level - 1) / 2)
        const hp = baseHp + (kind === 'armored' ? 3 : 0)
        nextEnemies.push({ id: tick, lane: enemyLane, laneSpan, y: 18, previousY: 18, hp, maxHp: hp, kind, nextShotTick: tick + (isBoss ? 80 : 999999) })
      }

      if (tick % 9 === 0) {
        const volleySize = squadVolleySize(soldiersRef.current, weaponRef.current)
        const baseDamage = squadBaseDamage(weaponRef.current, soldiersRef.current, profileRef.current.upgrades.power, profileRef.current.playerLevel, profileRef.current.soldierLevel)
        const weaponId = loadoutRef.current.equippedItems.weapon || 'rifle'
        const rifleBonus = (loadoutRef.current.equippedItems.weapon === 'rifle' ? 1.2 : 1) * (1 + assetStrength(assetRank(assetProgressRef.current, weaponId)))
        const special = loadoutRef.current.equippedItems.ammo
        const useSpecial = Boolean(special)
        const damage = Math.max(1, Math.round(baseDamage * rifleBonus * ammoPower * (useSpecial ? special === 'piercing-rounds' ? 1.5 : 1.15 : 1)))
        const offsets = Array.from({ length: volleySize }, (_, index) => (index - (volleySize - 1) / 2) * 2.2)
        nextProjectiles.push(...Array.from({ length: volleySize }, (_, index) => ({
          id: tick * 10 + index, lane: laneRef.current, y: PLAYER_Y, previousY: PLAYER_Y,
          offsetX: offsets[index], damage, owner: 'player' as const,
          special: useSpecial ? (special === 'piercing-rounds' ? 'piercing' as const : 'burst' as const) : undefined,
        })))
        // Standard and equipped special ammunition are unlimited; powerups scale damage, never availability.
      }

      if (loadoutRef.current.deployedHeroIds.includes('ranger') && tick % 20 === 0) {
        const target = nextEnemies.find(enemy => !enemy.dying)
        if (target) nextProjectiles.push({ id: tick * 10000 + 11, lane: target.lane, y: PLAYER_Y, previousY: PLAYER_Y, damage: 2 + weaponRef.current + Math.floor(assetStrength(assetRank(assetProgressRef.current, 'ranger')) * 10), owner: 'player' })
      }
      if (releasedRef.current && tick % 12 === 0) {
        const target = nextEnemies.find(enemy => !enemy.dying)
        if (target) nextProjectiles.push({ id: tick * 10000 + 12, lane: target.lane, y: PLAYER_Y, previousY: PLAYER_Y, damage: 8 + weaponRef.current * 2, owner: 'player' })
      }

      nextEnemies.forEach(enemy => {
        if (enemy.dying || enemy.kind !== 'boss' || tick < enemy.nextShotTick) return
        const targetLane = Math.max(enemy.lane, Math.min(enemy.lane + (enemy.laneSpan || 2) - 1, laneRef.current))
        nextProjectiles.push({ id: tick * 1000 + enemy.id, lane: targetLane, y: enemy.y + 5, previousY: enemy.y + 5, damage: 9 + level, owner: 'enemy' })
        enemy.nextShotTick = tick + Math.round(100 * (loadoutRef.current.equippedItems.cloak === 'shadow-cloak' ? 1.4 : 1))
      })

      let shellDamage = 0
      const consumedShots = new Set<number>()
      const damagedEnemies = new Map<number, number>()
      const piercingTargets = new Set<number>()
      nextProjectiles.forEach(shot => {
        if (shot.owner !== 'player') return
        const previousShotY = shot.previousY ?? shot.y
        const target = nextEnemies.find(enemy => !enemy.dying && shot.lane >= enemy.lane && shot.lane < enemy.lane + (enemy.laneSpan || 1) &&
          sweptVerticalCollision(previousShotY, shot.y, enemy.previousY ?? enemy.y, enemy.y, 3.8) && !consumedShots.has(shot.id))
        if (target) {
          consumedShots.add(shot.id)
          damagedEnemies.set(target.id, (damagedEnemies.get(target.id) || 0) + shot.damage)
          if (shot.special === 'piercing') piercingTargets.add(target.id)
          if (shot.special === 'burst') nextEnemies
            .filter(enemy => !enemy.dying && enemy.id !== target.id && Math.abs(enemy.lane - target.lane) === 1 && Math.abs(enemy.y - target.y) < 8)
            .forEach(enemy => damagedEnemies.set(enemy.id, (damagedEnemies.get(enemy.id) || 0) + Math.ceil(shot.damage * 0.5)))
        } else if (tick >= 300 && !releasedRef.current && shot.lane >= 2 && shot.lane <= 5 &&
          segmentCrossesBand(previousShotY, shot.y, SHELL_Y - 3, SHELL_Y + 3)) {
          consumedShots.add(shot.id); shellDamage += shot.damage
        }
      })

      let kills = 0
      nextEnemies = nextEnemies.map(enemy => {
        const damage = damagedEnemies.get(enemy.id) || 0
        if (!damage || enemy.dying) return enemy
        const isPiercingHit = piercingTargets.has(enemy.id)
        const effectiveDamage = enemy.kind === 'armored' && !isPiercingHit ? Math.max(1, Math.ceil(damage * 0.65)) : damage
        const hp = enemy.hp - effectiveDamage
        if (hp <= 0) { kills += 1; return { ...enemy, hp: 0, dying: 12, hitFlash: 0 } }
        return { ...enemy, hp, hitFlash: 4 }
      }).filter(shouldRenderEnemy)
      if (kills) {
        setScore(value => value + kills * (35 + level * 5))
        setProfile(current => {
          const scholarBonus = loadoutRef.current.deployedHeroIds.includes('scholar') ? 1.25 : 1
          const updated = awardSurvivalXp(current, Math.round(kills * 12 * scholarBonus), kills * 8, kills)
          profileRef.current = updated
          saveSurvivalProfile(updated)
          return updated
        })
      }

      if (shellDamage && shellRef.current > 0) {
        shellRef.current = Math.max(0, shellRef.current - shellDamage); setShellHp(shellRef.current)
        if (shellRef.current === 0 && !releasedRef.current) {
          releasedRef.current = true; setMonsterReleased(true); setPickupNotice('GUARDIAN FREED · ALLY JOINED'); setScore(value => value + 250)
        }
      }

      const enemyHits = nextProjectiles.filter(shot => shot.owner === 'enemy' && shot.lane === laneRef.current &&
        segmentCrossesBand(shot.previousY ?? shot.y, shot.y, PLAYER_Y - 2, PLAYER_Y + 7))
      const remainingProjectiles = nextProjectiles.filter(shot =>
        !consumedShots.has(shot.id) && shot.y > -5 && shot.y < 90 && !enemyHits.includes(shot))
      if (enemyHits.length) {
        let absorbed = 0
        if (loadoutRef.current.deployedHeroIds.includes('guardian') && tick >= guardianBlockReadyRef.current) {
          absorbed = 1; guardianBlockReadyRef.current = tick + Math.max(60, Math.round(120 / (1 + assetStrength(assetRank(assetProgressRef.current, 'guardian'))))); setPickupNotice('GUARDIAN BLOCKED AN ATTACK')
        }
        const armorFactor = loadoutRef.current.equippedItems.armor === 'field-armor' ? Math.max(0.65, 0.85 - assetStrength(assetRank(assetProgressRef.current, 'field-armor')) * 0.1) : 1
        const shieldActive = (loadoutRef.current.equippedItems.power === 'aegis-pulse' || loadoutRef.current.deployedHeroIds.includes('warden')) && tick % 400 < 60
        const powerFactor = shieldActive ? Math.max(0.45, 0.65 - assetStrength(assetRank(assetProgressRef.current, 'aegis-pulse')) * 0.1) : 1
        const damage = enemyHits.slice(absorbed).reduce((sum, shot) => sum + shot.damage, 0)
        if (damage) { setHealth(value => Math.max(0, value - Math.ceil(damage * armorFactor * powerFactor))); setPlayerDamaged(true); window.setTimeout(() => setPlayerDamaged(false), 180) }
      }

      const breached = nextEnemies.filter(enemy => !enemy.dying && crossedLine(enemy.previousY ?? enemy.y, enemy.y, 78))
      if (breached.length) {
        const contactDamage = breached.filter(enemy => laneRef.current >= enemy.lane && laneRef.current < enemy.lane + (enemy.laneSpan || 1)).length * (10 + level)
        if (contactDamage) {
          const armorFactor = loadoutRef.current.equippedItems.armor === 'field-armor' ? 0.85 : 1
          setHealth(value => Math.max(0, value - Math.ceil(contactDamage * armorFactor)))
        }
        const ids = new Set(breached.map(enemy => enemy.id))
        nextEnemies = nextEnemies.filter(enemy => !ids.has(enemy.id))
      }

      if (loadoutRef.current.deployedHeroIds.includes('medic') && tick >= medicReadyRef.current) {
        medicReadyRef.current = tick + 200
        setHealth(value => Math.min(maxHealth, value + 5 + Math.floor(assetStrength(assetRank(assetProgressRef.current, 'medic')) * 10))); setPickupNotice('MEDIC · HEALTH RESTORED')
      }

      enemiesRef.current = nextEnemies; projectilesRef.current = remainingProjectiles
      setEnemies(nextEnemies); setProjectiles(remainingProjectiles)

      if (tick % 54 === 1) {
        const kinds: PickupKind[] = ['soldiers', 'ammo', 'weapon', 'health']
        nextPickups = [...nextPickups, { id: tick + 100000, lane: Math.floor(Math.random() * 8), y: 18, kind: kinds[Math.floor(tick / 54) % kinds.length] }]
      }
      const moved = nextPickups.map(item => ({ ...item, y: item.y + 14.7 * PHYSICS_STEP_SECONDS }))
      const collected = moved.filter(item => item.lane === laneRef.current &&
        crossedLine(item.y - 14.7 * PHYSICS_STEP_SECONDS, item.y, PLAYER_Y))
      const collectedIds = new Set(collected.map(item => item.id))
      const remainingPickups = moved.filter(item => item.y < 92 && !collectedIds.has(item.id))
      pickupsRef.current = remainingPickups; setPickups(remainingPickups)
      collected.forEach(item => {
        if (item.kind === 'soldiers') { const recruits = 2 + profileRef.current.upgrades.command; setSoldiers(value => { soldiersRef.current = value + recruits; return soldiersRef.current }); setScore(value => value + 25); setPickupNotice(`+${recruits} SOLDIERS RECRUITED`) }
        if (item.kind === 'ammo') { setAmmoPower(value => { const next = Math.min(5, value + 1); setPickupNotice(`AMMO POWER ×${next} · DAMAGE INCREASED`); return next }); setScore(value => value + 30) }
        if (item.kind === 'weapon') { setWeaponLevel(value => { weaponRef.current = Math.min(5, value + 1); return weaponRef.current }); setScore(value => value + 40); setPickupNotice('FIREPOWER UPGRADED') }
        if (item.kind === 'health') { setHealth(value => Math.min(maxHealth, value + 15)); setScore(value => value + 20); setPickupNotice('HEALTH RESTORED') }
      })
      if (tick % 100 === 0) setPickupNotice('')

    }, 50)
    return () => window.clearInterval(timer)
  }, [running, paused, level, maxHealth, ammoPower])

  useEffect(() => {
    if (ended === 'survived') setHubOpen(true)
  }, [ended])

  useEffect(() => {
    if (!ended || runRecordedRef.current) return
    runRecordedRef.current = true
    const updated = recordSurvivalRun(learningProgress, ended === 'survived', level)
    setLearningProgress(updated)
    saveSurvivalProgress(updated)
  }, [ended, level, learningProgress])

  useEffect(() => {
    if (!running || paused) return
    if (timeLeft <= 0) { setRunning(false); setEnded('survived') }
    else if (health <= 0) { setRunning(false); setEnded('defeated') }
  }, [timeLeft, health, running, paused])

  function startRun(advanceLevel = false) {
    if (advanceLevel) setLevel(value => value + 1)
    setPaused(false)
    runRecordedRef.current = false
    setHubOpen(false)
    tickRef.current = 0
    laneRef.current = 3
    pickupsRef.current = []
    enemiesRef.current = []
    projectilesRef.current = []
    shellRef.current = 8
    releasedRef.current = false
    soldiersRef.current = 1
    weaponRef.current = 1

    guardianBlockReadyRef.current = 0; medicReadyRef.current = 200
    setRunning(true); setElapsed(0); setTimeLeft(75); setHealth(maxHealth); setAmmoPower(1); setSoldiers(1); setLane(3)
    setWeaponLevel(1); setShellHp(8); setMonsterReleased(false); setScore(0); setPickups([]); setEnemies([]); setProjectiles([])
    setPickupNotice(''); setQuizOpen(false); setHubOpen(false); setAnsweredChallenges([]); setChallengeIndex(nextSurvivalChallengeIndex(learningProgress.seenChallengeIds, learningProgress.challenges)); setFeedback(''); setEnded(null)
    setHintVisible(false)
  }

  function beginFocusedTraining(skill: typeof survivalChallenges[number]['skill']) {
    setTrainingFocus(skill)
    const candidates = survivalChallenges.map((entry, index) => ({ entry, index })).filter(({ entry }) => entry.skill === skill)
    const next = candidates.find(({ entry }) => !learningProgress.seenChallengeIds.includes(entry.id)) || candidates[0]
    if (next) setChallengeIndex(next.index)
    setAnsweredChallenges([]); setFeedback(''); setHintVisible(false); setHubOpen(false); setQuizOpen(true)
  }
  function advanceAsset(id: string) {
    const next = upgradeAsset(assetProgress, id)
    if (next === assetProgress) return
    assetProgressRef.current = next; setAssetProgress(next); saveAssetProgress(next)
  }
  function equipItem(itemId: typeof survivalItems[number]['id']) {
    const item = survivalItems.find(candidate => candidate.id === itemId)
    if (!item || !itemUnlocks.has(item.id) || !roomUnlocks.has(item.room)) return
    setLoadout(current => {
      const updated = { ...current, equippedItems: { ...current.equippedItems, [item.slot]: item.id } }
      saveSurvivalLoadout(updated)
      return updated
    })
  }

  function toggleHero(heroId: typeof survivalHeroes[number]['id']) {
    if (!heroUnlocks.has(heroId)) return
    setLoadout(current => {
      const deployed = current.deployedHeroIds.includes(heroId)
        ? current.deployedHeroIds.filter(id => id !== heroId)
        : current.deployedHeroIds.length < 5 ? [...current.deployedHeroIds, heroId] : current.deployedHeroIds
      const updated = { ...current, deployedHeroIds: deployed }
      saveSurvivalLoadout(updated)
      return updated
    })
  }

  function answer(option: string) {
    if (!challengeAvailable || answered) return
    const isCorrect = option === challenge.answer
    if (isCorrect) { const credited = awardAssetCredits(assetProgress, 2, challenge.id); setAssetProgress(credited); saveAssetProgress(credited) }
    let updated = recordSurvivalAnswer(learningProgress, challenge.id, challenge.skill, isCorrect)
    const newlyMastered = updated.masteredChallengeIds.includes(challenge.id) && !learningProgress.masteredChallengeIds.includes(challenge.id)
    if (newlyMastered && loadout.deployedHeroIds.includes('scholar')) updated = { ...updated, learningPoints: updated.learningPoints + 1 }
    setLearningProgress(updated); saveSurvivalProgress(updated)
    setAnsweredChallenges(current => [...current, challenge.id])
    if (isCorrect) {
      setSoldiers(value => value + 3)
      setAmmoPower(value => Math.min(5, value + 1))
      setWeaponLevel(value => { weaponRef.current = Math.min(5, value + 1); return weaponRef.current })
      setProfile(current => { const updated = awardSurvivalXp(current, 25, 12, 0); profileRef.current = updated; saveSurvivalProfile(updated); return updated })
      setScore(value => value + 150)
      setFeedback(`Correct! ${challenge.explanation} You earned ${updated.learningPoints - learningProgress.learningPoints} learning point(s). ${running ? 'Combat bonus: +3 soldiers, +15 ammo and a firepower upgrade.' : 'Keep learning to unlock heroes, rooms and equipment.'}`)
    } else {
      setFeedback(`No reward this time. ${challenge.explanation} The battle continues — no penalty.`)
    }
    setHintVisible(false)
  }

  function pauseToConsole() {
    setPaused(true)
    setConsoleTab('command')
    setInventoryDetailId(null)
    setHubOpen(true)
  }
  function quitToConsole() {
    setRunning(false)
    setPaused(false)
    setConsoleTab('command')
    setInventoryDetailId(null)
    setHubOpen(true)
  }
  function showUnlockInfo(title: string, requirement: string, example: string, where: string) {
    setUnlockInfo({ title, requirement, example, where })
  }
  function upgradePlayer(key: 'power' | 'vitality' | 'command') {
    if (profileRef.current.upgradePoints < 1) return
    setProfile(current => {
      if (current.upgradePoints < 1) return current
      const updated = { ...current, upgradePoints: current.upgradePoints - 1, upgrades: { ...current.upgrades, [key]: current.upgrades[key] + 1 } }
      profileRef.current = updated
      saveSurvivalProfile(updated)
      return updated
    })
    if (key === 'vitality') setHealth(current => current + 10)
  }
  function nextChallenge() {
    if (!challengeAvailable) return
    const updated = recordSurvivalChallengeSeen(learningProgress, challenge.id)
    setLearningProgress(updated)
    saveSurvivalProgress(updated)
    const genericNext = nextSurvivalChallengeIndex(updated.seenChallengeIds, updated.challenges)
    if (trainingFocus) {
      const focused = survivalChallenges.findIndex(entry => entry.skill === trainingFocus && !updated.seenChallengeIds.includes(entry.id))
      const firstFocused = survivalChallenges.findIndex(entry => entry.skill === trainingFocus)
      setChallengeIndex(focused >= 0 ? focused : firstFocused)
    } else setChallengeIndex(genericNext)
    setAnsweredChallenges([])
    setFeedback('')
    setHintVisible(false)
  }

  return (
    <main className="survival-page">
      <header className="survival-header">
        <a className="survival-back" href="#/"><ArrowLeft size={17}/> <span>ArabicMastery</span></a>
        <div className="survival-brand"><span className="survival-brand-mark" lang="ar">ع</span><span><strong>ARABIC SURVIVAL</strong><small>Learn · Fight · Advance</small></span></div>
        <span className="survival-season">SURVIVAL MODE</span>
      </header>

      <section className="survival-main">
        <div className="survival-intro">
          <div className="survival-eyebrow">THE LANGUAGE FRONTIER · LEVEL {String(level).padStart(2, '0')}</div>
          <h1>Run forward.<br/><em>Choose your lane.</em></h1>
          <p>Eight-lane survival. Arabic mastery unlocks stronger heroes, equipment and new rooms; every correct answer strengthens your arsenal.</p>
        </div>

        <div className="game-layout">
          <section ref={battlefieldRef} onPointerDown={event => { if (!running || (event.target as HTMLElement).closest('button, .battle-support-info, .survival-hud, .battle-status, .battle-level')) return; const rect = event.currentTarget.getBoundingClientRect(); setLane(Math.max(0, Math.min(7, Math.floor(((event.clientX - rect.left) / rect.width) * 8)))) }} className={`battlefield ${running ? 'battlefield-live' : ''} ${ended ? 'battlefield-ended' : ''}`} aria-label="Eight lane survival battlefield">
            <div className="battle-sky"><span className="moon-glow"/><span className="battle-stars">✦ · ✧ · ✦</span></div>
            <div className="battle-horizon"/>
            <div className="battle-lanes">{Array.from({ length: 7 }, (_, index) => <i key={index}/>)}</div>
            <div className="survival-hud battlefield-hud">
              <div><span><Heart size={14}/> HEALTH</span><strong>{Math.round(health / maxHealth * 100)}%</strong><i><b style={{ width: `${health / maxHealth * 100}%` }}/></i></div>
              <div><span><Users size={14}/> ALLIES</span><strong>{soldiers}</strong><small>+{soldiers * 2} squad damage</small></div>
              <div><span><Zap size={14}/> FIREPOWER</span><strong>{squadBaseDamage(weaponLevel, soldiers, profile.upgrades.power, profile.playerLevel, profile.soldierLevel)}</strong><small>{squadVolleySize(soldiers, weaponLevel)} shots · ammo ∞ · ×{ammoPower}</small></div>
              <div><span><Crosshair size={14}/> POWER</span><strong>{weaponLevel}</strong><small>weapon</small></div>
              <div><span><Sparkles size={14}/> YOU / SQUAD</span><strong>{profile.playerLevel} / {profile.soldierLevel}</strong><small>rank</small></div>
              {running && <button className="battle-console-button" onClick={pauseToConsole}><Pause size={13}/> PAUSE</button>}
            </div>
            <div className="battlefield-quick-actions"><button onClick={() => setSupportInfoOpen(value => !value)} aria-label="Show support abilities" title="Support abilities"><Info size={16}/></button><button onClick={toggleFullscreen} aria-label={isFullscreen ? 'Exit full screen' : 'Enter full screen'} title={isFullscreen ? 'Exit full screen' : 'Full screen'}>{isFullscreen ? <Minimize2 size={16}/> : <Maximize2 size={16}/>}</button></div>
            <div className="battle-status"><span className="live-dot"/>{running ? 'LIVE COMBAT' : ended ? 'RUN COMPLETE' : 'READY'}<small>{statusLine}</small></div>
            {enemies.map(enemy => <div key={enemy.id} className={`battle-enemy-unit enemy-${enemy.kind} ${enemy.dying ? "enemy-dying" : ""} ${enemy.hitFlash ? "enemy-hit" : ""}`} style={{ left: `${(enemy.lane + (enemy.laneSpan || 1) / 2) * (100 / 8)}%`, width: `${(enemy.laneSpan || 1) * (100 / 8)}%`, top: enemy.y + "%" }}><EnemySprite kind={enemy.kind === 'boss' ? 'armored' : enemy.kind}/><i className="enemy-health"><b style={{ width: Math.max(0, enemy.hp / enemy.maxHp * 100) + "%" }}/></i></div>)}
            {projectiles.map(shot => <i key={shot.id} className={`combat-projectile ${shot.owner === "enemy" ? "enemy-projectile" : "player-projectile"} ${shot.special ? "special-" + shot.special : ""}`} style={{ left: `${(shot.lane + 0.5) * (100 / 8) + (shot.offsetX || 0)}%`, top: shot.y + "%" }} />)}
            {pickups.map(item => <div key={item.id} className={`battle-pickup pickup-${item.kind}`} style={{ left: `${(item.lane + 0.5) * (100 / 8)}%`, top: `${item.y}%` }}><b><PickupSprite kind={item.kind}/></b><small>{pickupInfo[item.kind].label}</small></div>)}
            {elapsed >= 15 && <div className={`monster-shell ${monsterReleased ? 'monster-free' : ''}`}>{monsterReleased ? <><GuardianSprite/><small>GUARDIAN ALLY</small></> : <><ShellSprite/><small>SEALED GUARDIAN · {shellHp}/8</small></>}</div>}
            <div className={`battle-player-lane ${playerDamaged ? 'player-damaged' : ''}`} style={{ left: `${(lane + 0.5) * (100 / 8)}%` }}>
              <div className="player-shots"><i/><i/><i/></div>
              <div className="battle-support-heroes">{loadout.deployedHeroIds.map(heroId => <SupportHeroSprite key={heroId} heroId={heroId}/>)}</div>
              <div className="battle-hero"><HeroSprite/><small>YOU</small></div>
              <div className="battle-allies">{Array.from({ length: Math.min(soldiers, 5) }, (_, index) => <AllySprite key={index}/>)}</div>
            </div>
            {pickupNotice && <div className="pickup-notice" aria-live="polite">{pickupNotice}</div>}
            {supportInfoOpen && <aside className="battle-support-info" role="dialog" aria-label="Support squad abilities"><button className="battle-support-info-close" onClick={() => setSupportInfoOpen(false)} aria-label="Close support information">×</button><h3>Support abilities</h3>{loadout.deployedHeroIds.length ? loadout.deployedHeroIds.map(heroId => { const hero = survivalHeroes.find(candidate => candidate.id === heroId); return hero ? <div className="battle-support-info-row" key={heroId}><SupportHeroSprite heroId={heroId}/><span><b>{hero.name}</b><small>{hero.ability}</small></span></div> : null }) : <p>No heroes deployed yet. Unlock companions in Hero Hall.</p>}<div className="battle-support-info-row"><span className="support-mini-icon">⚔</span><span><b>Soldiers</b><small>Each recruit adds 2 damage; every two recruits add another shot.</small></span></div>{monsterReleased && <div className="battle-support-info-row"><GuardianSprite/><span><b>Guardian Beast</b><small>Attacks automatically every 0.6 seconds.</small></span></div>}</aside>}
            <div className="battle-level"><span>LEVEL {String(level).padStart(2, '0')}</span><b>{formatTime(timeLeft)}</b></div>
            {!running && !ended && <div className="battle-overlay"><div className="overlay-card"><span className="overlay-icon">⚔️</span><strong>Ready to deploy?</strong><p>Tap any lane or use ← and → to move. Learn Arabic to unlock stronger equipment, heroes and new rooms. Your squad fires automatically.</p><button onClick={() => startRun()}>START RUN <Crosshair size={15}/></button></div></div>}
            {ended && <div className="battle-overlay"><div className="overlay-card"><span className="overlay-icon">{ended === 'survived' ? '🏆' : '🛡️'}</span><strong>{ended === 'survived' ? `Level ${level} survived!` : 'Your run has ended'}</strong><p>{ended === 'survived' ? 'You survived the full timer. Your next level is ready.' : 'Regroup and try another run.'}</p><div className="run-result"><span>Score <b>{score}</b></span><span>Allies <b>{soldiers}</b></span><span>Power <b>{weaponLevel}</b></span></div><button onClick={() => startRun(ended === 'survived')}>{ended === 'survived' ? <><Crosshair size={15}/> NEXT LEVEL</> : <><RotateCcw size={15}/> TRY AGAIN</>}</button></div></div>}
          </section>
        </div>

        <div className="hub-launch-row"><button disabled={running} onClick={() => { setSelectedRoom('training'); setHubOpen(true) }}>OPEN INTERMISSION HUB <span>Rooms · Equipment · Heroes</span></button><span>{learningProgress.uniqueCorrectChallengeIds.length} questions credited · {learningProgress.masteredChallengeIds.length} spaced mastered</span></div>

        {hubOpen && <section className="intermission-hub" role="dialog" aria-modal="true" aria-labelledby="hub-title">
          <div className="hub-shell">
            <header className="hub-header"><div><span className="challenge-tag">GAME CONSOLE</span><h2 id="hub-title">Command Console</h2><p>{paused ? 'Battle paused · your squad is safe while you manage equipment.' : 'Manage your player, squad, inventory and learning unlocks.'}</p></div><button onClick={() => { setHubOpen(false); setPaused(false); setInventoryDetailId(null) }} aria-label="Close game console"><X size={20}/></button></header>
            <div className="hub-resource-bar" aria-label="Current resources"><div><Coins size={19}/><span><b>{assetProgress.credits}</b><small>Asset credits · upgrade gear</small></span></div><div><Zap size={19}/><span><b>{profile.upgradePoints}</b><small>Upgrade points · player stats</small></span></div><div><Shield size={19}/><span><b>LV {profile.playerLevel}</b><small>Player rank · {profile.playerXp}/{100 * profile.playerLevel} XP</small></span></div><div><Users size={19}/><span><b>LV {profile.soldierLevel}</b><small>Squad rank · {profile.soldierXp}/{80 * profile.soldierLevel} XP</small></span></div><div className="hub-resource-stats"><Shield size={19}/><span><b>PWR {profile.upgrades.power} · VIT {profile.upgrades.vitality} · CMD {profile.upgrades.command}</b><small>Player stats · damage, health, recruits</small></span></div></div>
            <nav className="console-tabs" aria-label="Game console sections">
              <button className={consoleTab === 'command' ? 'active' : ''} onClick={() => { setConsoleTab('command'); setInventoryDetailId(null) }}>COMMAND</button>
              <button className={consoleTab === 'inventory' ? 'active' : ''} onClick={() => { setConsoleTab('inventory'); setInventoryDetailId(null) }}><Package size={14}/> INVENTORY</button>
              <button className={consoleTab === 'rooms' ? 'active' : ''} onClick={() => { setConsoleTab('rooms'); setSelectedRoom('training'); setInventoryDetailId(null) }}>ROOMS & HEROES</button>
            </nav>
            {consoleTab === 'command' ? <div className="console-command">
              <div className="console-rank-grid">
                <article><span>PLAYER LEVEL</span><strong>{profile.playerLevel}</strong><small>{profile.playerXp}/{100 * profile.playerLevel} XP to next level</small><i><b style={{width: `${Math.min(100, profile.playerXp / (100 * profile.playerLevel) * 100)}%`}}/></i></article>
                <article><span>SQUAD LEVEL</span><strong>{profile.soldierLevel}</strong><small>{profile.soldierXp}/{80 * profile.soldierLevel} XP to next rank</small><i><b style={{width: `${Math.min(100, profile.soldierXp / (80 * profile.soldierLevel) * 100)}%`}}/></i></article>
                <article><span>UPGRADE POINTS</span><strong>{profile.upgradePoints}</strong><small>Spend points on your player</small></article>
              </div>
              <div className="asset-currency">ASSET CREDITS <strong>{assetProgress.credits}</strong><small>Earn 2 for every correct Arabic answer. Spend them on heroes, weapons, armor and powers.</small></div>
              <div className="console-upgrades"><h3>Player upgrades</h3><p>Each level earned grants one point. Upgrades persist between runs.</p>
                {(['power','vitality','command'] as const).map(key => <div key={key}><span>{key.toUpperCase()} · LEVEL {profile.upgrades[key]}</span><small>{key === 'power' ? 'Increase your squad weapon damage.' : key === 'vitality' ? 'Increase maximum health by 10.' : 'Recruit one extra soldier from each squad pickup.'}</small><button disabled={profile.upgradePoints < 1} onClick={() => upgradePlayer(key)}>UPGRADE</button></div>)}
              </div>
              <div className="console-actions"><button onClick={() => { setConsoleTab('inventory'); setInventoryDetailId(null) }}><Package size={15}/> OPEN INVENTORY</button>{running ? <button onClick={quitToConsole}><LogOut size={15}/> QUIT RUN</button> : <button onClick={() => { setHubOpen(false); setPaused(false) }}><Play size={15}/> RESUME / RETURN</button>}</div>
            </div> : consoleTab === 'inventory' ? <div className="console-inventory">
              {inventoryDetailId ? (() => {
                const item = survivalItems.find(candidate => candidate.id === inventoryDetailId)
                if (!item) return null
                const unlocked = roomUnlocks.has(item.room) && itemUnlocks.has(item.id)
                const equipped = loadout.equippedItems[item.slot] === item.id
                const progress = unlockProgress(learningProgress, item.rule)
                return <article className="inventory-detail">
                  <button className="inventory-back" onClick={() => setInventoryDetailId(null)}><ChevronLeft size={16}/> BACK TO INVENTORY</button>
                  <span className="item-type">{item.type}</span><h3>{item.name}</h3><p>{item.description}</p><div className="inventory-detail-effect"><b>FIELD EFFECT</b><span>{item.effect}</span></div>
                  <div className="asset-rank-panel"><span>RANK {assetRank(assetProgress, item.id).rank} · {assetRank(assetProgress, item.id).stars}/5 ★ · LV {assetRank(assetProgress, item.id).level}/10 · +{Math.round(assetStrength(assetRank(assetProgress, item.id)) * 100)}% STRENGTH</span><small className="asset-credits-remaining"><Coins size={13}/> {assetProgress.credits} credits available · next upgrade costs {assetUpgradeCost(assetRank(assetProgress, item.id))}</small><button disabled={!unlocked || assetProgress.credits < assetUpgradeCost(assetRank(assetProgress, item.id))} onClick={() => advanceAsset(item.id)}>{assetUpgradeLabel(assetRank(assetProgress, item.id))} · {assetUpgradeCost(assetRank(assetProgress, item.id))} credits</button></div>
                  <div className="inventory-detail-unlock"><b>{unlocked ? 'UNLOCKED' : 'LOCKED'}</b><span>{progress.current}/{progress.target} distinct {progress.skill || 'total'} correct answers</span><p>Find it in {survivalRooms.find(room => room.id === item.room)?.name}. {item.description}</p></div>
                  <button className="inventory-equip" disabled={!unlocked} onClick={() => equipItem(item.id)}>{equipped ? 'EQUIPPED' : 'EQUIP ITEM'}</button>
                  <button className="inventory-close-detail" onClick={() => setInventoryDetailId(null)}>CLOSE ITEM · RETURN TO INVENTORY</button>
                </article>
              })() : <>
                <div className="hub-section-heading"><div><h3>Inventory</h3><p>Your owned, equipped and locked gear. Open any item to inspect its stats and unlock path.</p></div><span>{Object.keys(loadout.equippedItems).length} equipped</span></div>
                <div className="inventory-grid">{survivalItems.map(item => {
                  const unlocked = roomUnlocks.has(item.room) && itemUnlocks.has(item.id)
                  const equipped = loadout.equippedItems[item.slot] === item.id
                  const p = unlockProgress(learningProgress, item.rule)
                  return <article key={item.id} className={`inventory-card ${unlocked ? 'is-unlocked' : 'is-locked'} ${equipped ? 'is-equipped' : ''}`}>
                    <div className="inventory-card-top"><span className="item-type">{item.type}</span>{!unlocked && <button aria-label={`How to unlock ${item.name}`} className="info-icon" onClick={() => showUnlockInfo(item.name, `${p.current}/${p.target} distinct ${p.skill || 'total'} correct answers`, item.description, 'Find it in ' + (survivalRooms.find(room => room.id === item.room)?.name || 'its equipment room') + '. Answer new questions in ' + (p.skill || 'any skill') + '; each distinct question counts once.') }><Info size={15}/></button>}</div>
                    <h4>{item.name}</h4><p>{item.effect}</p><small>{unlocked ? equipped ? 'EQUIPPED' : 'OWNED · READY TO EQUIP' : `LOCKED · ${p.current}/${p.target}`}</small>
                    <div className="asset-rank-panel"><span>RANK {assetRank(assetProgress, item.id).rank} · {assetRank(assetProgress, item.id).stars}/5 ★ · LV {assetRank(assetProgress, item.id).level}/10 · +{Math.round(assetStrength(assetRank(assetProgress, item.id)) * 100)}% STRENGTH</span><small className="asset-credits-remaining"><Coins size={13}/> {assetProgress.credits} credits available · next upgrade costs {assetUpgradeCost(assetRank(assetProgress, item.id))}</small><button disabled={!unlocked || assetProgress.credits < assetUpgradeCost(assetRank(assetProgress, item.id))} onClick={() => advanceAsset(item.id)}>{assetUpgradeLabel(assetRank(assetProgress, item.id))} · {assetUpgradeCost(assetRank(assetProgress, item.id))} credits</button></div>
                    <button className="inventory-open-item" onClick={() => setInventoryDetailId(item.id)}>INSPECT ITEM <ChevronLeft size={13}/></button>
                  </article>
                })}</div>
              </>}
            </div> : <div className="hub-layout">
              <nav className="hub-rooms" aria-label="Intermission rooms">
                {survivalRooms.map(room => {
                  const unlocked = roomUnlocks.has(room.id)
                  const progress = unlockProgress(learningProgress, room.rule)
                  const requirement = room.rule.skill || 'ALL SKILLS'
                  return <div key={room.id} className="hub-room-wrap"><button className={`${selectedRoom === room.id ? 'hub-room hub-room-active' : 'hub-room'} ${!unlocked ? 'hub-room-locked' : ''}`} onClick={() => setSelectedRoom(room.id)}>
                    <b>{room.name}</b><small>{unlocked ? room.subtitle : `Locked · ${requirement} ${progress.current}/${progress.target} distinct correct`}</small>
                  </button>{!unlocked && <button className="info-icon room-info-icon" aria-label={`How to unlock ${room.name}`} onClick={() => showUnlockInfo(room.name, `${progress.current}/${progress.target} distinct ${requirement} correct answers`, roomExamples[room.id], 'Open the Training Hall, answer new questions in the required skill, then return to this room. Each unique question counts once.')}><Info size={14}/></button>}</div>
                })}
              </nav>
              <div className="hub-content">
                {selectedRoom === 'heroes' ? <>
                  <div className="hub-section-heading"><div><h3>Hero Hall</h3><p>Deploy no more than five companions. Each has a distinct automatic role.</p></div><span>{loadout.deployedHeroIds.length}/5 deployed</span></div>
                  <div className="hub-hero-grid">{survivalHeroes.map(hero => {
                    const unlocked = roomUnlocks.has('heroes') && heroUnlocks.has(hero.id)
                    const deployed = loadout.deployedHeroIds.includes(hero.id)
                    return <article key={hero.id} className={`hub-hero-card ${deployed ? 'is-equipped' : ''} ${!unlocked ? 'is-locked' : ''}`}>
                      <div className="hero-portrait"><SupportHeroSprite heroId={hero.id}/></div><div><h4>{hero.name}</h4><small>{hero.role}</small><p>{hero.ability}</p></div>
                      {!unlocked && <button className="info-icon" aria-label={`How to unlock ${hero.name}`} onClick={() => { const p = unlockProgress(learningProgress, hero.rule); showUnlockInfo(hero.name, `${p.current}/${p.target} distinct ${p.skill || 'all skills'} correct answers`, hero.ability, 'Earn the required distinct correct Arabic answers, then return to Hero Hall to deploy this companion.') }}><Info size={14}/></button>}
                      <div className="asset-rank-panel"><span>RANK {assetRank(assetProgress, hero.id).rank} · {assetRank(assetProgress, hero.id).stars}/5 ★ · LV {assetRank(assetProgress, hero.id).level}/10 · +{Math.round(assetStrength(assetRank(assetProgress, hero.id)) * 100)}% STRENGTH</span><small className="asset-credits-remaining"><Coins size={13}/> {assetProgress.credits} credits available · next upgrade costs {assetUpgradeCost(assetRank(assetProgress, hero.id))}</small><button disabled={!unlocked || assetProgress.credits < assetUpgradeCost(assetRank(assetProgress, hero.id))} onClick={() => advanceAsset(hero.id)}>{assetUpgradeLabel(assetRank(assetProgress, hero.id))} · {assetUpgradeCost(assetRank(assetProgress, hero.id))} credits</button></div>
                      <button disabled={!unlocked || (!deployed && loadout.deployedHeroIds.length >= 5)} onClick={() => toggleHero(hero.id)}>{!unlocked ? (() => { const p = unlockProgress(learningProgress, hero.rule); return `${p.current}/${p.target} ${p.skill || 'all skills'} correct` })() : deployed ? 'REMOVE' : 'DEPLOY'}</button>
                    </article>
                  })}</div>
                </> : selectedRoom === 'training' ? <>
                  <div className="hub-section-heading"><div><h3>Training Hall</h3><p>Your learning record determines what becomes available. Reviews build mastery; repeated guesses do not.</p></div><span>{learningProgress.learningPoints} points</span></div>
                  <div className="mastery-grid">{(['VOCABULARY','SARF','NAHW','COMMUNICATION'] as const).map(skill => <div key={skill}><small>{skill}</small><b>{learnedBySkill[skill]}</b><span>distinct questions correct</span><em>{masteryBySkill[skill]} spaced mastered</em><button className="training-focus-button" onClick={() => beginFocusedTraining(skill)}>TRAIN {skill}</button></div>)}</div>
                  <div className="hub-guidance"><b>How unlocks work</b><p>Correct answers earn credits and unlock rooms, heroes and equipment. Each distinct question counts once toward unlock requirements. A question becomes mastered only when you recall it correctly again after its scheduled spaced review is due.</p><div className="training-focus-grid">{survivalItems.map(item => { const skill = item.rule.skill || 'VOCABULARY'; return <button key={item.id} onClick={() => beginFocusedTraining(skill)}>TRAIN FOR {item.name}<small>{skill} questions</small></button> })}</div><button onClick={() => { setTrainingFocus(null); setHubOpen(false); setQuizOpen(true) }}>MIXED ARABIC PRACTICE</button></div>
                </> : <>
                  <div className="hub-section-heading"><div><h3>{survivalRooms.find(room => room.id === selectedRoom)?.name}</h3><p>{survivalRooms.find(room => room.id === selectedRoom)?.description}</p></div><span>{roomUnlocks.has(selectedRoom) ? 'ROOM UNLOCKED' : 'ROOM LOCKED · PREVIEW'}</span></div>
                  <div className="hub-item-grid">{survivalItems.filter(item => item.room === selectedRoom).map(item => {
                    const unlocked = roomUnlocks.has(item.room) && itemUnlocks.has(item.id)
                    const equipped = loadout.equippedItems[item.slot] === item.id
                    return <article key={item.id} className={`hub-item-card ${equipped ? 'is-equipped' : ''} ${!unlocked ? 'is-locked' : ''}`}>
                      <div className="inventory-card-top"><span className="item-type">{item.type}</span>{!unlocked && <button className="info-icon" aria-label={`How to unlock ${item.name}`} onClick={() => { const p = unlockProgress(learningProgress, item.rule); showUnlockInfo(item.name, `${p.current}/${p.target} distinct ${p.skill || 'all skills'} correct answers`, item.description, 'Complete the required Arabic questions, then return to this room to equip it.') }}><Info size={14}/></button>}</div><h4>{item.name}</h4><p>{item.description}</p><small>{item.effect}</small>
                      <div className="unlock-progress-label">{(() => { const p = unlockProgress(learningProgress, item.rule); return unlocked ? 'UNLOCKED · READY TO EQUIP' : `${p.current}/${p.target} distinct ${p.skill || 'total'} correct answers` })()}</div>
                      <div className="asset-rank-panel"><span>RANK {assetRank(assetProgress, item.id).rank} · {assetRank(assetProgress, item.id).stars}/5 ★ · LV {assetRank(assetProgress, item.id).level}/10 · +{Math.round(assetStrength(assetRank(assetProgress, item.id)) * 100)}% STRENGTH</span><small className="asset-credits-remaining"><Coins size={13}/> {assetProgress.credits} credits available · next upgrade costs {assetUpgradeCost(assetRank(assetProgress, item.id))}</small><button disabled={!unlocked || assetProgress.credits < assetUpgradeCost(assetRank(assetProgress, item.id))} onClick={() => advanceAsset(item.id)}>{assetUpgradeLabel(assetRank(assetProgress, item.id))} · {assetUpgradeCost(assetRank(assetProgress, item.id))} credits</button></div>
                      <button disabled={!unlocked} onClick={() => equipItem(item.id)}>{equipped ? 'EQUIPPED' : unlocked ? 'EQUIP' : 'LOCKED'}</button>
                    </article>
                  })}</div>
                  <div className="hub-guidance"><b>Skill mastery</b><p>Vocabulary: {masteryBySkill.VOCABULARY} · Sarf: {masteryBySkill.SARF} · Nahw: {masteryBySkill.NAHW} · Communication: {masteryBySkill.COMMUNICATION}</p></div>
                </>}
              </div>
            </div>}
            {unlockInfo && <div className="unlock-info-backdrop" role="presentation" onClick={() => setUnlockInfo(null)}><section className="unlock-info-modal" role="dialog" aria-modal="true" aria-labelledby="unlock-info-title" onClick={event => event.stopPropagation()}>
              <button className="unlock-info-close" onClick={() => setUnlockInfo(null)} aria-label="Close unlock information"><X size={18}/></button>
              <span className="challenge-tag">UNLOCK GUIDE</span><h3 id="unlock-info-title">{unlockInfo.title}</h3><div><b>REQUIREMENT</b><p>{unlockInfo.requirement}</p></div><div><b>EXAMPLE</b><p>{unlockInfo.example}</p></div><div><b>WHERE TO FIND IT</b><p>{unlockInfo.where}</p></div>
            </section></div>}
            <footer className="hub-footer"><span>Equipped: {Object.values(loadout.equippedItems).join(' · ') || 'Starter gear'} · {loadout.deployedHeroIds.length} support heroes</span>
              {running && paused ? <button onClick={() => { setHubOpen(false); setPaused(false) }}><Play size={14}/> RESUME BATTLE</button> : ended === 'survived' ? <button onClick={() => startRun(true)}>DEPLOY TO LEVEL {level + 1} <Crosshair size={15}/></button> : <button onClick={() => { setHubOpen(false); setPaused(false) }}>RETURN TO BATTLEFIELD</button>}
            </footer>
          </div>
        </section>}

        {quizOpen && <section className="survival-learning survival-learning-modal" role="dialog" aria-modal="true" aria-labelledby="survival-challenge-title">
          <div className="challenge-card">
            <div className="challenge-heading"><div><span className="survival-eyebrow">CORE ARABIC PROGRESSION</span><h2 id="survival-challenge-title">Arabic field challenge</h2></div><button className="challenge-close" onClick={() => setQuizOpen(false)} aria-label="Close challenge">×</button></div>
            {challengeAvailable ? <>
              <div className="challenge-meta"><span>{challenge.skill}</span><span>{learningProgress.seenChallengeIds.length.toLocaleString()} / {survivalChallenges.length.toLocaleString()} questions explored</span></div>
              <div className="challenge-prompt"><h3>{challenge.prompt}</h3>{hintVisible && <p className="challenge-hint">{challenge.hint}</p>}</div>
              <div className="challenge-tools"><button onClick={() => speakArabic(challenge.audio || '')}><Volume2 size={16}/> Listen</button><button onClick={() => setHintVisible(value => !value)}>{hintVisible ? 'Hide hint' : 'Need a hint?'}</button></div>
              <div className="challenge-options">{challenge.options.map(option => <button key={option} disabled={answered} onClick={() => answer(option)} lang={/[\\u0600-\\u06FF]/.test(option) ? 'ar' : 'en'} style={{ fontFamily: /[\\u0600-\\u06FF]/.test(option) ? arabicFont : undefined }}>{option}</button>)}</div>
              {feedback && <p className={`challenge-feedback ${feedback.startsWith('Correct') ? 'is-correct' : 'is-incorrect'}`} aria-live="polite">{feedback}</p>}
              {answered && <button className="next-challenge" onClick={nextChallenge}>NEXT QUESTION</button>}
              {!answered && <button className="next-challenge" onClick={nextChallenge}>SKIP · KEEP PLAYING</button>}
            </> : <div className="challenge-empty"><span>✦</span><h3>You have explored every available question.</h3><p>No review is due yet. New questions and scheduled reviews unlock your next equipment, heroes and rooms. We will not repeat a question before its review interval.</p></div>}
          </div>
        </section>}

        <section className="survival-progress"><div className="progress-heading"><div><span className="challenge-tag">YOUR LEARNING RECORD</span><strong>Progress saved on this device · mastery requires successful spaced recall</strong></div><span className="progress-due">{dueReviews} reviews due</span></div><div className="progress-metrics"><span><b>{learningProgress.uniqueCorrectChallengeIds.length}</b> distinct questions credited</span><span><b>{learningProgress.masteredChallengeIds.length}</b> spaced mastered</span><span><b>{learningProgress.totalCorrect}/{learningProgress.totalAttempts}</b> correct answers</span><span><b>{overallAccuracy}%</b> answer accuracy</span><span><b>{learningProgress.survivedRuns}/{learningProgress.completedRuns}</b> runs survived</span><span><b>{learningProgress.learningPoints}</b> learning points</span><span><b>{learningProgress.bestLevel}</b> best level</span></div><div className="progress-skills">{(['VOCABULARY','SARF','NAHW','COMMUNICATION'] as const).map(skill => { const stats = learningProgress.skills[skill]; const rate = stats.attempts ? Math.round(stats.correct / stats.attempts * 100) : 0; return <div key={skill}><span>{skill}</span><b>{stats.correct}/{stats.attempts}</b><i><em style={{ width: `${rate}%` }}/></i></div> })}</div><small>Credited = first correct answer. Mastered = answered correctly again after the scheduled review becomes due. {learningProgress.uniqueCorrectChallengeIds.length - learningProgress.masteredChallengeIds.length} credited questions are not mastered yet.</small></section>
        <div className="survival-footer"><span>ARABIC SURVIVAL · ARABICMASTERY</span><a href="#/">Return to learning path</a></div>
      </section>
    </main>
  )
}
