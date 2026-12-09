import { Maximize2, Volume2 } from 'lucide-react'
import type { ReactNode } from 'react'
import type { SceneWord } from './muqaddama/types'

export type VocabularyExample = { label: 'ONE' | 'TWO' | 'MANY'; labelUr: string; arabic: string; meaning: string; meaningUr: string }

type Props = {
  word: SceneWord
  index: number
  language: string
  imageSrc?: string
  fallback?: ReactNode
  onExpand?: () => void
  onSpeak: (text: string) => void
  t: (english: string, urdu: string) => string
}

export function buildVocabularyExamples(word: SceneWord): VocabularyExample[] {
  const examples: VocabularyExample[] = []

  if (word.number !== 'plural') {
    examples.push({
      label: 'ONE',
      labelUr: 'واحد',
      arabic: word.sentence,
      meaning: word.sentenceMeaning,
      meaningUr: word.sentenceMeaningUr,
    })
  }

  if (word.dual) {
    examples.push({
      label: 'TWO',
      labelUr: 'تثنیہ',
      arabic: (word.gender === 'm' ? 'هَذَانِ' : 'هَاتَانِ') + ' ' + word.dual + '.',
      meaning: 'These are two.',
      meaningUr: 'یہ دو ہیں۔',
    })
  }

  if (word.plural) {
    examples.push({
      label: 'MANY',
      labelUr: 'جمع',
      arabic: (word.human ? 'هَؤُلَاءِ' : 'هَذِهِ') + ' ' + word.plural + '.',
      meaning: word.human ? 'These are people.' : 'These are several.',
      meaningUr: word.human ? 'یہ لوگ ہیں۔' : 'یہ کئی ہیں۔',
    })
  }

  return examples
}

export default function VocabularyCard({ word, index, language, imageSrc, fallback, onExpand, onSpeak, t }: Props) {
  const examples = buildVocabularyExamples(word)

  return (
    <article className="scene-word-card scene-word-card-primitive">
      <div className="scene-word-top">
        <small>{t('WORD', 'لفظ')} {String(index + 1).padStart(2, '0')}</small>
        {onExpand && <button
          type="button"
          className="scene-word-expand-hint"
          aria-label={t('Expand word card: ' + word.meaning, 'کارڈ کھولیں: ' + word.meaningUr)}
          onClick={onExpand}
        >
          <Maximize2 size={15} aria-hidden="true" />
        </button>}
      </div>

      <div className="scene-word-image-wrap">
        {imageSrc ? <img
          className="scene-word-photo"
          src={imageSrc}
          alt={word.meaning}
          loading="lazy"
          decoding="async"
          width="320"
          height="220"
          onError={(event) => {
            event.currentTarget.style.display = 'none'
            event.currentTarget.nextElementSibling?.classList.remove('is-hidden')
          }}
        /> : null}
        <span className={imageSrc ? 'scene-word-fallback is-hidden' : 'scene-word-fallback'} aria-hidden="true">{fallback ?? word.emoji}</span>
      </div>

      <b className="scene-word-arabic" lang="ar" dir="rtl">{word.arabic}</b>
      <span className="scene-word-translit">{word.transliteration}</span>
      <strong className="scene-word-meaning" lang={language} dir={language === 'ur' ? 'rtl' : 'ltr'}>
        {t(word.meaning, word.meaningUr)}
      </strong>

      <div className="scene-number-forms scene-number-forms-card" aria-label={t('One, two, and many sentence examples', 'واحد، تثنیہ اور جمع کے جملے')}>
        {examples.map((example) => (
          <div className="scene-number-example" key={example.label}>
            <small>{t(example.label, example.labelUr)}</small>
            <b lang="ar" dir="rtl">{example.arabic}</b>
            <span lang={language} dir={language === 'ur' ? 'rtl' : 'ltr'}>{t(example.meaning, example.meaningUr)}</span>
            <button
              type="button"
              onClick={() => onSpeak(example.arabic)}
              aria-label={t('Hear ' + example.label, 'سنیں ' + example.labelUr)}
            >
              <Volume2 size={13} />
            </button>
          </div>
        ))}
      </div>
    </article>
  )
}
