import { useState } from 'react'
import { Apple, ArrowLeft, ArrowRight, BookOpen, Cat, Check, CircleDot, DoorOpen, House, MessageCircle, Pencil, RotateCcw, Sparkles, TreePine, UsersRound, Volume2 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type BeginnerTab = 'speak' | 'letters' | 'sounds' | 'chat'
type PictureWord = { icon: LucideIcon; arabic: string; latin: string; meaning: string; sentence: string; sentenceMeaning: string; voice: string }

const pictureWords: PictureWord[] = [
  { icon: BookOpen, arabic: 'كِتَابٌ', latin: 'kitābun', meaning: 'a book', sentence: 'هٰذَا كِتَابٌ.', sentenceMeaning: 'This is a book.', voice: 'كِتَابٌ' },
  { icon: Apple, arabic: 'تُفَّاحَةٌ', latin: 'tuffāḥatun', meaning: 'an apple', sentence: 'هٰذِهِ تُفَّاحَةٌ.', sentenceMeaning: 'This is an apple.', voice: 'تُفَّاحَةٌ' },
  { icon: House, arabic: 'بَيْتٌ', latin: 'baytun', meaning: 'a house', sentence: 'هٰذَا بَيْتٌ.', sentenceMeaning: 'This is a house.', voice: 'بَيْتٌ' },
  { icon: Pencil, arabic: 'قَلَمٌ', latin: 'qalamun', meaning: 'a pen', sentence: 'هٰذَا قَلَمٌ.', sentenceMeaning: 'This is a pen.', voice: 'قَلَمٌ' },
  { icon: Cat, arabic: 'قِطَّةٌ', latin: 'qiṭṭatun', meaning: 'a cat', sentence: 'هٰذِهِ قِطَّةٌ.', sentenceMeaning: 'This is a cat.', voice: 'قِطَّةٌ' },
  { icon: CircleDot, arabic: 'كُرَةٌ', latin: 'kuratun', meaning: 'a ball', sentence: 'هٰذِهِ كُرَةٌ.', sentenceMeaning: 'This is a ball.', voice: 'كُرَةٌ' },
  { icon: TreePine, arabic: 'شَجَرَةٌ', latin: 'shajaratun', meaning: 'a tree', sentence: 'تِلْكَ شَجَرَةٌ.', sentenceMeaning: 'That is a tree.', voice: 'شَجَرَةٌ' },
  { icon: DoorOpen, arabic: 'بَابٌ', latin: 'bābun', meaning: 'a door', sentence: 'ذٰلِكَ بَابٌ.', sentenceMeaning: 'That is a door.', voice: 'بَابٌ' },
]

const letters = [
  ['ا','alif','hamza / long ā','أَسَدٌ','asadun','lion','ا ـا'],
  ['ب','bāʾ','b','بَيْتٌ','baytun','house','بـ ـبـ ـب'],
  ['ت','tāʾ','t','تُفَّاحَةٌ','tuffāḥatun','apple','تـ ـتـ ـت'],
  ['ث','thāʾ','th (think)','ثَوْبٌ','thawbun','garment','ثـ ـثـ ـث'],
  ['ج','jīm','j','جَمَلٌ','jamalun','camel','جـ ـجـ ـج'],
  ['ح','ḥāʾ','deep h','حُوتٌ','ḥūtun','whale','حـ ـحـ ـح'],
  ['خ','khāʾ','kh','خُبْزٌ','khubzun','bread','خـ ـخـ ـخ'],
  ['د','dāl','d','دَفْتَرٌ','daftarun','notebook','د ـد'],
  ['ذ','dhāl','th (this)','ذَهَبٌ','dhahabun','gold','ذ ـذ'],
  ['ر','rāʾ','tapped r','رُمَّانٌ','rummānun','pomegranate','ر ـر'],
  ['ز','zāy','z','زَهْرَةٌ','zahratun','flower','ز ـز'],
  ['س','sīn','s','سَمَكٌ','samakun','fish','سـ ـسـ ـس'],
  ['ش','shīn','sh','شَمْسٌ','shamsun','sun','شـ ـشـ ـش'],
  ['ص','ṣād','heavy s','صَقْرٌ','ṣaqrun','falcon','صـ ـصـ ـص'],
  ['ض','ḍād','heavy d','ضِفْدَعٌ','ḍifdaʿun','frog','ضـ ـضـ ـض'],
  ['ط','ṭāʾ','heavy t','طِفْلٌ','ṭiflun','child','طـ ـطـ ـط'],
  ['ظ','ẓāʾ','heavy dh','ظَرْفٌ','ẓarfun','envelope','ظـ ـظـ ـظ'],
  ['ع','ʿayn','throat sound','عَيْنٌ','ʿaynun','eye','عـ ـعـ ـع'],
  ['غ','ghayn','gh','غُرَابٌ','ghurābun','crow','غـ ـغـ ـغ'],
  ['ف','fāʾ','f','فِيلٌ','fīlun','elephant','فـ ـفـ ـف'],
  ['ق','qāf','deep q','قَمَرٌ','qamarun','moon','قـ ـقـ ـق'],
  ['ك','kāf','k','كِتَابٌ','kitābun','book','كـ ـكـ ـك'],
  ['ل','lām','l','لَيْمُونٌ','laymūnun','lemon','لـ ـلـ ـل'],
  ['م','mīm','m','مَوْزٌ','mawzun','banana','مـ ـمـ ـم'],
  ['ن','nūn','n','نَجْمٌ','najmun','star','نـ ـنـ ـن'],
  ['ه','hāʾ','h','هِلَالٌ','hilālun','crescent','هـ ـهـ ـه'],
  ['و','wāw','w / ū','وَرْدَةٌ','wardatun','rose','و ـو'],
  ['ي','yāʾ','y / ī','يَدٌ','yadun','hand','يـ ـيـ ـي'],
] as const

const soundSteps = [
  { title: '1. One letter, three short sounds', note: 'Fatḥah, kasrah, and ḍammah give a short vowel after the letter.', forms: ['بَ','بِ','بُ'], latin: ['ba','bi','bu'], labels: ['fatḥah · a','kasrah · i','ḍammah · u'] },
  { title: '2. Stretch the vowel', note: 'Alif, yāʾ, and wāw can lengthen the matching vowel sound.', forms: ['بَا','بِي','بُو'], latin: ['bā','bī','bū'], labels: ['long ā','long ī','long ū'] },
  { title: '3. Hear the ending', note: 'Tanwīn adds a light n-sound at the end of a word. Listen to the three forms.', forms: ['بًا','بٍ','بٌ'], latin: ['ban','bin','bun'], labels: ['fatḥatān','kasratān','ḍammatān'] },
  { title: '4. Stop the vowel', note: 'Sukūn means the consonant has no short vowel after it. Join the sounds slowly.', forms: ['أَبْ','بِنْ','بُتْ'], latin: ['ʾab','bin','but'], labels: ['still ending','n ending','t ending'] },
  { title: '5. Double the consonant', note: 'Shaddah means the consonant is held/doubled. Listen carefully to the middle sound.', forms: ['رَبُّ','مُدَرِّسٌ','قِطَّةٌ'], latin: ['rabbu','mudarrisun','qiṭṭatun'], labels: ['Lord','teacher','cat'] },
  { title: '6. Blend sounds into words', note: 'Read the whole word smoothly, then listen and repeat.', forms: ['بَابٌ','بَيْتٌ','كِتَابٌ'], latin: ['bābun','baytun','kitābun'], labels: ['door','house','book'] },
]

const chatRounds = [
  { icon:BookOpen, prompt:'مَا هٰذَا؟', meaning:'What is this?', choices:[['هٰذَا كِتَابٌ.','This is a book.',true],['هٰذِهِ تُفَّاحَةٌ.','This is an apple.',false],['أَنَا طَالِبٌ.','I am a student.',false]] },
  { icon:Apple, prompt:'مَا هٰذِهِ؟', meaning:'What is this?', choices:[['هٰذَا بَيْتٌ.','This is a house.',false],['هٰذِهِ تُفَّاحَةٌ.','This is an apple.',true],['هُمْ أَصْدِقَاءُ.','They are friends.',false]] },
  { icon:UsersRound, prompt:'مَنْ هٰؤُلَاءِ؟', meaning:'Who are these?', choices:[['هٰؤُلَاءِ طُلَّابٌ.','These are students.',true],['ذٰلِكَ بَابٌ.','That is a door.',false],['هٰذَا قَلَمٌ.','This is a pen.',false]] },
  { icon:UsersRound, prompt:'مَنْ هُمْ؟', meaning:'Who are they?', choices:[['نَحْنُ طُلَّابٌ.','We are students.',false],['هُمْ أَصْدِقَاءُ.','They are friends.',true],['هٰذِهِ قِطَّةٌ.','This is a cat.',false]] },
  { icon:UsersRound, prompt:'مَنْ نَحْنُ؟', meaning:'Who are we?', choices:[['نَحْنُ طُلَّابٌ.','We are students.',true],['هٰذَا كِتَابٌ.','This is a book.',false],['تِلْكَ شَجَرَةٌ.','That is a tree.',false]] },
] as const

const tabLabels: { id: BeginnerTab; label: string; detail: string }[] = [
  { id:'speak', label:'Say your first sentences', detail:'Picture words and tiny sentences' },
  { id:'chat', label:'Play the picture chat', detail:'Look, listen, and answer' },
  { id:'letters', label:'Learn Alif Bā', detail:'Letters, sounds, and examples' },
  { id:'sounds', label:'Build sounds and words', detail:'A Qaida-style sound ladder' },
]

function speakArabic(text: string, setMessage: (value: string) => void) {
  if (!('speechSynthesis' in window)) {
    setMessage('Arabic system speech is not available in this browser.')
    return
  }
  const synth = window.speechSynthesis
  synth.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'ar'
  utterance.rate = 0.78
  const voices = synth.getVoices()
  const voice = voices.find(item => item.lang.toLowerCase().startsWith('ar'))
  if (voice) {
    utterance.voice = voice
    utterance.lang = voice.lang
    setMessage('Using your device’s Arabic system voice.')
    synth.speak(utterance)
  } else if (voices.length === 0) {
    setMessage('Loading your device’s voice list…')
    let spoken = false
    const speakOnce = () => {
      if (spoken) return
      spoken = true
      const loadedVoice = synth.getVoices().find(item => item.lang.toLowerCase().startsWith('ar'))
      if (loadedVoice) {
        utterance.voice = loadedVoice
        utterance.lang = loadedVoice.lang
        setMessage('Using your device’s Arabic system voice.')
      } else {
        setMessage('No Arabic voice was found yet. If pronunciation is unavailable, install an Arabic text-to-speech voice in device settings.')
      }
      synth.speak(utterance)
    }
    synth.addEventListener('voiceschanged', speakOnce, { once: true })
    window.setTimeout(speakOnce, 700)
  } else {
    setMessage('No Arabic voice was found. Install an Arabic text-to-speech voice in device settings; the browser may use its default voice meanwhile.')
    synth.speak(utterance)
  }
}

export default function BeginnerArabic({ initialTab = 'speak' }: { initialTab?: BeginnerTab }) {
  const [tab, setTab] = useState<BeginnerTab>(initialTab)
  const [message, setMessage] = useState('')
  const [round, setRound] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [score, setScore] = useState(0)
  const [done, setDone] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('arabic-zero-beginner-progress') || '[]') as string[] } catch { return [] }
  })
  const [soundStep, setSoundStep] = useState(0)
  const currentRound = chatRounds[round] || chatRounds[0]
  const chatComplete = round >= chatRounds.length
  const markDone = (key: string) => setDone(old => {
    const next = old.includes(key) ? old : [...old, key]
    localStorage.setItem('arabic-zero-beginner-progress', JSON.stringify(next))
    return next
  })
  const say = (text: string) => speakArabic(text, setMessage)
  const chooseReply = (choice: readonly [string,string,boolean]) => {
    if (!choice[2]) { setFeedback('Good try. Look at the picture again and listen to the question.'); return }
    setFeedback('أَحْسَنْتَ! That reply fits the picture. Say it aloud once more.')
    setScore(value => value + 1)
    setRound(value => value + 1)
  }
  const restartChat = () => { setRound(0); setScore(0); setFeedback('') }

  return <div className="app-shell beginner-app">
    <header className="topbar"><a className="brand" href="#/"><span className="brand-mark" lang="ar" dir="rtl">عَرَبِيَّة</span><span className="brand-copy"><strong>ARABIC LEARNING</strong><small>Start from zero · no grammar required</small></span></a><a className="back-link" href="#/">← Learning path</a></header>
    <main className="language-page beginner-page">
      <div className="eyebrow">THE ZERO-EXPERIENCE PATH · START HERE</div>
      <h1>Your first steps in Arabic.</h1>
      <p className="language-page-lead">No grammar terms. No memorising tables. Look at a picture, hear a sound, say a little Arabic, and build confidence one small step at a time.</p>
      <div className="beginner-overview">
        <div><Sparkles/><span><strong>Start with meaning</strong><small>See it · hear it · say it</small></span></div>
        <div><BookOpen/><span><strong>Learn the letters</strong><small>Only if you need them</small></span></div>
        <div><MessageCircle/><span><strong>Play and respond</strong><small>Practice in a friendly chat</small></span></div>
      </div>
      <nav className="beginner-tabs" aria-label="Beginner learning sections">
        {tabLabels.map(item=><button type="button" key={item.id} className={tab===item.id?'active':''} aria-pressed={tab===item.id} onClick={()=>{setTab(item.id);setMessage('')}}><strong>{item.label}</strong><small>{item.detail}</small></button>)}
      </nav>
      <div className="beginner-progress"><span>{done.length} of 4 beginner areas explored</span><div><i style={{width:(done.length/4*100)+'%'}}/></div></div>

      {tab==='speak'&&<section className="beginner-section-card">
        <div className="beginner-section-heading"><span className="beginner-step">01</span><div><span className="section-kicker">LOOK · LISTEN · SAY</span><h2>What can you see?</h2><p>Each picture gives you one useful word and one very short sentence. Tap the speaker to hear Arabic spoken by your device.</p></div></div>
        <div className="picture-word-grid">{pictureWords.map((word,i)=><article className="picture-word-card" key={word.arabic}>
          <div className="picture-art" aria-hidden="true"><word.icon size={43} strokeWidth={1.45}/></div><div className="picture-word-content"><span className="picture-index">WORD {String(i+1).padStart(2,'0')}</span><b lang="ar" dir="rtl">{word.arabic}</b><small dir="ltr">{word.latin}</small><span className="picture-meaning">{word.meaning}</span>
            <div className="picture-sentence"><strong lang="ar" dir="rtl">{word.sentence}</strong><span>{word.sentenceMeaning}</span><button type="button" onClick={()=>say(word.sentence)} aria-label={'Hear '+word.sentenceMeaning}><Volume2 size={15}/> Hear sentence</button></div>
          </div>
          <button type="button" className="picture-word-audio" onClick={()=>say(word.voice)} aria-label={'Hear '+word.meaning}><Volume2 size={16}/></button>
        </article>)}</div>
        <div className="beginner-language-notice"><strong>Notice the little patterns</strong><p>You will hear different ways to say “this”, “that”, “we”, and “they”. For now, learn each sentence as a complete expression. You do not need to study a grammar rule.</p></div>
        <div className="beginner-chunk-grid">
          <article><span>THIS IS</span><b lang="ar" dir="rtl">هٰذَا كِتَابٌ.</b><small>This is a book.</small><button onClick={()=>say('هٰذَا كِتَابٌ')}><Volume2 size={14}/> Listen</button></article>
          <article><span>THAT IS</span><b lang="ar" dir="rtl">تِلْكَ شَجَرَةٌ.</b><small>That is a tree.</small><button onClick={()=>say('تِلْكَ شَجَرَةٌ')}><Volume2 size={14}/> Listen</button></article>
          <article><span>THESE ARE</span><b lang="ar" dir="rtl">هٰؤُلَاءِ طُلَّابٌ.</b><small>These are students.</small><button onClick={()=>say('هٰؤُلَاءِ طُلَّابٌ')}><Volume2 size={14}/> Listen</button></article>
          <article><span>THOSE ARE</span><b lang="ar" dir="rtl">أُولَٰئِكَ طُلَّابٌ.</b><small>Those are students.</small><button onClick={()=>say('أُولَٰئِكَ طُلَّابٌ')}><Volume2 size={14}/> Listen</button></article>
          <article><span>WE ARE</span><b lang="ar" dir="rtl">نَحْنُ طُلَّابٌ.</b><small>We are students.</small><button onClick={()=>say('نَحْنُ طُلَّابٌ')}><Volume2 size={14}/> Listen</button></article>
          <article><span>THEY ARE</span><b lang="ar" dir="rtl">هُمْ أَصْدِقَاءُ.</b><small>They are friends.</small><button onClick={()=>say('هُمْ أَصْدِقَاءُ')}><Volume2 size={14}/> Listen</button></article>
        </div>
        <button className="beginner-complete" onClick={()=>markDone('speak')}><Check size={16}/> {done.includes('speak')?'Area explored':'Mark this area explored'}</button>
      </section>}

      {tab==='chat'&&<section className="beginner-section-card">
        <div className="beginner-section-heading"><span className="beginner-step">02</span><div><span className="section-kicker">PICTURE CHAT · YOUR TURN</span><h2>Can you answer the picture?</h2><p>Person 1 asks a simple question. Look at the picture and answer as Person 2. Listen first, then choose.</p></div></div>
        <div className="picture-chat-shell"><div className="picture-chat-top"><span><MessageCircle size={16}/> PERSON 1 · PARTNER</span><small>{chatComplete?'Finished':'Question '+(round+1)+' of '+chatRounds.length}</small></div>
          {!chatComplete?<><div className="picture-chat-scene"><span><currentRound.icon size={48} strokeWidth={1.45}/></span><div><b lang="ar" dir="rtl">{currentRound.prompt}</b><small>{currentRound.meaning}</small><button onClick={()=>say(currentRound.prompt)}><Volume2 size={14}/> Listen to the question</button></div></div><div className="picture-chat-replies"><span>PERSON 2 · YOU — CHOOSE YOUR REPLY</span>{currentRound.choices.map((choice,i)=><button key={i} onClick={()=>chooseReply(choice)}><b lang="ar" dir="rtl">{choice[0]}</b><small>{choice[1]}</small></button>)}</div>{feedback&&<p className="picture-chat-feedback" role="status">{feedback}</p>}</>:<div className="picture-chat-finish"><strong>مُمْتَازٌ! You finished the picture chat.</strong><p>You answered {score} picture questions. Repeat the chat and try to say each answer before choosing it.</p><button className="beginner-complete" onClick={restartChat}><RotateCcw size={15}/> Play again</button></div>}
        </div>
        <button className="beginner-complete" onClick={()=>markDone('chat')}><Check size={16}/> {done.includes('chat')?'Area explored':'Mark this area explored'}</button>
      </section>}

      {tab==='letters'&&<section className="beginner-section-card">
        <div className="beginner-section-heading"><span className="beginner-step">03</span><div><span className="section-kicker">ALIF · BĀ · TĀ</span><h2>Meet the Arabic letters.</h2><p>Start with the letter, say its sound, then connect it to a familiar word. Some letters join on both sides; others do not.</p></div></div>
        <div className="alphabet-note"><strong>How to use these cards</strong><p>Alif can carry a hamza (أَ) and can lengthen the ā sound; it does not behave like a consonant such as ب. Look at the large letter. Say its sound. Notice its shape in a word. Tap the speaker to hear the example word. The small row shows how its shape can change when it joins other letters.</p></div>
        <div className="alphabet-grid">{letters.map((letter,i)=><article key={letter[0]} className="alphabet-card"><div className="alphabet-card-top"><span>{String(i+1).padStart(2,'0')}</span><small>{letter[1]}</small></div><b lang="ar" dir="rtl">{letter[0]}</b><strong>{letter[2]}</strong><div className="alphabet-shapes" lang="ar" dir="rtl">{letter[6]}</div><div className="alphabet-example"><b lang="ar" dir="rtl">{letter[3]}</b><span dir="ltr">{letter[4]}</span><small>{letter[5]}</small></div><button onClick={()=>say(letter[3])}><Volume2 size={14}/> Hear example</button></article>)}</div>
        <button className="beginner-complete" onClick={()=>markDone('letters')}><Check size={16}/> {done.includes('letters')?'Area explored':'Mark this area explored'}</button>
      </section>}

      {tab==='sounds'&&<section className="beginner-section-card">
        <div className="beginner-section-heading"><span className="beginner-step">04</span><div><span className="section-kicker">SOUND-BUILDING · QAIDA FOUNDATIONS</span><h2>Build a sound, then build a word.</h2><p>A gentle original sequence inspired by beginner Qaida teaching: one small sound at a time, then blend it into a word. No grammar terminology is needed.</p></div></div>
        <div className="qaida-step-list">{soundSteps.map((step,i)=><button key={step.title} className={soundStep===i?'selected':''} onClick={()=>setSoundStep(i)}><span>{String(i+1).padStart(2,'0')}</span><strong>{step.title}</strong><small>{i===soundStep?'You are here':'Open this step'}</small></button>)}</div>
        <article className="sound-practice-card"><span className="section-kicker">STEP {soundStep+1} OF {soundSteps.length}</span><h3>{soundSteps[soundStep].title}</h3><p>{soundSteps[soundStep].note}</p><div className="sound-form-grid">{soundSteps[soundStep].forms.map((form,i)=><button key={form} onClick={()=>say(form)}><b lang="ar" dir="rtl">{form}</b><span>{soundSteps[soundStep].latin[i]}</span><small>{soundSteps[soundStep].labels[i]}</small><Volume2 size={15}/></button>)}</div><div className="sound-step-navigation"><button disabled={soundStep===0} onClick={()=>setSoundStep(n=>n-1)}><ArrowLeft size={14}/> Previous</button><button disabled={soundStep===soundSteps.length-1} onClick={()=>setSoundStep(n=>n+1)}>Next sound <ArrowRight size={14}/></button></div></article>
        <div className="alphabet-note"><strong>What this path covers</strong><p>Short vowels → long vowels → tanwīn → sukūn → shaddah → blending. These are original practice examples, not copied pages from a particular Qaida edition. A teacher can help refine pronunciation, especially for ع، ح، خ، ص، ض، ط، ظ، غ and ق.</p></div>
        <button className="beginner-complete" onClick={()=>markDone('sounds')}><Check size={16}/> {done.includes('sounds')?'Area explored':'Mark this area explored'}</button>
      </section>}

      <section className="beginner-next-card"><div><span className="section-kicker">KEEP GOING GENTLY</span><h2>Small steps become real Arabic.</h2><p>When you feel ready, continue to greetings and short conversations. You can return to the letters and sounds at any time.</p></div><a className="primary-button" href="#/week/01">Go to Week 1 <ArrowRight size={16}/></a></section>
      {message&&<p className="beginner-voice-status" role="status">{message}</p>}
      <p className="beginner-disclaimer">Speech uses your device’s built-in browser/system voice when available. It is computer-generated, not a verified human recording. Progress records sections explored, not Arabic proficiency.</p>
    </main>
  </div>
}
