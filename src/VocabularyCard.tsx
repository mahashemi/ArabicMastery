import { Mars, Maximize2, Venus, Volume2 } from 'lucide-react'
import type { ReactNode } from 'react'
import type { SceneWord } from './muqaddama/types'

export type QuantityMode = 'one' | 'two' | 'many'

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
  quantity?: QuantityMode
  onQuantityChange?: (quantity: QuantityMode) => void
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
      meaning: 'Two · ' + word.meaning,
      meaningUr: 'دو · ' + word.meaningUr,
    })
  }

  if (word.plural) {
    examples.push({
      label: 'MANY',
      labelUr: 'جمع',
      arabic: (word.human ? 'هَؤُلَاءِ' : 'هَذِهِ') + ' ' + word.plural + '.',
      meaning: 'Several · ' + word.meaning,
      meaningUr: 'کئی · ' + word.meaningUr,
    })
  }

  return examples
}

export function selectedVocabularyExample(word: SceneWord, quantity: QuantityMode): VocabularyExample | undefined {
  const label = quantity === 'one' ? 'ONE' : quantity === 'two' ? 'TWO' : 'MANY'
  const examples = buildVocabularyExamples(word)
  return examples.find(example => example.label === label) ?? examples[0]
}

export function GenderIndicator({ gender, language, t }: { gender: 'm' | 'f'; language: string; t: (english: string, urdu: string) => string }) {
  const masculine = gender === 'm'
  return (
    <span className={masculine ? 'scene-word-gender masculine' : 'scene-word-gender feminine'} lang={language} dir={language === 'ur' ? 'rtl' : 'ltr'}>
      {masculine ? <Mars size={13} aria-hidden="true" /> : <Venus size={13} aria-hidden="true" />}
      <span>{t(masculine ? 'Masculine noun · مُذَكَّر' : 'Feminine noun · مُؤَنَّث', masculine ? 'مذکر اسم' : 'مؤنث اسم')}</span>
    </span>
  )
}

export function QuantityIllustration({ word, imageSrc, quantity, fallback }: { word: SceneWord; imageSrc?: string; quantity: QuantityMode; fallback?: ReactNode }) {
  const count = quantity === 'one' ? 1 : quantity === 'two' ? 2 : 5
  const label = quantity === 'one' ? 'One ' + word.meaning : quantity === 'two' ? 'Two ' + word.meaning : 'Many ' + word.meaning
  return (
    <div className={`scene-quantity-illustration quantity-${quantity}`} role="img" aria-label={label}>
      {Array.from({ length: count }, (_, index) => (
        <span className="scene-quantity-item" key={index}>
          {imageSrc ? <>
            <img src={imageSrc} alt="" loading="lazy" decoding="async" onError={(event) => {
              event.currentTarget.style.display = 'none'
              event.currentTarget.nextElementSibling?.classList.remove('is-hidden')
            }} />
            <span className="scene-quantity-fallback is-hidden" aria-hidden="true">{word.emoji}</span>
          </> : <span className="scene-quantity-fallback" aria-hidden="true">{fallback ?? word.emoji}</span>}
        </span>
      ))}
    </div>
  )
}

export default function VocabularyCard({ word, index, language, imageSrc, fallback, onExpand, onSpeak, t, quantity = 'one', onQuantityChange }: Props) {
  const examples = buildVocabularyExamples(word)
  const selectedExample = selectedVocabularyExample(word, quantity)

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
        <QuantityIllustration word={word} imageSrc={imageSrc} quantity={quantity} fallback={fallback} />
      </div>

      <b className="scene-word-arabic scene-word-arabic-selected" lang="ar" dir="rtl" aria-live="polite">{selectedExample?.arabic ?? word.arabic}</b>
      <span className="scene-word-translit">{word.transliteration}</span>
      <strong className="scene-word-meaning" lang={language} dir={language === 'ur' ? 'rtl' : 'ltr'} aria-live="polite">
        {selectedExample ? t(selectedExample.meaning, selectedExample.meaningUr) : t(word.meaning, word.meaningUr)}
      </strong>
      <GenderIndicator gender={word.gender} language={language} t={t} />

      <div className="scene-number-forms scene-number-forms-card" aria-label={t('Choose a number form to update the picture and word', 'تصویر اور لفظ بدلنے کے لیے عددی صیغہ منتخب کریں')}>
        {examples.map((example) => {
          const mode: QuantityMode = example.label === 'ONE' ? 'one' : example.label === 'TWO' ? 'two' : 'many'
          const selected = quantity === mode
          const selectExample = () => {
            onQuantityChange?.(mode)
            onSpeak(example.arabic)
          }
          return (
            <div
              className={selected ? 'scene-number-example is-selected' : 'scene-number-example'}
              key={example.label}
              role="button"
              tabIndex={0}
              aria-pressed={selected}
              onClick={selectExample}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  selectExample()
                }
              }}
            >
              <small>{t(example.label, example.labelUr)}</small>
              <b lang="ar" dir="rtl">{example.arabic}</b>
              <span lang={language} dir={language === 'ur' ? 'rtl' : 'ltr'}>{t(example.meaning, example.meaningUr)}</span>
              <button
                type="button"
                onClick={(event) => { event.stopPropagation(); selectExample() }}
                aria-label={t('Hear ' + example.label, 'سنیں ' + example.labelUr)}
              >
                <Volume2 size={13} />
              </button>
            </div>
          )
        })}
      </div>
    </article>
  )
}
