import { useEffect, useState } from 'react'
import { ArrowRight, Check, MessageCircle, RotateCcw, Volume2 } from 'lucide-react'
import { LanguageSwitcher, tr, useUiLanguage } from './i18n'
import type { ScenePack, SceneWord } from './muqaddama/types'

type SceneItem = { slug: string; scene: ScenePack; word: SceneWord }
type Option = { arabic: string; transliteration: string; meaning: string; meaningUr: string; correct: boolean }
type Round = { item: SceneItem; options: Option[] }

const sceneLoaders: Array<[string, () => Promise<{ scene: ScenePack }>]> = [
  ['classroom', () => import('./muqaddama/scenes/classroom')],
  ['home', () => import('./muqaddama/scenes/home')],
  ['kitchen', () => import('./muqaddama/scenes/kitchen')],
  ['bedroom', () => import('./muqaddama/scenes/bedroom')],
  ['family', () => import('./muqaddama/scenes/family')],
  ['masjid', () => import('./muqaddama/scenes/masjid')],
  ['market', () => import('./muqaddama/scenes/market')],
  ['dining', () => import('./muqaddama/scenes/dining')],
  ['produce', () => import('./muqaddama/scenes/produce')],
  ['animals', () => import('./muqaddama/scenes/animals')],
  ['nature', () => import('./muqaddama/scenes/nature')],
  ['body', () => import('./muqaddama/scenes/body')],
  ['clothing', () => import('./muqaddama/scenes/clothing')],
  ['transport', () => import('./muqaddama/scenes/transport')],
  ['public', () => import('./muqaddama/scenes/public')],
]

const shuffle = <T,>(values: T[]): T[] => {
  const result = [...values]
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1))
    ;[result[index], result[swap]] = [result[swap], result[index]]
  }
  return result
}

const imageSlug = (value: string) => value.toLowerCase()
  .replace(/ā/g, 'a').replace(/ī/g, 'i').replace(/ū/g, 'u')
  .replace(/ḥ/g, 'h').replace(/ṣ/g, 's').replace(/ṭ/g, 't')
  .replace(/ḍ/g, 'd').replace(/ẓ/g, 'z').replace(/[ʿʾ]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'word'

function speakArabic(text: string) {
  if (!('speechSynthesis' in window)) return
  const synth = window.speechSynthesis
  synth.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  const voice = synth.getVoices().find((item) => item.lang.toLowerCase().startsWith('ar'))
  if (voice) utterance.voice = voice
  utterance.lang = voice?.lang || 'ar'
  utterance.rate = 0.8
  synth.speak(utterance)
}

export default function MuqaddamaPictureChat() {
  const { language } = useUiLanguage()
  const t = (english: string, urdu: string) => tr(language, english, urdu)
  const [rounds, setRounds] = useState<Round[]>([])
  const [vocabulary, setVocabulary] = useState<SceneItem[]>([])
  const [roundIndex, setRoundIndex] = useState(0)
  const [selected, setSelected] = useState<Option | null>(null)
  const [feedback, setFeedback] = useState('')
  const [score, setScore] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const makeRounds = (items: SceneItem[]) => shuffle(items).slice(0, 10).map((item) => {
    const alternatives = shuffle(items.filter((candidate) =>
      candidate.word.arabic !== item.word.arabic &&
      candidate.word.meaning !== item.word.meaning
    )).slice(0, 3)
    const options = shuffle([
      { arabic: item.word.arabic, transliteration: item.word.transliteration, meaning: item.word.meaning, meaningUr: item.word.meaningUr, correct: true },
      ...alternatives.map((candidate) => ({
        arabic: candidate.word.arabic,
        transliteration: candidate.word.transliteration,
        meaning: candidate.word.meaning,
        meaningUr: candidate.word.meaningUr,
        correct: false,
      })),
    ])
    return { item, options }
  })

  useEffect(() => {
    let alive = true
    Promise.all(sceneLoaders.map(async ([slug, load]) => ({ slug, ...(await load()) })))
      .then((packs) => {
        if (!alive) return
        const items = packs.flatMap(({ slug, scene }) => scene.words.map((word) => ({ slug, scene, word })))
        if (items.length < 4) throw new Error('Not enough scene vocabulary for a picture-chat round.')
        setVocabulary(items)
        setRounds(makeRounds(items))
        setLoading(false)
      })
      .catch(() => {
        if (alive) { setError(true); setLoading(false) }
      })
    return () => { alive = false }
  }, [])

  const current = rounds[roundIndex]
  const finished = rounds.length > 0 && roundIndex >= rounds.length
  const choose = (option: Option) => {
    if (selected) return
    setSelected(option)
    if (option.correct) {
      setScore((value) => value + 1)
      setFeedback(t('Excellent! That word matches the picture.', 'بہت خوب! یہ لفظ تصویر کے مطابق ہے۔'))
    } else {
      setFeedback(t('Not quite. Look at the picture and try the next word.', 'ابھی درست نہیں۔ تصویر دیکھیں اور اگلے لفظ کی کوشش کریں۔'))
    }
  }
  const next = () => {
    setRoundIndex((value) => value + 1)
    setSelected(null)
    setFeedback('')
  }
  const restart = () => {
    setRounds(makeRounds(vocabulary))
    setRoundIndex(0)
    setSelected(null)
    setFeedback('')
    setScore(0)
  }

  return (
    <div className="app-shell picture-chat-app">
      <header className="topbar">
        <a className="brand" href="#/"><span className="brand-mark" lang="ar">عَرَبِيَّة</span><span className="brand-copy"><strong>ARABIC LEARNING</strong><small>{t('Muqaddama · Picture Chat', 'مقدمہ · تصویری گفتگو')}</small></span></a>
        <div className="topbar-right"><LanguageSwitcher /><a className="back-link" href="#/muqaddama">{t('← Muqaddama', '← مقدمہ')}</a></div>
      </header>
      <main className="language-page picture-chat-page">
        <div className="eyebrow">{t('PICTURE CHAT · EVERYDAY WORDS', 'تصویری گفتگو · روزمرہ الفاظ')}</div>
        <h1>{t('What can you see?', 'آپ کیا دیکھ رہے ہیں؟')}</h1>
        <p className="language-page-lead" lang={language} dir={language === 'ur' ? 'rtl' : 'ltr'}>{t('Your questions and pictures come from the same 15 scene packs used in Muqaddama vocabulary lessons.', 'سوالات اور تصاویر مقدمہ کے انہی ۱۵ مناظر سے آتے ہیں جو الفاظ کے اسباق میں استعمال ہوتے ہیں۔')}</p>
        {loading ? <div className="picture-chat-loading" role="status">{t('Preparing your picture chat…', 'تصویری گفتگو تیار ہو رہی ہے…')}</div> : error ? <div className="picture-chat-loading" role="alert">{t('The scene words could not be loaded. Please return and try again.', 'مناظر کے الفاظ لوڈ نہیں ہو سکے۔ واپس جا کر دوبارہ کوشش کریں۔')}</div> : finished ? (
          <section className="picture-chat-finish">
            <Check size={26} />
            <h2>{t('Picture chat complete!', 'تصویری گفتگو مکمل ہو گئی!')}</h2>
            <p>{t('Your score:', 'آپ کا اسکور:')} {score} / {rounds.length}</p>
            <button className="primary-button" onClick={restart}><RotateCcw size={15} /> {t('Play again', 'دوبارہ کھیلیں')}</button>
          </section>
        ) : current ? (
          <section className="picture-chat-round">
            <div className="picture-chat-round-top"><span><MessageCircle size={16} /> {t('PARTNER · QUESTION', 'ساتھی · سوال')}</span><small>{roundIndex + 1} / {rounds.length}</small></div>
            <div className="picture-chat-prompt"><b lang="ar" dir="rtl">{current.item.word.gender === 'f' ? 'مَا هٰذِهِ؟' : 'مَا هٰذَا؟'}</b><span>{t('What is this?', 'یہ کیا ہے؟')}</span><button type="button" onClick={() => speakArabic(current.item.word.gender === 'f' ? 'مَا هٰذِهِ؟' : 'مَا هٰذَا؟')} aria-label={t('Listen to the question', 'سوال سنیں')}><Volume2 size={15} /></button></div>
            <div className="picture-chat-object">
              <img src={import.meta.env.BASE_URL + 'images/muqaddama/artwork/' + current.item.slug + '-' + imageSlug(current.item.word.transliteration) + '.png'} alt={current.item.word.meaning} loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.nextElementSibling?.classList.remove('is-hidden') }} />
              <span className="picture-chat-fallback is-hidden" aria-hidden="true">{current.item.word.emoji}</span>
              <small>{current.item.scene.title}</small>
            </div>
            <div className="picture-chat-options">
              {current.options.map((option, index) => <button type="button" key={option.meaning + index} disabled={Boolean(selected)} className={selected === option ? (option.correct ? 'correct' : 'incorrect') : ''} onClick={() => choose(option)}><span>{String(index + 1).padStart(2, '0')}</span><span className="picture-chat-option-copy"><b lang="ar" dir="rtl">{option.arabic}</b><small dir="ltr">{option.transliteration}</small><strong lang={language} dir={language === 'ur' ? 'rtl' : 'ltr'}>{tr(language, option.meaning, option.meaningUr)}</strong></span></button>)}
            </div>
            {feedback && <div className={selected?.correct ? 'picture-chat-feedback correct' : 'picture-chat-feedback incorrect'} role="status">{feedback}<button type="button" onClick={next}>{t('Next question', 'اگلا سوال')} <ArrowRight size={15} /></button></div>}
          </section>
        ) : null}
      </main>
    </div>
  )
}
