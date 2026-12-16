import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, Heart, Users, Crosshair, Timer, Volume2, RotateCcw, Shield, Zap, Trophy } from 'lucide-react'
import './arabic-survival.css'

type Challenge = {
  prompt: string
  hint: string
  answer: string
  options: string[]
  explanation: string
  spoken?: string
}

const challenges: Challenge[] = [
  { prompt: 'What does كِتَابٌ mean?', hint: 'A familiar object you read.', answer: 'A book', options: ['A house', 'A book', 'A door'], explanation: 'كِتَابٌ means “a book”.' },
  { prompt: 'Which word means water?', hint: 'You drink it every day.', answer: 'مَاءٌ', options: ['مَاءٌ', 'بَابٌ', 'قَلَمٌ'], explanation: 'مَاءٌ means “water”.' },
  { prompt: 'What does بَيْتٌ mean?', hint: 'A place where a family lives.', answer: 'A house', options: ['A school', 'A house', 'A market'], explanation: 'بَيْتٌ means “a house”.' },
  { prompt: 'Choose the Arabic word for “to read”.', hint: 'The verb is قَرَأَ.', answer: 'قَرَأَ', options: ['كَتَبَ', 'ذَهَبَ', 'قَرَأَ'], explanation: 'قَرَأَ means “he read”.' },
  { prompt: 'What does طَالِبٌ mean?', hint: 'Someone who studies.', answer: 'A student', options: ['A teacher', 'A student', 'A friend'], explanation: 'طَالِبٌ means “a student”.' },
  { prompt: 'Complete: أَنَا ___ الْمَاءَ', hint: 'I drink water.', answer: 'أَشْرَبُ', options: ['أَكْتُبُ', 'أَشْرَبُ', 'أَذْهَبُ'], explanation: 'أَنَا أَشْرَبُ الْمَاءَ — I drink water.' },
  { prompt: 'Which word means “a teacher”?', hint: 'The person who teaches.', answer: 'مُعَلِّمٌ', options: ['مُعَلِّمٌ', 'مَسْجِدٌ', 'مِفْتَاحٌ'], explanation: 'مُعَلِّمٌ means “a teacher”.' },
  { prompt: 'Choose the meaning of يَذْهَبُ.', hint: 'A present-tense verb.', answer: 'He goes', options: ['He writes', 'He goes', 'He drinks'], explanation: 'يَذْهَبُ means “he goes”.' },
]

const ARABIC_FONT = '"UthmanicHafs","KFGQPC Uthman Taha Naskh","Amiri Quran","Scheherazade New","Traditional Arabic",serif'

function formatTime(seconds: number) {
  return `${Math.floor(seconds / 60).toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`
}

export default function ArabicSurvival() {
  const [started, setStarted] = useState(false)
  const [timeLeft, setTimeLeft] = useState(60)
  const [elapsed, setElapsed] = useState(0)
  const [health, setHealth] = useState(100)
  const [ammo, setAmmo] = useState(12)
  const [soldiers, setSoldiers] = useState(1)
  const [shellHp, setShellHp] = useState(5)
  const [monsterReleased, setMonsterReleased] = useState(false)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState<number[]>([])
  const [feedback, setFeedback] = useState('')
  const [ended, setEnded] = useState<'won' | 'lost' | null>(null)
  const [showHint, setShowHint] = useState(false)

  const challengeIndex = Math.floor(elapsed / 7) % challenges.length
  const challenge = challenges[challengeIndex]
  const alreadyAnswered = answered.includes(challengeIndex)
  const progress = Math.round(((60 - timeLeft) / 60) * 100)

  const instruction = useMemo(() => {
    if (elapsed < 14) return 'Answer Arabic challenges to reinforce your squad.'
    if (!monsterReleased) return 'Keep answering correctly to power your shots and free the guardian!'
    return 'Your guardian is fighting beside your squad. Keep learning!'
  }, [elapsed, monsterReleased])

  useEffect(() => {
    if (!started || ended) return
    const interval = window.setInterval(() => {
      setElapsed(value => value + 1)
      setTimeLeft(value => Math.max(0, value - 1))
      setHealth(value => {
        if (elapsed > 0 && elapsed % 13 === 12) return Math.max(0, value - 8)
        return value
      })
      if (elapsed >= 13 && !monsterReleased) {
        setAmmo(value => {
          if (value <= 0) return 0
          if (elapsed % 2 === 1) {
            setShellHp(shell => {
              const next = Math.max(0, shell - 1)
              if (next === 0) setMonsterReleased(true)
              return next
            })
            return value - 1
          }
          return value
        })
      }
    }, 1000)
    return () => window.clearInterval(interval)
  }, [started, ended, elapsed, monsterReleased])

  useEffect(() => {
    if (!started || ended) return
    if (timeLeft <= 0) setEnded('won')
    else if (health <= 0) setEnded('lost')
  }, [timeLeft, health, started, ended])

  function beginRun() {
    setStarted(true)
    setEnded(null)
    setTimeLeft(60)
    setElapsed(0)
    setHealth(100)
    setAmmo(12)
    setSoldiers(1)
    setShellHp(5)
    setMonsterReleased(false)
    setScore(0)
    setAnswered([])
    setFeedback('')
    setShowHint(false)
  }

  function answer(option: string) {
    if (alreadyAnswered || ended) return
    if (option === challenge.answer) {
      setAnswered(previous => [...previous, challengeIndex])
      setSoldiers(value => value + 2)
      setAmmo(value => value + 4)
      setHealth(value => Math.min(100, value + 4))
      setScore(value => value + 100)
      setFeedback(`Correct! ${challenge.explanation} +2 allies and +4 ammunition.`)
    } else {
      setHealth(value => Math.max(0, value - 7))
      setFeedback(`Not quite. ${challenge.explanation} Keep going — the next challenge is coming.`)
    }
  }

  function goBack() {
    window.location.hash = '#/'
  }

  return (
    <main className="survival-page">
      <header className="survival-header">
        <button className="survival-back" onClick={goBack}><ArrowLeft size={17} /> ArabicMastery</button>
        <div className="survival-brand"><span className="survival-brand-mark">ع</span><span><strong>ARABIC SURVIVAL</strong><small>Learn. Fight. Advance.</small></span></div>
        <span className="survival-season">TRAINING RUN 01</span>
      </header>

      <section className="survival-main">
        <div className="survival-intro">
          <div className="survival-eyebrow">THE LANGUAGE FRONTIER · LEVEL 01</div>
          <h1>Build your army.<br/><em>Build your Arabic.</em></h1>
          <p>Keep moving. Keep answering. Every word makes your squad stronger.</p>
        </div>

        <div className="survival-hud">
          <div><span><Heart size={14}/> HEALTH</span><strong>{health}%</strong><i><b style={{ width: `${health}%` }} /></i></div>
          <div><span><Users size={14}/> ALLIES</span><strong>{soldiers}</strong><small>fighters</small></div>
          <div><span><Zap size={14}/> AMMO</span><strong>{ammo}</strong><small>rounds</small></div>
          <div><span><Timer size={14}/> TIME</span><strong>{formatTime(timeLeft)}</strong><small>remaining</small></div>
        </div>

        <section className={`battlefield ${started ? 'battlefield-live' : ''} ${ended ? 'battlefield-ended' : ''}`} aria-label="Continuous survival battle">
          <div className="battle-sky"><span className="moon-glow"/><span className="battle-stars">✦　·　✧　　 ✦　·　✧</span></div>
          <div className="battle-mountains"/>
          <div className="battle-ground"><span/><span/><span/><span/><span/><span/><span/></div>
          <div className="battle-status"><span className="live-dot"/>{started && !ended ? 'LIVE COMBAT' : 'READY FOR DEPLOYMENT'}<small>{instruction}</small></div>
          <div className="battle-hero"><div className="hero-aura"/><div className="hero-figure">🧙</div><small>YOU</small></div>
          <div className="battle-allies" style={{ '--ally-count': Math.min(soldiers, 7) } as React.CSSProperties}>
            {Array.from({ length: Math.min(soldiers, 7) }, (_, index) => <span key={index}>🛡️</span>)}
          </div>
          <div className="battle-projectiles"><i/><i/><i/></div>
          <div className="battle-enemies">{Array.from({ length: 5 }, (_, index) => <span key={index} style={{ animationDelay: `${index * -1.3}s` }}>🧟</span>)}</div>
          {elapsed >= 10 && <div className={`monster-shell ${monsterReleased ? 'monster-free' : ''}`}>
            {monsterReleased ? <><span className="monster-creature">🐉</span><small>GUARDIAN ALLY</small></> : <><span>🥚</span><small>SEALED GUARDIAN <b>{shellHp}/5</b></small></>}
          </div>}
          {!started && <div className="battle-overlay"><div className="overlay-card"><span className="overlay-icon">⚔️</span><strong>Your first survival run</strong><p>Answer quick Arabic challenges to gain allies and ammunition. Your squad fights automatically while you learn.</p><button onClick={beginRun}>START SURVIVAL RUN <Crosshair size={15}/></button></div></div>}
          {ended && <div className="battle-overlay"><div className="overlay-card"><span className="overlay-icon">{ended === 'won' ? '🏆' : '🛡️'}</span><strong>{ended === 'won' ? 'Level survived!' : 'Your run has ended'}</strong><p>{ended === 'won' ? 'You survived the full timer. Your Arabic journey advances!' : 'The enemy overwhelmed your squad. Every attempt builds stronger recall.'}</p><div className="run-result"><span>Score <b>{score}</b></span><span>Allies <b>{soldiers}</b></span><span>Correct <b>{answered.length}</b></span></div><button onClick={beginRun}><RotateCcw size={15}/> PLAY AGAIN</button></div></div>}
        </section>

        <section className="survival-learning">
          <div className="challenge-heading"><div><span className="survival-eyebrow">LIVE LANGUAGE CHALLENGE</span><h2>Answer to reinforce your squad</h2></div><span className="challenge-count">CHALLENGE {challengeIndex + 1}</span></div>
          <div className="challenge-card">
            <div className="challenge-prompt"><span className="challenge-tag">VOCABULARY · ACTIVE RECALL</span><h3>{challenge.prompt}</h3>{showHint && <p className="challenge-hint">{challenge.hint}</p>}</div>
            <button className="hint-button" onClick={() => setShowHint(value => !value)}>{showHint ? 'Hide hint' : 'Need a hint?'}</button>
            <div className="challenge-options">
              {challenge.options.map(option => <button key={option} disabled={!started || alreadyAnswered || Boolean(ended)} onClick={() => answer(option)} lang={/^[\u0600-\u06FF]/.test(option) ? 'ar' : 'en'} style={{ fontFamily: /^[\u0600-\u06FF]/.test(option) ? ARABIC_FONT : undefined }}>{option}</button>)}
            </div>
            {feedback && <p className={`challenge-feedback ${feedback.startsWith('Correct') ? 'is-correct' : 'is-incorrect'}`} aria-live="polite">{feedback}</p>}
            {alreadyAnswered && <span className="challenge-earned"><Trophy size={13}/> REINFORCEMENTS EARNED</span>}
          </div>
        </section>

        <div className="survival-footer"><span>ARABIC SURVIVAL · A GAME MODULE FOR ARABICMASTERY</span><span>Vocabulary first · Sarf · Nahw · Speaking</span></div>
      </section>
    </main>
  )
}
