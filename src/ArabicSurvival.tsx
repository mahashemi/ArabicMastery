import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, Heart, Users, Crosshair, Timer, Volume2, RotateCcw, Zap, Trophy, Mic2 } from 'lucide-react'
import './arabic-survival.css'
import { countDueReviews, readSurvivalProgress, recordSurvivalAnswer, recordSurvivalRun, saveSurvivalProgress, type SurvivalProgress } from './arabic-survival-progress'

type Skill = 'VOCABULARY' | 'SARF' | 'NAHW' | 'COMMUNICATION'
type Challenge = {
  skill: Skill
  prompt: string
  hint: string
  answer: string
  options: string[]
  explanation: string
  audio?: string
}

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
  const [ammo, setAmmo] = useState(18)
  const [soldiers, setSoldiers] = useState(1)
  const [weaponLevel, setWeaponLevel] = useState(1)
  const [shellHp, setShellHp] = useState(8)
  const [monsterReleased, setMonsterReleased] = useState(false)
  const [score, setScore] = useState(0)
  const [answeredQuestion, setAnsweredQuestion] = useState(-1)
  const [feedback, setFeedback] = useState('')
  const [ended, setEnded] = useState<'survived' | 'defeated' | null>(null)
  const [hintVisible, setHintVisible] = useState(false)
  const [modelPlayed, setModelPlayed] = useState(false)
  const [saidIt, setSaidIt] = useState(false)
  const [learningProgress, setLearningProgress] = useState<SurvivalProgress>(readSurvivalProgress)
  const runRecordedRef = useRef(false)
  const tickRef = useRef(0)
  const ammoRef = useRef(ammo)
  const shellRef = useRef(shellHp)
  const releasedRef = useRef(monsterReleased)
  const soldiersRef = useRef(soldiers)
  const weaponLevelRef = useRef(weaponLevel)
  ammoRef.current = ammo
  shellRef.current = shellHp
  releasedRef.current = monsterReleased
  soldiersRef.current = soldiers
  weaponLevelRef.current = weaponLevel

  const questionNumber = Math.floor(elapsed / 8)
  const dueChallengeId = Object.entries(learningProgress.challenges)
    .filter(([id, item]) => Number(id) >= 0 && Number(id) < challenges.length && item.nextReviewAt <= Date.now())
    .sort((a, b) => a[1].nextReviewAt - b[1].nextReviewAt)[0]?.[0]
  const challengeIndex = dueChallengeId === undefined ? questionNumber % challenges.length : Number(dueChallengeId)
  const challenge = challenges[challengeIndex]
  const answered = answeredQuestion === questionNumber
  const overallAccuracy = learningProgress.totalAttempts ? Math.round(learningProgress.totalCorrect / learningProgress.totalAttempts * 100) : 0
  const dueReviews = countDueReviews(learningProgress)
  const statusLine = useMemo(() => {
    if (!running && !ended) return 'Your squad is ready. Start the run when you are ready.'
    if (ended === 'survived') return 'The timer is clear. Your squad survived this level.'
    if (ended === 'defeated') return 'Your health reached zero. Regroup and try again.'
    if (monsterReleased) return 'Guardian released! It is fighting automatically beside your squad.'
    if (elapsed >= 18) return 'Keep firing at the sealed guardian. Your squad attacks continuously.'
    return 'Keep answering. Your fighters advance and attack automatically.'
  }, [running, ended, monsterReleased, elapsed])

  useEffect(() => {
    setFeedback('')
    setHintVisible(false)
  }, [questionNumber])

  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => {
      tickRef.current += 1
      const tick = tickRef.current
      setElapsed(value => value + 1)
      setTimeLeft(value => Math.max(0, value - 1))

      // The squad fires continuously. Ammunition is consumed by automatic fire.
      if (ammoRef.current > 0) {
        ammoRef.current = Math.max(0, ammoRef.current - 1)
        setAmmo(ammoRef.current)
        if (tick >= 18 && shellRef.current > 0) {
          shellRef.current = Math.max(0, shellRef.current - Math.max(1, Math.floor((soldiersRef.current + weaponLevelRef.current) / 4)))
          setShellHp(shellRef.current)
          if (shellRef.current === 0 && !releasedRef.current) {
            releasedRef.current = true
            setMonsterReleased(true)
          }
        }
      }

      // Enemies reach the squad periodically; the released guardian reduces damage.
      if (tick % 9 === 0) setHealth(value => Math.max(0, value - (releasedRef.current ? 3 : 14 + (level - 1) * 2)))
      // Running through the battlefield automatically collects visible reinforcements and upgrades.
      if (tick % 11 === 0) setSoldiers(value => value + 1)
      if (tick % 13 === 0) {
        ammoRef.current += 5
        setAmmo(ammoRef.current)
      }
      if (tick % 17 === 0) setWeaponLevel(value => Math.min(5, value + 1))
    }, 1000)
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
    if (timeLeft <= 0) {
      setRunning(false)
      setEnded('survived')
    } else if (health <= 0) {
      setRunning(false)
      setEnded('defeated')
    }
  }, [timeLeft, health, running])

  function startRun(advanceLevel = false) {
    if (advanceLevel) setLevel(value => value + 1)
    runRecordedRef.current = false
    tickRef.current = 0
    ammoRef.current = 18
    shellRef.current = 8
    releasedRef.current = false
    setRunning(true)
    setElapsed(0)
    setTimeLeft(75)
    setHealth(100)
    setAmmo(18)
    setSoldiers(1)
    setWeaponLevel(1)
    setShellHp(8)
    setMonsterReleased(false)
    setScore(0)
    setAnsweredQuestion(-1)
    setFeedback('')
    setEnded(null)
    setHintVisible(false)
    setModelPlayed(false)
    setSaidIt(false)
  }

  function answer(option: string) {
    if (!running || answered) return
    setAnsweredQuestion(questionNumber)
    const isCorrect = option === challenge.answer
    const updatedProgress = recordSurvivalAnswer(learningProgress, challengeIndex, challenge.skill, isCorrect)
    setLearningProgress(updatedProgress)
    saveSurvivalProgress(updatedProgress)
    if (isCorrect) {
      setSoldiers(value => value + 2)
      setAmmo(value => value + 8)
      setHealth(value => Math.min(100, value + 3))
      setScore(value => value + 100)
      setFeedback(`Correct! ${challenge.explanation} +2 reinforcements, +8 ammunition.`)
    } else {
      setHealth(value => Math.max(0, value - 6))
      setFeedback(`Not quite. ${challenge.explanation}`)
    }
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
          <h1>Build your army.<br/><em>Build your Arabic.</em></h1>
          <p>Nonstop combat. Real Arabic retrieval. Every correct answer makes your squad stronger.</p>
        </div>

        <div className="survival-hud">
          <div><span><Heart size={14}/> HEALTH</span><strong>{health}%</strong><i><b style={{ width: `${health}%` }}/></i></div>
          <div><span><Users size={14}/> ALLIES</span><strong>{soldiers}</strong><small>fighters</small></div>
          <div><span><Zap size={14}/> AMMO</span><strong>{ammo}</strong><small>rounds</small></div>
          <div><span><Timer size={14}/> TIME</span><strong>{formatTime(timeLeft)}</strong><small>remaining</small></div>
        </div>

        <section className={`battlefield ${running ? 'battlefield-live' : ''} ${ended ? 'battlefield-ended' : ''}`} aria-label="Continuous survival battle">
          <div className="battle-sky"><span className="moon-glow"/><span className="battle-stars">✦　·　✧　　 ✦　·　✧</span></div>
          <div className="battle-mountains"/>
          <div className="battle-ground"><span/><span/><span/><span/><span/><span/><span/></div>
          <div className="battle-status"><span className="live-dot"/>{running ? 'LIVE COMBAT' : ended ? 'RUN COMPLETE' : 'READY FOR DEPLOYMENT'}<small>{statusLine}</small></div>
          <div className="battle-hero"><div className="hero-aura"/><div className="hero-figure">🧙</div><small>YOU</small></div>
          <div className="battle-allies">{Array.from({ length: Math.min(soldiers, 8) }, (_, index) => <span key={index}>🛡️</span>)}</div>
          <div className="battle-projectiles"><i/><i/><i/><i/></div>
          <div className="battle-enemies">{Array.from({ length: 6 }, (_, index) => <span key={index} style={{ animationDelay: `${index * -1.15}s` }}>🧟</span>)}</div>
          {running && <div className="battle-pickups"><span>+1</span><span>● +5</span></div>}
          {elapsed >= 15 && <div className={`monster-shell ${monsterReleased ? 'monster-free' : ''}`}>
            {monsterReleased ? <><span className="monster-creature">🐉</span><small>GUARDIAN ALLY · ACTIVE</small></> : <><span>🥚</span><small>SEALED GUARDIAN <b>{shellHp}/8</b></small></>}
          </div>}
          {!running && !ended && <div className="battle-overlay"><div className="overlay-card"><span className="overlay-icon">⚔️</span><strong>Your first survival run</strong><p>Your squad advances and fires automatically. Collect reinforcements and upgrades, answer Arabic challenges, and survive the full timer.</p><button onClick={() => startRun()}>START SURVIVAL RUN <Crosshair size={15}/></button></div></div>}
          {ended && <div className="battle-overlay"><div className="overlay-card"><span className="overlay-icon">{ended === 'survived' ? '🏆' : '🛡️'}</span><strong>{ended === 'survived' ? `Level ${level} survived!` : 'Your run has ended'}</strong><p>{ended === 'survived' ? 'You survived the full timer. Your next level is ready.' : 'The enemy overwhelmed your squad. Review the words and try again.'}</p><div className="run-result"><span>Score <b>{score}</b></span><span>Allies <b>{soldiers}</b></span><span>Answers <b>{Math.round(score / 100)}</b></span></div><button onClick={() => startRun(ended === 'survived')}>{ended === 'survived' ? <><Crosshair size={15}/> NEXT LEVEL</> : <><RotateCcw size={15}/> TRY AGAIN</>}</button></div></div>}
        </section>

        <section className="survival-learning">
          <div className="challenge-heading"><div><span className="survival-eyebrow">LIVE LANGUAGE CHALLENGE</span><h2>Answer to reinforce your squad</h2></div><span className="challenge-count">CHALLENGE {questionNumber + 1}</span></div>
          <div className="challenge-card">
            <div className="challenge-prompt"><span className="challenge-tag">{challenge.skill} · RETRIEVAL</span><h3>{challenge.prompt}</h3>{hintVisible && <p className="challenge-hint">{challenge.hint}</p>}</div>
            <div className="challenge-tools"><button onClick={() => speakArabic(challenge.audio || 'اِسْمَعْ وَتَكَلَّمْ')}><Volume2 size={14}/> Listen</button><button onClick={() => setHintVisible(value => !value)}>{hintVisible ? 'Hide hint' : 'Need a hint?'}</button></div>
            <div className="challenge-options">
              {challenge.options.map(option => <button key={option} disabled={!running || answered} onClick={() => answer(option)} lang={/[\u0600-\u06FF]/.test(option) ? 'ar' : 'en'} style={{ fontFamily: /[\u0600-\u06FF]/.test(option) ? arabicFont : undefined }}>{option}</button>)}
            </div>
            {feedback && <p className={`challenge-feedback ${feedback.startsWith('Correct') ? 'is-correct' : 'is-incorrect'}`} aria-live="polite">{feedback}</p>}
            {answered && feedback.startsWith('Correct') && <span className="challenge-earned"><Trophy size={13}/> REINFORCEMENTS EARNED</span>}
          </div>
          <div className="speaking-practice"><div><span className="challenge-tag"><Mic2 size={12}/> SPEAKING PRACTICE</span><strong>Say this aloud before the next wave</strong><p lang="ar" dir="rtl">أَنَا أَتَعَلَّمُ اللُّغَةَ الْعَرَبِيَّةَ.</p><small>This is self-practice, not an automated pronunciation score.</small></div><button onClick={() => { speakArabic('أَنَا أَتَعَلَّمُ اللُّغَةَ الْعَرَبِيَّةَ.'); setModelPlayed(true) }}><Volume2 size={15}/> {modelPlayed ? 'Listen again' : 'Hear the model'}</button><button className={saidIt ? 'practice-done' : ''} onClick={() => setSaidIt(value => !value)}>{saidIt ? 'Practised ✓' : 'I said it'}</button></div>
          <section className="survival-progress">
            <div className="progress-heading"><div><span className="challenge-tag">YOUR LEARNING RECORD</span><strong>Progress saved on this device</strong></div><span className="progress-due">{dueReviews} reviews due</span></div>
            <div className="progress-metrics"><span><b>{learningProgress.totalCorrect}/{learningProgress.totalAttempts}</b> correct answers</span><span><b>{overallAccuracy}%</b> answer accuracy</span><span><b>{learningProgress.survivedRuns}/{learningProgress.completedRuns}</b> runs survived</span><span><b>{learningProgress.bestLevel}</b> best level</span></div>
            <div className="progress-skills">
              {(['VOCABULARY','SARF','NAHW','COMMUNICATION'] as const).map(skill => {
                const stats = learningProgress.skills[skill]
                const rate = stats.attempts ? Math.round(stats.correct / stats.attempts * 100) : 0
                return <div key={skill}><span>{skill}</span><b>{stats.correct}/{stats.attempts}</b><i><em style={{ width: `${rate}%` }}/></i></div>
              })}
            </div>
            <small>These are practice records, not a certified proficiency or mastery assessment.</small>
          </section>
        </section>

        <div className="survival-disclaimer">Audio uses your device's computer-generated Arabic voice when available. It is not a verified recording or a pronunciation assessment. The current game is an early learning prototype.</div>
        <div className="survival-footer"><span>ARABIC SURVIVAL · A GAME MODULE FOR ARABICMASTERY</span><a href="#/">Return to learning path</a></div>
      </section>
    </main>
  )
}
