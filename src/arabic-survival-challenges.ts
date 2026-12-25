import { scene as animals } from './muqaddama/scenes/animals'
import { scene as bedroom } from './muqaddama/scenes/bedroom'
import { scene as body } from './muqaddama/scenes/body'
import { scene as classroom } from './muqaddama/scenes/classroom'
import { scene as clothing } from './muqaddama/scenes/clothing'
import { scene as dining } from './muqaddama/scenes/dining'
import { scene as family } from './muqaddama/scenes/family'
import { scene as home } from './muqaddama/scenes/home'
import { scene as kitchen } from './muqaddama/scenes/kitchen'
import { scene as market } from './muqaddama/scenes/market'
import { scene as masjid } from './muqaddama/scenes/masjid'
import { scene as nature } from './muqaddama/scenes/nature'
import { scene as produce } from './muqaddama/scenes/produce'
import { scene as publicPlaces } from './muqaddama/scenes/public'
import { scene as transport } from './muqaddama/scenes/transport'
import type { SceneWord } from './muqaddama/types'

export type SurvivalSkill = 'VOCABULARY' | 'SARF' | 'NAHW' | 'COMMUNICATION'
export type SurvivalChallenge = {
  id: string
  skill: SurvivalSkill
  prompt: string
  hint: string
  answer: string
  options: string[]
  explanation: string
  audio?: string
}

const packs = [animals, bedroom, body, classroom, clothing, dining, family, home, kitchen, market, masjid, nature, produce, publicPlaces, transport]
const wordMap = new Map<string, SceneWord>()
packs.forEach(pack => pack.words.forEach(word => wordMap.set(word.arabic, word)))
const words = [...wordMap.values()]
const hash = (value: string) => [...value].reduce((result, char) => (result * 31 + char.charCodeAt(0)) >>> 0, 7)

function makeOptions(id: string, answer: string, candidates: string[]): string[] {
  const unique = [...new Set(candidates.filter(value => value && value !== answer))]
  const start = hash(id) % Math.max(1, unique.length)
  const distractors = Array.from({ length: Math.min(2, unique.length) }, (_, index) => unique[(start + index * 17) % unique.length])
  const options = [answer, ...distractors]\n  for (let index = options.length - 1; index > 0; index -= 1) {\n    const swap = Math.floor(Math.random() * (index + 1))\n    ;[options[index], options[swap]] = [options[swap], options[index]]\n  }\n  return options
}

function makeQuestion(
  id: string,
  skill: SurvivalSkill,
  prompt: string,
  answer: string,
  candidates: string[],
  hint: string,
  explanation: string,
  audio?: string,
): SurvivalChallenge {
  return { id, skill, prompt, answer, options: makeOptions(id, answer, candidates), hint, explanation, audio }
}

const meanings = words.map(word => word.meaning)
const arabicWords = words.map(word => word.arabic)
const dualForms = words.map(word => word.dual || '').filter(Boolean)
const pluralForms = words.map(word => word.plural || '').filter(Boolean)
const sentenceMeanings = words.map(word => word.sentenceMeaning)

const vocabularyChallenges: SurvivalChallenge[] = words.flatMap(word => {
  const id = word.arabic
  const questions: SurvivalChallenge[] = [
    makeQuestion(
      `vocab:${id}:meaning`, 'VOCABULARY', `What does ${id} mean?`, word.meaning, meanings,
      `Transliteration: ${word.transliteration}`,
      `${id} means “${word.meaning}”.`, id,
    ),
    makeQuestion(
      `vocab:${id}:arabic`, 'VOCABULARY', `Choose the Arabic word for “${word.meaning}”.`, id, arabicWords,
      `It begins with the sound “${word.transliteration.slice(0, 2)}”.`,
      `${id} means “${word.meaning}”.`, id,
    ),
    makeQuestion(
      `grammar:${id}:gender`, 'NAHW', `What is the grammatical gender of ${id}?`,
      word.gender === 'm' ? 'Masculine' : 'Feminine', ['Masculine', 'Feminine'],
      'Think about the noun’s grammatical gender, not the object’s natural appearance.',
      `${id} is grammatically ${word.gender === 'm' ? 'masculine' : 'feminine'}.`, id,
    ),
    makeQuestion(
      `sentence:${id}:meaning`, 'COMMUNICATION', `What does “${word.sentence}” mean?`,
      word.sentenceMeaning, sentenceMeanings,
      `The key noun is ${id} (${word.meaning}).`,
      `${word.sentence} means “${word.sentenceMeaning}”.`, word.sentence,
    ),
  ]
  if (word.dual) questions.push(makeQuestion(
    `sarf:${id}:dual`, 'SARF', `Choose the dual form of ${id}.`, word.dual, dualForms,
    'The dual form refers to exactly two.', `The dual of ${id} is ${word.dual}.`, word.dual,
  ))
  if (word.plural) questions.push(makeQuestion(
    `sarf:${id}:plural`, 'SARF', `Choose the plural form of ${id}.`, word.plural, pluralForms,
    'The plural form refers to more than two.', `The plural of ${id} is ${word.plural}.`, word.plural,
  ))
  return questions
})

const coreChallenges: SurvivalChallenge[] = [
  { id: 'core:greeting-reply', skill: 'COMMUNICATION', prompt: 'Someone says السَّلَامُ عَلَيْكُمْ. How do you reply?', audio: 'السَّلَامُ عَلَيْكُمْ', hint: 'Return the greeting.', answer: 'وَعَلَيْكُمُ السَّلَامُ', options: ['صَبَاحُ الْخَيْرِ', 'وَعَلَيْكُمُ السَّلَامُ', 'مَعَ السَّلَامَةِ'], explanation: 'وَعَلَيْكُمُ السَّلَامُ is the conventional reply.' },
  { id: 'core:sarf-yaktubu', skill: 'SARF', prompt: 'Complete: هُوَ ___ الدَّرْسَ (He writes the lesson).', audio: 'هُوَ يَكْتُبُ الدَّرْسَ', hint: 'Third-person masculine singular, present tense.', answer: 'يَكْتُبُ', options: ['أَكْتُبُ', 'تَكْتُبُ', 'يَكْتُبُ'], explanation: 'يَكْتُبُ is the third-person masculine singular المضارع form.' },
  { id: 'core:nahw-fail', skill: 'NAHW', prompt: 'In جَاءَ الطَّالِبُ, which word is the فَاعِلُ?', audio: 'جَاءَ الطَّالِبُ', hint: 'Who performed the action?', answer: 'الطَّالِبُ', options: ['جَاءَ', 'الطَّالِبُ', 'Neither'], explanation: 'الطَّالِبُ is the فَاعِلُ and is مَرْفُوعٌ.' },
  { id: 'core:sarf-madi', skill: 'SARF', prompt: 'What is the مَاضِي form matching يَذْهَبُ?', audio: 'ذَهَبَ، يَذْهَبُ', hint: 'He went.', answer: 'ذَهَبَ', options: ['ذَهَبَ', 'اِذْهَبْ', 'يَذْهَبُ'], explanation: 'ذَهَبَ is the past-tense form; يَذْهَبُ is the present tense.' },
  { id: 'core:nahw-khabar', skill: 'NAHW', prompt: 'Choose the correct completion: الْكِتَابُ ___', audio: 'الْكِتَابُ جَدِيدٌ', hint: 'The book is new.', answer: 'جَدِيدٌ', options: ['جَدِيدٌ', 'جَدِيدًا', 'جَدِيدٍ'], explanation: 'جَدِيدٌ is the nominative predicate (خَبَرٌ) in this nominal sentence.' },
  { id: 'core:communication-understand', skill: 'COMMUNICATION', prompt: 'How do you say “I do not understand”?', audio: 'لَا أَفْهَمُ', hint: 'Start with لَا.', answer: 'لَا أَفْهَمُ', options: ['لَا أَفْهَمُ', 'أَنَا أَفْهَمُ', 'هَلْ تَفْهَمُ؟'], explanation: 'لَا أَفْهَمُ means “I do not understand”.' },
  { id: 'core:sarf-amr', skill: 'SARF', prompt: 'Choose the imperative of كَتَبَ (to write).', audio: 'كَتَبَ، يَكْتُبُ، اُكْتُبْ', hint: 'The command is: write!', answer: 'اُكْتُبْ', options: ['كَتَبَ', 'يَكْتُبُ', 'اُكْتُبْ'], explanation: 'اُكْتُبْ is the imperative (فِعْلُ الْأَمْرِ) of كَتَبَ.' },
  { id: 'core:nahw-object', skill: 'NAHW', prompt: 'In قَرَأَ عَلِيٌّ كِتَابًا, what is كِتَابًا?', audio: 'قَرَأَ عَلِيٌّ كِتَابًا', hint: 'What was read?', answer: 'مَفْعُولٌ بِهِ', options: ['فَاعِلٌ', 'مَفْعُولٌ بِهِ', 'مُبْتَدَأٌ'], explanation: 'كِتَابًا is the direct object (مَفْعُولٌ بِهِ), so it is مَنْصُوبٌ.' },
]
 
export const survivalChallenges: SurvivalChallenge[] = [...coreChallenges, ...vocabularyChallenges]
export const survivalChallengeCount = survivalChallenges.length

export function nextSurvivalChallengeIndex(seenIds: string[], progress: Record<string, { nextReviewAt: number }>, currentTime = Date.now()): number {
  const unseen = survivalChallenges.map((challenge, index) => ({ challenge, index })).filter(item => !seenIds.includes(item.challenge.id))
  if (unseen.length) return unseen[Math.floor(Math.random() * unseen.length)].index
  const due = survivalChallenges.map((challenge, index) => ({ challenge, index, dueAt: progress[challenge.id]?.nextReviewAt ?? 0 }))
    .sort((a, b) => a.dueAt - b.dueAt)
  const ready = due.filter(item => item.dueAt <= currentTime)
  return (ready.length ? ready : due)[0]?.index ?? 0
}
