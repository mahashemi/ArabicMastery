import { Maximize2, Volume2 } from 'lucide-react'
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


export function quantityOptions(word: SceneWord): QuantityMode[] {
  const options: QuantityMode[] = []
  if (word.number !== 'plural') options.push('one')
  if (word.dual) options.push('two')
  if (word.plural) options.push('many')
  return options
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
  const availableQuantities = quantityOptions(word)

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
      {availableQuantities.length > 1 && onQuantityChange && <div className="scene-quantity-controls" aria-label={t('Show one, two, or many', 'ایک، دو یا کئی دکھائیں')}>
        {availableQuantities.map((mode) => <button type="button" key={mode} aria-pressed={quantity === mode} className={quantity === mode ? 'selected' : ''} onClick={() => onQuantityChange(mode)}>
          {t(mode === 'one' ? 'One' : mode === 'two' ? 'Two' : 'Many', mode === 'one' ? 'ایک' : mode === 'two' ? 'دو' : 'بہت سے')}
        </button>)}
      </div>}

      <b className="scene-word-arabic" lang="ar" dir="rtl">{word.arabic}</b>
      <span className="scene-word-translit">{word.transliteration}</span>
      <strong className="scene-word-meaning" lang={language} dir={language === 'ur' ? 'rtl' : 'ltr'}>
        {t(word.meaning, word.meaningUr)}
      </strong>

      <div className="scene-number-forms scene-number-forms-card" aria-label={t('Choose a number form to update the picture', 'تصویر بدلنے کے لیے عددی صیغہ منتخب کریں')}>
        {examples.map((example) => {
          const mode: QuantityMode = example.label === 'ONE' ? 'one' : example.label === 'TWO' ? 'two' : 'many'
          const selected = quantity === mode
          return (
            <div
              className={selected ? 'scene-number-example is-selected' : 'scene-number-example'}
              key={example.label}
              role="button"
              tabIndex={0}
              aria-pressed={selected}
              onClick={() => onQuantityChange?.(mode)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  onQuantityChange?.(mode)
                }
              }}
            >
              <small>{t(example.label, example.labelUr)}</small>
              <b lang="ar" dir="rtl">{example.arabic}</b>
              <span lang={language} dir={language === 'ur' ? 'rtl' : 'ltr'}>{t(example.meaning, example.meaningUr)}</span>
              <button
                type="button"
                onClick={(event) => { event.stopPropagation(); onSpeak(example.arabic) }}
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
