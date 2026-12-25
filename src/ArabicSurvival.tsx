import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowLeft as Left, ArrowRight, Heart, Users, Crosshair, Volume2, RotateCcw, Zap, Mic2, ChevronDown, Gift } from 'lucide-react'
import './arabic-survival.css'
import { AllySprite, EnemySprite, GuardianSprite, HeroSprite, PickupSprite, ShellSprite } from './arabic-survival-art'
import { countDueReviews, readSurvivalProgress, recordSurvivalAnswer, recordSurvivalRun, saveSurvivalProgress, type SurvivalProgress } from './arabic-survival-progress'

type Skill = 'VOCABULARY' | 'SARF' | 'NAHW' | 'COMMUNICATION'
type Challenge = { skill: Skill; prompt: string; hint: string; answer: string; options: string[]; explanation: string; audio?: string }
type PickupKind = 'soldiers' | 'ammo' | 'weapon' | 'health'
type Pickup = { id: number; lane: number; y: number; kind: PickupKind }
type Enemy = { id: number; lane: number; y: number; hp: number; maxHp: number; dying?: number }
type Projectile = { id: number; lane: number; y: number; damage: number; owner: 'player' | 'enemy' }

const challenges: Challenge[] = [
  { skill: 'VOCABULARY', prompt: 'What does كِتَابٌ mean?', audio: 'كِتَابٌ', hint: 'Something you read.', answer: 'A book', options: ['A house', 'A book', 'A door'], explanation: 'كِتَابٌ means “a book”.' },
  { skill: 'VOCABULARY', prompt: 'Choose the Arabic word for “water”.', audio: 'مَاءٌ', hint: 'You drink it.', answer: 'مَاءٌ', options: ['مَاءٌ', 'بَابٌ', 'قَلَمٌ'], explanation: 'مَاءٌ means “water”.' },
  { skill: 'COMMUNICATION', prompt: 'Someone says السَّلَامُ عَلَيْكُمْ. How do you reply?', audio: 'السَّلَامُ عَلَيْكُمْ', hint: 'Return the greeting.', answer: 'وَعَلَيْكُمُ السَّلَامُ', options: ['صَبَاحُ الْخَيْرِ', 'وَعَلَيْكُمُ السَّلَامُ', 'مَعَ السَّلَامَةِ'], explanation: 'وَعَلَيْكُمُ السَّلَامُ is the conventional reply.' },
  { skill: 'SARF', prompt: 'Complete: هُوَ ___ الدَّرْسَ (He writes the lesson).', audio: 'هُوَ يَكْتُبُ الدَّرْسَ', hint: 'Third-person masculine singular, present tense.', answer: 'يَكْتُبُ', options: ['أَكْتُبُ', 'تَكْتُبُ', 'يَكْتُبُ'], explanation: 'يَكْتُبُ is the third-person masculine singular المضارع form.' },
  { skill: 'VOCABULARY', prompt: 'What does مَدْرَسَةٌ mean?', audio: 'مَدْرَسَةٌ', hint: 'A place where students learn.', answer: 'A school', options: ['A school', 'A mosque', 'A market'], explanation: 'مَدْرَسَةٌ means “a school”.' },
  { skill: 'NAHW', prompt: 'In جَاءَ الطَّالِبُ, which word is the فَاعِلُ?', audio: 'جَاءَ الطَّالِبُ', hint: 'Who performed the action?', answer: 'الطَّالِبُ', options: ['جَاءَ', 'الطَّالِبُ', 'Neither'], explanation: 'الطَّالِبُ is the فَاعِلُ and is مَرْفُوعٌ.' },
  { skill: 'SARF', prompt: 'What is the مَاضِي form matching يَذْهَبُ?', audio: 'ذَهَبَ، يَذْهَبُ', hint: 'He went.', answer: 'ذَهَبَ', options: ['ذَهَبَ', 'اِذْهَبْ', 'يَذْهَبُ'], explanation: 'ذَهَبَ is the past-tense form; يَذْهَبُ is the present tense.' },
  { skill: 'NAHW', prompt: 'Choose the correct completion: الْكِتَابُ ___', audio: 'الْكِتَابُ جَدِيدٌ', hint: 'The book is new.', answer: 'جَدِيدٌ', options: ['جَدِيدٌ', 'جَدِيدًا', 'جَدِيدٍ'], explanation: 'جَدِيدٌ is the nominative predicate (خَبَرٌ) in this nominal sentence.' },
  { skill: 'COMMUNICATION', prompt: 'How do you say “I do not understand”?', audio: 'لَا أَفْهَمُ', hint: 'Start with لَا.', answer: 'لَا أَفْهَمُ', options: ['لَا أَفْهَمُ', 'أَنَا أَفْهَمُ', 'هَلْ تَفْهَمُ؟'], explanation: 'لَا أَفْهَمُ means “I do not understand”.' },
  { skill: 'SARF', prompt: 'Choose the imperative of كَتَبَ (to write).', audio: 'كَتَبَ، يَكْتُبُ، اُكْتُبْ', hint: 'The command is: write!', answer: 'اُكْتُبْ', options: ['كَتَبَ', 'يَكْتُبُ', 'اُكْتُبْ'], explanation: 'اُكْتُبْ is the imperative (فِعْلُ الْأَمْرِ) of كَتَبَ.' },
  { skill: 'NAHW', prompt: 'In قَرَأَ عَلِيٌّ كِتَابًا, what is كِتَابًا?', audio: 'قَرَأَ عَلِيٌّ كِتَابًا', hint: 'What was read?', answer: 'مَفْعُولٌ بِهِ', options: ['فَاعِلٌ', 'مَفْعُولٌ بِهِ', 'مُبْتَدَأٌ'], explanation: 'كِتَابًا is the direct object (مَفْعُولٌ بِهِ), so it is مَنْصُوبٌ.' },
  { skill: 'VOCABULARY', prompt: 'What does مَكْتَبَةٌ mean?', audio: 'مَكْتَبَةٌ', hint: 'A place with books.', answer: 'A library', options: ['A library', 'A kitchen', 'A garden'], explanation: 'مَكْتَبَةٌ means “a library”.' },
]

const arabicFont = '"UthmanicHafs","KFGQPC Uthman Taha Naskh","Amiri Quran","Scheherazade New","Traditional Arabic",serif'
const formatTime = (seconds: number) => `${Math.floor(seconds / 60).toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`
const pickupInfo: Record<PickupKind, { icon: string; label: string }> = {
  soldiers: { icon: '✚', label: '+2 SOLDIERS' },
  ammo: { icon: '▰', label: '+12 AMMO' },
  weapon: { icon: '⚡', label: 'FIREPOWER' },
  health: { icon: '♥', label: '+15 HEALTH' },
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
  const [level, setLevel] = useState(1)
  const [elapsed, setElapsed] = useState(0)
  const [timeLeft, setTimeLeft] = useState(75)
  const [health, setHealth] = useState(100)
  const [ammo, setAmmo] = useState(24)
  const [soldiers, setSoldiers] = useState(1)
  const [weaponLevel, setWeaponLevel] = useState(1)
  const [shellHp, setShellHp] = useState(8)
  const [monsterReleased, setMonsterReleased] = useState(false)
  const [score, setScore] = useState(0)
  const [lane, setLane] = useState(1)
  const [pickups, setPickups] = useState<Pickup[]>([])
  const [enemies, setEnemies] = useState<Enemy[]>([])
  const [projectiles, setProjectiles] = useState<Projectile[]>([])
  const [pickupNotice, setPickupNotice] = useState('')
  const [quizOpen, setQuizOpen] = useState(false)
  const [challengeIndex, setChallengeIndex] = useState(0)
  const [answeredChallenges, setAnsweredChallenges] = useState<number[]>([])
  const [feedback, setFeedback] = useState('')
  const [hintVisible, setHintVisible] = useState(false)
  const [ended, setEnded] = useState<'survived' | 'defeated' | null>(null)
  const [learningProgress, setLearningProgress] = useState<SurvivalProgress>(readSurvivalProgress)
  const [modelPlayed, setModelPlayed] = useState(false)
  const [saidIt, setSaidIt] = useState(false)
  const runRecordedRef = useRef(false)
  const tickRef = useRef(0)
  const laneRef = useRef(lane)
  const pickupsRef = useRef(pickups)
  const enemiesRef = useRef<Enemy[]>([])
  const projectilesRef = useRef<Projectile[]>([])
  const ammoRef = useRef(ammo)
  const shellRef = useRef(shellHp)
  const releasedRef = useRef(monsterReleased)
  const soldiersRef = useRef(soldiers)
  const weaponRef = useRef(weaponLevel)
  laneRef.current = lane
  pickupsRef.current = pickups
  enemiesRef.current = enemies
  projectilesRef.current = projectiles
  ammoRef.current = ammo
  shellRef.current = shellHp
  releasedRef.current = monsterReleased
  soldiersRef.current = soldiers
  weaponRef.current = weaponLevel

  const challenge = challenges[challengeIndex % challenges.length]
  const answered = answeredChallenges.includes(challengeIndex)
  const overallAccuracy = learningProgress.totalAttempts ? Math.round(learningProgress.totalCorrect / learningProgress.totalAttempts * 100) : 0
  const dueReviews = countDueReviews(learningProgress)
  const statusLine = useMemo(() => {
    if (!running && !ended) return 'Choose a lane and collect supplies. The squad fires automatically.'
    if (ended === 'survived') return 'The timer is clear. Your squad survived this level.'
    if (ended === 'defeated') return 'Your health reached zero. Regroup and try again.'
    if (monsterReleased) return 'Guardian released! It is fighting automatically beside your squad.'
    return 'Dodge between lanes, collect supplies and keep moving forward.'
  }, [running, ended, monsterReleased])

  function movePlayer(direction: -1 | 1) {
    if (!running) return
    setLane(current => Math.max(0, Math.min(2, current + direction)))
  }

  useEffect(() => {
    if (!running) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      const target = event.target as HTMLElement | null
      if (target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable) return
      event.preventDefault()
      setLane(current => Math.max(0, Math.min(2, current + (event.key === 'ArrowLeft' ? -1 : 1))))
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [running])

  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => {
      tickRef.current += 1
      const tick = tickRef.current
      if (tick % 7 === 0) { setElapsed(value => value + 1); setTimeLeft(value => Math.max(0, value - 1)) }
      let nextEnemies: Enemy[] = enemiesRef.current.map(enemy => ({ ...enemy, y: enemy.y + (enemy.dying ? 0 : 0.62 + level * 0.025), dying: enemy.dying ? enemy.dying - 1 : undefined }))
      let nextProjectiles: Projectile[] = projectilesRef.current.map(shot => ({ ...shot, y: shot.y + (shot.owner === 'player' ? -7.5 : 4.2) }))
      let nextPickups = pickupsRef.current
      if (tick % 12 === 1) { const hp = 1 + Math.floor((level - 1) / 2); nextEnemies = [...nextEnemies, { id: tick, lane: Math.floor(Math.random() * 3), y: 18, hp, maxHp: hp }] }
      if (tick % 3 === 0 && ammoRef.current > 0) {
        const volleySize = Math.min(3, 1 + Math.floor(Math.max(0, soldiersRef.current - 1) / 3) + Math.floor((weaponRef.current - 1) / 2))
        const damage = weaponRef.current + Math.floor(soldiersRef.current / 4)
        nextProjectiles = [...nextProjectiles, ...Array.from({ length: volleySize }, (_, index) => ({ id: tick * 10 + index, lane: laneRef.current, y: 77, damage, owner: 'player' as const }))]
        ammoRef.current = Math.max(0, ammoRef.current - 1); setAmmo(ammoRef.current)
      }
      if (releasedRef.current && tick % 8 === 0) { const target = nextEnemies.find(enemy => !enemy.dying); if (target) nextProjectiles = [...nextProjectiles, { id: tick * 100, lane: target.lane, y: 77, damage: 4 + weaponRef.current, owner: 'player' }] }
      const shooter = nextEnemies.find(enemy => !enemy.dying && tick % 24 === enemy.id % 24)
      if (shooter) nextProjectiles = [...nextProjectiles, { id: tick * 1000 + shooter.id, lane: shooter.lane, y: shooter.y + 5, damage: 7 + level, owner: 'enemy' }]
      let shellDamage = 0
      const consumedShots = new Set<number>()
      const damagedEnemies = new Map<number, number>()
      nextProjectiles.forEach(shot => {
        if (shot.owner !== 'player') return
        const target = nextEnemies.find(enemy => !enemy.dying && enemy.lane === shot.lane && Math.abs(enemy.y - shot.y) < 8 && !consumedShots.has(shot.id))
        if (target) { consumedShots.add(shot.id); damagedEnemies.set(target.id, (damagedEnemies.get(target.id) || 0) + shot.damage) }
        else if (tick >= 105 && !releasedRef.current && shot.lane === 1 && Math.abs(shot.y - 53) < 8) { consumedShots.add(shot.id); shellDamage += shot.damage }
      })
      let kills = 0
      nextEnemies = nextEnemies.map(enemy => { const damage = damagedEnemies.get(enemy.id) || 0; if (!damage || enemy.dying) return enemy; const hp = enemy.hp - damage; if (hp <= 0) { kills += 1; return { ...enemy, hp: 0, dying: 4 } } return { ...enemy, hp } }).filter(enemy => !enemy.dying || enemy.dying > 0)
      if (kills) setScore(value => value + kills * (35 + level * 5))
      if (shellDamage && shellRef.current > 0) { shellRef.current = Math.max(0, shellRef.current - shellDamage); setShellHp(shellRef.current); if (shellRef.current === 0 && !releasedRef.current) { releasedRef.current = true; setMonsterReleased(true); setPickupNotice('GUARDIAN FREED · ALLY JOINED'); setScore(value => value + 250) } }
      const hits = nextProjectiles.filter(shot => shot.owner === 'enemy' && shot.lane === laneRef.current && shot.y >= 75 && shot.y <= 84)
      let remainingProjectiles = nextProjectiles.filter(shot => !consumedShots.has(shot.id) && shot.y > -5 && shot.y < 90 && !hits.includes(shot))
      if (hits.length) setHealth(value => Math.max(0, value - hits.reduce((sum, shot) => sum + shot.damage, 0)))
      const breached = nextEnemies.filter(enemy => !enemy.dying && enemy.y >= 78)
      if (breached.length) { setHealth(value => Math.max(0, value - breached.filter(enemy => enemy.lane === laneRef.current).length * (10 + level))); nextEnemies = nextEnemies.filter(enemy => enemy.y < 84) }
      enemiesRef.current = nextEnemies; projectilesRef.current = remainingProjectiles; setEnemies(nextEnemies); setProjectiles(remainingProjectiles)
      if (tick % 18 === 1) { const kinds: PickupKind[] = ['soldiers', 'ammo', 'weapon', 'health']; nextPickups = [...nextPickups, { id: tick + 100000, lane: Math.floor(Math.random() * 3), y: 18, kind: kinds[Math.floor(tick / 18) % kinds.length] }] }
      const moved = nextPickups.map(item => ({ ...item, y: item.y + 2.2 }))
      const collected = moved.filter(item => item.y >= 72 && item.y <= 84 && item.lane === laneRef.current)
      const collectedIds = new Set(collected.map(item => item.id))
      const remainingPickups = moved.filter(item => item.y < 92 && !collectedIds.has(item.id))
      pickupsRef.current = remainingPickups; setPickups(remainingPickups)
      collected.forEach(item => {
        if (item.kind === 'soldiers') { setSoldiers(value => { soldiersRef.current = value + 2; return soldiersRef.current }); setScore(value => value + 25); setPickupNotice('+2 SOLDIERS RECRUITED') }
        if (item.kind === 'ammo') { ammoRef.current += 12; setAmmo(ammoRef.current); setScore(value => value + 15); setPickupNotice('+12 AMMUNITION') }
        if (item.kind === 'weapon') { setWeaponLevel(value => { weaponRef.current = Math.min(5, value + 1); return weaponRef.current }); setScore(value => value + 40); setPickupNotice('FIREPOWER UPGRADED') }
        if (item.kind === 'health') { setHealth(value => Math.min(100, value + 15)); setScore(value => value + 20); setPickupNotice('HEALTH RESTORED') }
      })
      if (tick % 42 === 0) setPickupNotice('')
      if (tick % 7 === 0 && ammoRef.current === 0) setPickupNotice('OUT OF AMMO · COLLECT SUPPLIES')
    }, 150)
    return () => window.clearInterval(timer)
  }, [running, level])

  useEffect(() => {
    if (!ended || runRecordedRef.current) return
    runRecordedRef.current = true
    const updated = recordSurvivalRun(learningProgress, ended === 'survived', level)
    setLearningProgress(updated)
    saveSurvivalProgress(updated)
  }, [ended, level, learningProgress])

  useEffect(() => {
    if (!running) return
    if (timeLeft <= 0) { setRunning(false); setEnded('survived') }
    else if (health <= 0) { setRunning(false); setEnded('defeated') }
  }, [timeLeft, health, running])

  function startRun(advanceLevel = false) {
    if (advanceLevel) setLevel(value => value + 1)
    runRecordedRef.current = false
    tickRef.current = 0
    laneRef.current = 1
    pickupsRef.current = []
    enemiesRef.current = []
    projectilesRef.current = []
    ammoRef.current = 24
    shellRef.current = 8
    releasedRef.current = false
    soldiersRef.current = 1
    weaponRef.current = 1
    setRunning(true); setElapsed(0); setTimeLeft(75); setHealth(100); setAmmo(24); setSoldiers(1)
    setWeaponLevel(1); setShellHp(8); setMonsterReleased(false); setScore(0); setLane(1); setPickups([]); setEnemies([]); setProjectiles([])
    setPickupNotice(''); setQuizOpen(false); setAnsweredChallenges([]); setChallengeIndex(0); setFeedback(''); setEnded(null)
    setHintVisible(false); setModelPlayed(false); setSaidIt(false)
  }

  function answer(option: string) {
    if (!running || answered) return
    const isCorrect = option === challenge.answer
    const updated = recordSurvivalAnswer(learningProgress, challengeIndex, challenge.skill, isCorrect)
    setLearningProgress(updated); saveSurvivalProgress(updated)
    setAnsweredChallenges(current => [...current, challengeIndex])
    if (isCorrect) {
      setSoldiers(value => value + 3)
      setAmmo(value => value + 15)
      ammoRef.current += 15
      setWeaponLevel(value => { weaponRef.current = Math.min(5, value + 1); return weaponRef.current })
      setScore(value => value + 150)
      setFeedback(`Correct! ${challenge.explanation} Bonus: +3 soldiers, +15 ammo and a firepower upgrade.`)
    } else {
      setFeedback(`No reward this time. ${challenge.explanation} The battle continues — no penalty.`)
    }
    setHintVisible(false)
  }

  function nextChallenge() {
    setChallengeIndex(value => (value + 1) % challenges.length)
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
          <p>Portrait survival action. Move left and right to collect supplies. Your squad fires automatically.</p>
        </div>

        <div className="survival-hud">
          <div><span><Heart size={14}/> HEALTH</span><strong>{health}%</strong><i><b style={{ width: `${health}%` }}/></i></div>
          <div><span><Users size={14}/> ALLIES</span><strong>{soldiers}</strong><small>fighters</small></div>
          <div><span><Zap size={14}/> AMMO</span><strong>{ammo}</strong><small>rounds</small></div>
          <div><span><Crosshair size={14}/> POWER</span><strong>{weaponLevel}</strong><small>level</small></div>
        </div>

        <div className="game-layout">
          <section className={`battlefield ${running ? 'battlefield-live' : ''} ${ended ? 'battlefield-ended' : ''}`} aria-label="Portrait survival battlefield">
            <div className="battle-sky"><span className="moon-glow"/><span className="battle-stars">✦ · ✧ · ✦</span></div>
            <div className="battle-horizon"/>
            <div className="battle-lanes"><i/><i/><i/></div>
            <div className="battle-status"><span className="live-dot"/>{running ? 'LIVE COMBAT' : ended ? 'RUN COMPLETE' : 'READY'}<small>{statusLine}</small></div>
            {enemies.map(enemy => <div key={enemy.id} className={"battle-enemy-unit " + (enemy.dying ? "enemy-dying" : "")} style={{ left: (enemy.lane * 33.333 + 16.666) + "%", top: enemy.y + "%" }}><EnemySprite/><i className="enemy-health"><b style={{ width: Math.max(0, enemy.hp / enemy.maxHp * 100) + "%" }}/></i></div>)}
            {projectiles.map(shot => <i key={shot.id} className={"combat-projectile " + (shot.owner === "enemy" ? "enemy-projectile" : "player-projectile")} style={{ left: (shot.lane * 33.333 + 16.666) + "%", top: shot.y + "%" }} />)}
            {pickups.map(item => <div key={item.id} className={`battle-pickup pickup-${item.kind}`} style={{ left: `${item.lane * 33.333 + 16.666}%`, top: `${item.y}%` }}><b><PickupSprite kind={item.kind}/></b><small>{pickupInfo[item.kind].label}</small></div>)}
            {elapsed >= 15 && <div className={`monster-shell ${monsterReleased ? 'monster-free' : ''}`}>{monsterReleased ? <><GuardianSprite/><small>GUARDIAN ALLY</small></> : <><ShellSprite/><small>SEALED GUARDIAN · {shellHp}/8</small></>}</div>}
            <div className="battle-player-lane" style={{ left: `${lane * 33.333 + 16.666}%` }}>
              <div className="player-shots"><i/><i/><i/></div>
              <div className="battle-hero"><HeroSprite/><small>YOU</small></div>
              <div className="battle-allies">{Array.from({ length: Math.min(soldiers, 5) }, (_, index) => <AllySprite key={index}/>)}</div>
            </div>
            {pickupNotice && <div className="pickup-notice" aria-live="polite">{pickupNotice}</div>}
            <div className="battle-level"><span>LEVEL {String(level).padStart(2, '0')}</span><b>{formatTime(timeLeft)}</b></div>
            {!running && !ended && <div className="battle-overlay"><div className="overlay-card"><span className="overlay-icon">⚔️</span><strong>Ready to deploy?</strong><p>Use ← and → to switch lanes. Collect soldiers, ammunition, firepower and health. Shooting is automatic. Arabic challenges are optional bonus rewards.</p><button onClick={() => startRun()}>START RUN <Crosshair size={15}/></button></div></div>}
            {ended && <div className="battle-overlay"><div className="overlay-card"><span className="overlay-icon">{ended === 'survived' ? '🏆' : '🛡️'}</span><strong>{ended === 'survived' ? `Level ${level} survived!` : 'Your run has ended'}</strong><p>{ended === 'survived' ? 'You survived the full timer. Your next level is ready.' : 'Regroup and try another run.'}</p><div className="run-result"><span>Score <b>{score}</b></span><span>Allies <b>{soldiers}</b></span><span>Power <b>{weaponLevel}</b></span></div><button onClick={() => startRun(ended === 'survived')}>{ended === 'survived' ? <><Crosshair size={15}/> NEXT LEVEL</> : <><RotateCcw size={15}/> TRY AGAIN</>}</button></div></div>}
          </section>
          <aside className="game-side">
            <div className="control-card"><span className="challenge-tag">MOVEMENT</span><strong>Choose your lane</strong><p>Keyboard: ← / →</p><div className="lane-controls"><button aria-label="Move left" disabled={!running || lane === 0} onClick={() => movePlayer(-1)}><Left size={22}/></button><button aria-label="Move right" disabled={!running || lane === 2} onClick={() => movePlayer(1)}><ArrowRight size={22}/></button></div><small>On mobile, use these buttons.</small></div>
            <div className="control-card"><span className="challenge-tag">BATTLE RULES</span><strong>Automatic combat</strong><ul><li>Your squad fires continuously.</li><li>Collect supplies by entering their lane.</li><li>More soldiers and weapon power increase damage.</li><li>Free the sealed guardian to gain an ally.</li></ul></div>
            <div className="control-card bonus-card"><span className="challenge-tag"><Gift size={12}/> OPTIONAL LEARNING</span><strong>Arabic bonus challenge</strong><p>Answer whenever you like. Correct answers grant extra resources. Skip it and keep playing normally.</p><button className="bonus-open" onClick={() => setQuizOpen(value => !value)}>{quizOpen ? 'CLOSE CHALLENGE' : 'OPEN BONUS CHALLENGE'} <ChevronDown size={14}/></button></div>
            {quizOpen && <section className="survival-learning">
          <div className="challenge-heading"><div><span className="survival-eyebrow">OPTIONAL · NEVER REQUIRED</span><h2>Earn an Arabic bonus</h2></div><span className="challenge-count">{challenge.skill}</span></div>
          <div className="challenge-card">
            <div className="challenge-prompt"><h3>{challenge.prompt}</h3>{hintVisible && <p className="challenge-hint">{challenge.hint}</p>}</div>
            <div className="challenge-tools"><button onClick={() => speakArabic(challenge.audio || '')}><Volume2 size={14}/> Listen</button><button onClick={() => setHintVisible(value => !value)}>{hintVisible ? 'Hide hint' : 'Need a hint?'}</button></div>
            <div className="challenge-options">{challenge.options.map(option => <button key={option} disabled={!running || answered} onClick={() => answer(option)} lang={/[\u0600-\u06FF]/.test(option) ? 'ar' : 'en'} style={{ fontFamily: /[\u0600-\u06FF]/.test(option) ? arabicFont : undefined }}>{option}</button>)}</div>
            {feedback && <p className={`challenge-feedback ${feedback.startsWith('Correct') ? 'is-correct' : 'is-incorrect'}`} aria-live="polite">{feedback}</p>}
            {answered && <button className="next-challenge" onClick={nextChallenge}>NEXT OPTIONAL CHALLENGE</button>}
            {!answered && <button className="next-challenge" onClick={nextChallenge}>SKIP · KEEP PLAYING</button>}
          </div>
        </section>}
          </aside>
        </div>



        <section className="speaking-practice"><div><span className="challenge-tag"><Mic2 size={12}/> OPTIONAL SPEAKING PRACTICE</span><strong>Say this aloud</strong><p lang="ar" dir="rtl">أَنَا أَتَعَلَّمُ اللُّغَةَ الْعَرَبِيَّةَ.</p><small>Self-practice only; no automated pronunciation score.</small></div><button onClick={() => { speakArabic('أَنَا أَتَعَلَّمُ اللُّغَةَ الْعَرَبِيَّةَ.'); setModelPlayed(true) }}><Volume2 size={15}/> {modelPlayed ? 'Listen again' : 'Hear model'}</button><button className={saidIt ? 'practice-done' : ''} onClick={() => setSaidIt(value => !value)}>{saidIt ? 'Practised ✓' : 'I said it'}</button></section>

        <section className="survival-progress"><div className="progress-heading"><div><span className="challenge-tag">YOUR LEARNING RECORD</span><strong>Progress saved on this device</strong></div><span className="progress-due">{dueReviews} reviews due</span></div><div className="progress-metrics"><span><b>{learningProgress.totalCorrect}/{learningProgress.totalAttempts}</b> correct answers</span><span><b>{overallAccuracy}%</b> answer accuracy</span><span><b>{learningProgress.survivedRuns}/{learningProgress.completedRuns}</b> runs survived</span><span><b>{learningProgress.bestLevel}</b> best level</span></div><div className="progress-skills">{(['VOCABULARY','SARF','NAHW','COMMUNICATION'] as const).map(skill => { const stats = learningProgress.skills[skill]; const rate = stats.attempts ? Math.round(stats.correct / stats.attempts * 100) : 0; return <div key={skill}><span>{skill}</span><b>{stats.correct}/{stats.attempts}</b><i><em style={{ width: `${rate}%` }}/></i></div> })}</div><small>Practice records, not a certified proficiency assessment.</small></section>
        <div className="survival-disclaimer">Arabic quizzes and speaking practice are optional. The game can be completed entirely through movement and survival gameplay.</div>
        <div className="survival-footer"><span>ARABIC SURVIVAL · ARABICMASTERY</span><a href="#/">Return to learning path</a></div>
      </section>
    </main>
  )
}
