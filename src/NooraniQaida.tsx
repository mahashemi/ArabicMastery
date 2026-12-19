import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronRight, Headphones, Languages, LockOpen, Volume2 } from 'lucide-react'
import { LanguageSwitcher, tr, useUiLanguage } from './i18n'

type QaidaExample = { arabic:string; transliteration:string; meaning:string }
type QaidaSoundStep = { title:string; titleUr:string; note:string; noteUr:string; forms:string[]; latin:string[]; labels:string[] }
type QaidaLesson = { title:string; goal:string; note:string; examples:QaidaExample[]; prompt:string; options:string[]; answer:string; ladder?:QaidaSoundStep[] }
type Loader = () => Promise<{ lesson:QaidaLesson }>

const lessonLoaders:Record<number,Loader> = {
  1:()=>import('./qaida/units/unit-01'), 2:()=>import('./qaida/units/unit-02'),
  3:()=>import('./qaida/units/unit-03'), 4:()=>import('./qaida/units/unit-04'),
  5:()=>import('./qaida/units/unit-05'), 6:()=>import('./qaida/units/unit-06'),
  7:()=>import('./qaida/units/unit-07'), 8:()=>import('./qaida/units/unit-08'),
  9:()=>import('./qaida/units/unit-09'), 10:()=>import('./qaida/units/unit-10'),
  11:()=>import('./qaida/units/unit-11'), 12:()=>import('./qaida/units/unit-12'),
  13:()=>import('./qaida/units/unit-13'), 14:()=>import('./qaida/units/unit-14'),
  15:()=>import('./qaida/units/unit-15'), 16:()=>import('./qaida/units/unit-16'),
  17:()=>import('./qaida/units/unit-17'), 18:()=>import('./qaida/units/unit-18'),
  19:()=>import('./qaida/units/unit-19'), 20:()=>import('./qaida/units/unit-20'),
  21:()=>import('./qaida/units/unit-21'), 22:()=>import('./qaida/units/unit-22'),
}
const units=[
 ['Getting started','آغاز کریں'],['Letter sounds','حروف کی آوازیں'],['Similar letters and dots','ملتے جلتے حروف اور نقطے'],['Joining and letter shapes','حروف کی جڑائی اور شکلیں'],['Compound letters','مرکب حروف'],['Fatḥah','زبر'],['Kasrah and Ḍammah','زیر اور پیش'],['Short-vowel blending','مختصر حرکات کو ملانا'],['Tanwīn','تنوین'],['Long vowels · Madd','مدّ اور لمبی آوازیں'],['Standing vowels','کھڑی حرکات'],['Ḥurūf al-līn','حروفِ لین'],['Sukūn','سکون'],['Blending with sukūn','سکون کے ساتھ جوڑ'],['Shaddah','تشدید'],['Combined reading signs','تمام علامات کی مشق'],['Alif-lām patterns','لامِ تعریف'],['Nūn, Mīm and ghunnah','نون، میم اور غنہ'],['Qalqalah and stopping','قلقلہ اور وقف'],['Cumulative reading','مجموعی قرأت'],['Alif Bā · letter review','الف باء · حروف کا اعادہ'],['Build sounds and words','آوازیں جوڑ کر الفاظ بنائیں']
]
const goalsUr=[
 'عربی حروف اور دائیں سے بائیں پڑھنے کی سمت پہچانیں۔','عربی آوازوں میں فرق محسوس کریں اور درست مخارج کے لیے استاد کی رہنمائی لیں۔','ایسے حروف میں فرق کریں جن کی بنیادی شکل ایک جیسی مگر نقطے مختلف ہیں۔','حروف کی الگ اور جڑی ہوئی شکلوں کو پہچانیں۔','جڑے ہوئے حروف کی عام ترکیبیں پڑھیں۔','زبر والے حروف کو مختصر آواز کے ساتھ پڑھیں۔','زیر اور پیش کی آوازوں میں فرق کریں۔','مختصر آوازوں کو ملا کر آسان الفاظ پڑھیں۔','تنوین کی تینوں شکلوں کو پہچانیں۔','مختصر اور لمبی آوازوں میں فرق کریں۔','قرآنی رسم الخط میں آنے والی عام کھڑی حرکات کو پہچانیں۔','او اور اے جیسی نرم مرکب آوازیں پڑھیں۔','سکون والے حرف کو بغیر اضافی حرکت کے پڑھیں۔','سکون والے حروف کو ملا کر الفاظ پڑھیں۔','تشدید والے حرف کی دوہری آواز ادا کریں۔','مختلف حرکات اور علامات کو ایک ساتھ پڑھیں۔','لامِ قمری اور لامِ شمسی کی آواز میں فرق کریں۔','نون ساکن، تنوین، میم ساکن اور غنہ کی بنیادی پہچان حاصل کریں۔','قلقلہ کے حروف اور وقف کی بنیادی مشق کریں۔','پہلے سیکھی ہوئی علامات کے ساتھ طویل الفاظ اور مختصر عبارت پڑھیں۔','عربی حروف کے نام، شکلیں اور نقطے الف سے یاء تک دہرائیں۔','مختصر اور لمبی آوازوں، تنوین، سکون اور تشدید کو ملا کر الفاظ پڑھیں۔'
]
const promptsUr=[
 'کون سا حرف باء ہے؟','کون سا حرف حلق کی گہرائی سے ادا ہوتا ہے؟','کون سا حرف نیچے ایک نقطے کے ساتھ ہے؟','کون سے حروف اگلے حرف سے نہیں جڑتے؟','کون سا نمونہ کَتَبَ پڑھا جاتا ہے؟','بَاء پر زبر کس شکل میں ہے؟','کس شکل میں زیر ہے؟','دَرَسَ کی آوازوں کو ملا کر کون سا لفظ بنتا ہے؟','کون سی علامت آخر میں اُون کی آواز دیتی ہے؟','کس مثال میں لمبی آ کی آواز ہے؟','کس لفظ میں کھڑی زبر کی علامت ہے؟','کس لفظ میں اے کی نرم آواز ہے؟','سکون کی علامت کون سی ہے؟','کون سے لفظ میں کاف کے بعد سکون ہے؟','تشدید کی علامت کون سی ہے؟','کس لفظ میں تشدید موجود ہے؟','کون سا لفظ شمسی حروف کی مثال ہے؟','کس مثال میں نون کے بعد باء آتا ہے؟','قلقلہ کے حروف کا مجموعہ کون سا ہے؟','نئی کتاب کے معنی والا جملہ کون سا ہے؟','باء کون سا حرف ہے؟','کون سی مثال تین مختصر حرکات کو ملا کر ایک لفظ بناتی ہے؟'
]
const notesUr=[
 'حروف کی شکل اور نام سے آغاز کریں۔ درست مخارج کے لیے استاد کی ادائیگی سنیں؛ آلے کی آواز صرف مشق میں مدد دیتی ہے۔',
 'بعض عربی آوازوں کا انگریزی میں عین متبادل نہیں۔ ع، ح، خ، ص، ض، ط، ظ، غ اور ق کے لیے استاد کی آہستہ ادائیگی سنیں۔',
 'پہلے حرف کی بنیادی شکل دیکھیں، پھر نقطوں کی تعداد اور جگہ پہچانیں۔',
 'زیادہ تر عربی حروف اگلے حرف سے جڑتے ہیں۔ ا، د، ذ، ر، ز، و اگلے حرف سے نہیں جڑتے۔',
 'حروف کو دائیں سے بائیں ملائیں۔ یہ مشق ابھی مکمل لفظ پڑھنے کا امتحان نہیں۔',
 'زبر حرف کے اوپر آتی ہے۔ آواز مختصر رکھیں، اسے لمبی آ میں تبدیل نہ کریں۔',
 'زیر حرف کے نیچے اور پیش اوپر آتا ہے۔ تینوں مختصر آوازوں کو الگ الگ سنیں۔',
 'پہلے ہر آواز الگ بولیں، پھر انہیں ملا کر پڑھیں۔ درمیان میں غیر ضروری آواز شامل نہ کریں۔',
 'تنوین لفظ کے آخر میں ن کی آواز دیتی ہے۔ اس کی شکل اور آواز کو ساتھ پہچانیں۔',
 'لمبی آواز کو مختصر آواز سے زیادہ دیر ادا کریں۔ دونوں کا فرق سنیں۔',
 'یہ علامات قرآنی اور روایتی عربی طباعت میں ملتی ہیں۔ ان کی ادائیگی استاد سے سیکھیں۔',
 'سکون والے واو یا یا کے ساتھ زبر مل کر نرم مرکب آواز بن سکتی ہے۔',
 'سکون حرف پر حرکت نہ ہونے کو ظاہر کرتا ہے۔ آواز کو درست بند کریں اور اگلی آواز سے ملائیں۔',
 'دائیں سے بائیں پڑھیں اور سکون والے حرف کو اگلی آواز سے جوڑیں۔',
 'تشدید دو حرفی مقامات کو ظاہر کرتی ہے: پہلا ساکن اور دوسرا متحرک۔',
 'پہلے ہر علامت پہچانیں، پھر پورا لفظ آہستہ ملا کر پڑھیں۔',
 'حروفِ قمریہ کے ساتھ لام واضح پڑھی جاتی ہے؛ حروفِ شمسیہ کے ساتھ اگلا حرف مشدد ہوتا ہے۔',
 'اخفاء، ادغام، اقلاب اور اظہار کے لیے ماہر قاری کی عملی رہنمائی ضروری ہے۔',
 'قلقلہ اور وقف کے قواعد استاد سے سن کر سیکھیں۔ یہ مشق مہارت کی سند نہیں۔',
 'آہستہ پڑھیں، پھر روانی سے دہرائیں۔ اپنی ادائیگی کسی ماہر استاد کو سنائیں۔','الف سے یاء تک حروف کو دائیں سے بائیں پڑھیں۔ ملتے جلتے حروف کے نقطوں پر غور کریں اور آوازوں کی ادائیگی استاد سے سیکھیں۔','مختصر حرکات سے آغاز کریں، پھر لمبی آوازوں، تنوین، سکون اور تشدید کی مشق کریں۔ آخر میں آوازوں کو ملا کر مکمل لفظ اور مختصر جملہ پڑھیں۔'
]
const key='noorani-qaida-progress-v1'
function readProgress():number[]{
 try{
  const saved=localStorage.getItem(key)
  if(saved!==null){
   const parsed=JSON.parse(saved)
   if(Array.isArray(parsed)) return parsed.filter((value):value is number=>Number.isInteger(value)&&value>=1&&value<=22)
  }
  const legacy=JSON.parse(localStorage.getItem('arabic-zero-beginner-progress')||'[]') as string[]
  const migrated=[...(legacy.includes('letters')?[21]:[]),...(legacy.includes('sounds')?[22]:[])]
  if(migrated.length) localStorage.setItem(key,JSON.stringify(migrated))
  return migrated
 }catch{return []}
}
function speakArabic(text:string,language:string,onStatus:(s:string)=>void){
 if(typeof window==='undefined'||!('speechSynthesis' in window)){onStatus(language==='ur'?'اس براؤزر میں آواز دستیاب نہیں۔':'Speech is not available in this browser.');return}
 const synth=window.speechSynthesis
 const play=(voice:SpeechSynthesisVoice)=>{
  synth.cancel()
  const utterance=new SpeechSynthesisUtterance(text)
  utterance.lang=voice.lang;utterance.voice=voice;utterance.rate=.78
  utterance.onstart=()=>onStatus(language==='ur'?'عربی آواز چل رہی ہے۔':'Playing Arabic system voice.')
  utterance.onerror=()=>onStatus(language==='ur'?'آواز چل نہیں سکی۔':'The system voice could not play.')
  synth.speak(utterance)
 }
 const voice=synth.getVoices().find(v=>v.lang.toLowerCase().startsWith('ar'))
 if(voice){play(voice);return}
 onStatus(language==='ur'?'عربی آوازوں کی فہرست لوڈ ہو رہی ہے…':'Loading available Arabic system voices…')
 const retry=()=>{const found=synth.getVoices().find(v=>v.lang.toLowerCase().startsWith('ar'));if(found)play(found);else onStatus(language==='ur'?'عربی سسٹم آواز نہیں ملی۔ آلے کی ترتیبات میں عربی آواز نصب کریں۔':'No Arabic system voice was found. Install an Arabic voice in device settings.')}
 synth.addEventListener('voiceschanged',retry,{once:true})
}
export default function NooraniQaida({initialUnit=null}:{initialUnit:number|null}){
 const {language}=useUiLanguage()
 const t=(en:string,ur:string)=>tr(language,en,ur)
 const [active,setActive]=useState<number|null>(initialUnit)
 const [lesson,setLesson]=useState<QaidaLesson|null>(null)
 const [loading,setLoading]=useState(false)
 const [progress,setProgress]=useState<number[]>(readProgress)
 const [choice,setChoice]=useState('')
 const [checked,setChecked]=useState(false)
 const [voiceStatus,setVoiceStatus]=useState('')
 const [ladderStep,setLadderStep]=useState(0)
 useEffect(()=>{setActive(initialUnit);setChoice('');setChecked(false)},[initialUnit])
 useEffect(()=>{
  if(!active)return
  let alive=true
  setLoading(true);setLesson(null);setChoice('');setChecked(false);setLadderStep(0)
  lessonLoaders[active]().then(mod=>{if(alive)setLesson(mod.lesson)}).catch(()=>{if(alive)setVoiceStatus(t('This lesson could not load. Please try again.','یہ سبق لوڈ نہیں ہو سکا۔ دوبارہ کوشش کریں۔'))}).finally(()=>{if(alive)setLoading(false)})
  return()=>{alive=false}
 },[active])
 const open=(n:number)=>{setActive(n);window.location.hash=`#/pre-level-1/unit/${String(n).padStart(2,'0')}`}
 const markPractised=()=>{
  if(!active)return
  setProgress(old=>{const next=old.includes(active)?old:[...old,active];try{localStorage.setItem(key,JSON.stringify(next))}catch{};return next})
 }
 const next=()=>active&&active<22&&open(active+1)
 const previous=()=>active&&active>1&&open(active-1)
 const title=active?tr(language,units[active-1][0],units[active-1][1]):t('Complete Noorani Qaida','مکمل نورانی قاعدہ')
 return <div className="app-shell qaida-app">
  <header className="topbar"><a className="brand" href="#/"><span className="brand-mark" lang="ar">عَرَبِيَّة</span><span className="brand-copy"><strong>ARABIC LEARNING</strong><small>{t('Pre-Level 1 · Noorani Qaida','پری لیول ۱ · نورانی قاعدہ')}</small></span></a><div className="topbar-right"><LanguageSwitcher/><a className="back-link" href="#/">{t('Learning path','سیکھنے کا راستہ')}</a></div></header>
  <main className="language-page qaida-page">
   <div className="qaida-breadcrumb"><a href="#/">{t('Learning path','سیکھنے کا راستہ')}</a><ChevronRight size={13}/><span>Pre-Level 1</span></div>
   <section className="qaida-hero"><div className="qaida-hero-copy"><span className="section-kicker">PRE-LEVEL 1 · SCRIPT FOUNDATION</span><h1>{t('Read Arabic from the very beginning.','عربی پڑھنا بالکل ابتدا سے سیکھیں۔')}</h1><p lang={language} dir={language==='ur'?'rtl':'ltr'}>{t('A complete, step-by-step reading pathway: letters, sounds, joining, vowel marks, blending, and fluent practice. No previous Arabic knowledge is needed.','حروف، آوازیں، جڑائی، حرکات، الفاظ بنانا اور روانی سے پڑھنے تک مرحلہ وار مکمل راستہ۔ پہلے سے عربی جاننا ضروری نہیں۔')}</p><div className="qaida-hero-meta"><span><BookOpen size={15}/> 22 {t('units','اسباق')}</span><span><Headphones size={15}/>{t('Listen and repeat','سنیں اور دہرائیں')}</span><span><Languages size={15}/>{t('English · Urdu','انگریزی · اردو')}</span></div></div><div className="qaida-hero-mark" lang="ar" dir="rtl">اَبْجَدِيَّةٌ</div></section>
   {active===null?<><section className="qaida-progress-card"><div><span className="section-kicker">{t('YOUR READING JOURNEY','آپ کا تعلیمی سفر')}</span><strong>{progress.length} / 22 {t('units practised','اسباق کی مشق')}</strong></div><div className="qaida-progress-track"><span style={{width:`${progress.length/22*100}%`}}/></div><p>{t('Go at your own pace. You can repeat any unit and return whenever you like.','اپنی رفتار سے سیکھیں۔ کسی بھی سبق کو دوبارہ دہرائیں اور جب چاہیں واپس آئیں۔')}</p></section><section className="qaida-unit-grid">{units.map((u,i)=><button className={progress.includes(i+1)?'qaida-unit-card practiced':'qaida-unit-card'} key={i} onClick={()=>open(i+1)}><span className="qaida-unit-number">{String(i+1).padStart(2,'0')}</span><span className="qaida-unit-copy"><strong>{tr(language,u[0],u[1])}</strong><small>{t('Open lesson','سبق کھولیں')}</small></span>{progress.includes(i+1)?<Check size={17}/>:<ChevronRight size={17}/>}</button>)}</section><section className="qaida-skip-note"><LockOpen size={18}/><p lang={language} dir={language==='ur'?'rtl':'ltr'}>{t('Already comfortable reading Arabic? You can skip this stage and begin Muqaddama.','کیا آپ پہلے سے عربی پڑھ سکتے ہیں؟ اس مرحلے کو چھوڑ کر مقدمہ شروع کر سکتے ہیں۔')}</p><a href="#/muqaddama">{t('Go to Muqaddama','مقدمہ شروع کریں')} <ArrowRight size={15}/></a></section></>:<><section className="qaida-lesson-head"><button className="qaida-back-button" onClick={()=>{setActive(null);window.location.hash='#/pre-level-1'}}><ArrowLeft size={15}/>{t('All units','تمام اسباق')}</button><span className="section-kicker">{t('UNIT','سبق')} {String(active).padStart(2,'0')} / 22</span><h1>{title}</h1><p lang={language} dir={language==='ur'?'rtl':'ltr'}>{tr(language,lesson?.goal||'Loading lesson…',goalsUr[active-1]||lesson?.goal||'')}</p></section>{loading||!lesson?<div className="qaida-loading" role="status">{t('Preparing this lesson…','سبق تیار ہو رہا ہے…')}</div>:<><section className="qaida-teach-card"><div className="qaida-teach-card-head"><span className="qaida-teach-icon"><BookOpen size={18}/></span><div><span className="section-kicker">{t('NOTICE AND LEARN','دیکھیں اور سیکھیں')}</span><p lang={language} dir={language==='ur'?'rtl':'ltr'}>{tr(language,lesson.note,notesUr[active-1]||lesson.note)}</p></div></div><div className="qaida-example-grid">{lesson.examples.map((ex,i)=><article className="qaida-example" key={i}><b lang="ar" dir="rtl">{ex.arabic}</b><span>{ex.transliteration}</span><small>{language==='ur'?t('Repeat the sound','آواز دہرائیں'):ex.meaning}</small><button aria-label={t('Hear Arabic','عربی سنیں')} onClick={()=>speakArabic(ex.arabic,language,setVoiceStatus)}><Volume2 size={15}/></button></article>)}</div>{lesson.ladder&&lesson.ladder.length>0&&<section className="qaida-sound-ladder"><div className="qaida-sound-ladder-heading"><span className="section-kicker">{t('BUILD SOUNDS AND WORDS','آوازیں اور الفاظ بنائیں')}</span><strong>{ladderStep+1} / {lesson.ladder.length}</strong></div><div className="qaida-sound-ladder-steps">{lesson.ladder.map((step,index)=><button type="button" key={step.title} className={ladderStep===index?'selected':''} aria-current={ladderStep===index?'step':undefined} onClick={()=>setLadderStep(index)}><span>{String(index+1).padStart(2,'0')}</span><strong>{tr(language,step.title,step.titleUr)}</strong></button>)}</div><article className="qaida-sound-ladder-current"><h3>{tr(language,lesson.ladder[ladderStep].title,lesson.ladder[ladderStep].titleUr)}</h3><p lang={language} dir={language==='ur'?'rtl':'ltr'}>{tr(language,lesson.ladder[ladderStep].note,lesson.ladder[ladderStep].noteUr)}</p><div className="qaida-sound-ladder-forms">{lesson.ladder[ladderStep].forms.map((form,index)=><button type="button" key={form} onClick={()=>speakArabic(form,language,setVoiceStatus)}><b lang="ar" dir="rtl">{form}</b><span>{lesson.ladder?.[ladderStep].latin[index]}</span><small>{lesson.ladder?.[ladderStep].labels[index]}</small><Volume2 size={14}/></button>)}</div><div className="qaida-sound-ladder-nav"><button type="button" disabled={ladderStep===0} onClick={()=>setLadderStep(value=>value-1)}><ArrowLeft size={14}/>{t('Previous step','پچھلا مرحلہ')}</button><button type="button" disabled={ladderStep===lesson.ladder.length-1} onClick={()=>setLadderStep(value=>value+1)}>{t('Next step','اگلا مرحلہ')}<ArrowRight size={14}/></button></div></article></section>}</section><section className="qaida-check-card"><span className="section-kicker">{t('QUICK CHECK','مختصر جائزہ')}</span><h2 lang={language} dir={language==='ur'?'rtl':'ltr'}>{tr(language,lesson.prompt,promptsUr[active-1]||lesson.prompt)}</h2><div className="qaida-answer-options">{lesson.options.map(option=><button key={option} className={choice===option?'selected':''} onClick={()=>{setChoice(option);setChecked(false)}} lang="ar" dir="rtl">{option}</button>)}</div>{!checked?<button className="qaida-check-button" disabled={!choice} onClick={()=>setChecked(true)}>{t('Check answer','جواب دیکھیں')}</button>:<p className={choice===lesson.answer?'qaida-answer-correct':'qaida-answer-retry'} role="status">{choice===lesson.answer?t('Correct — well done!','درست جواب — بہت خوب!'):t('Not quite. Listen, look again, and try once more.','ابھی درست نہیں۔ دوبارہ سنیں، دیکھیں اور کوشش کریں۔')}</p>}</section><div className="qaida-lesson-actions"><button onClick={previous} disabled={active===1}><ArrowLeft size={15}/>{t('Previous','پچھلا')}</button><button className="qaida-practised-button" onClick={markPractised}><Check size={15}/>{progress.includes(active)?t('Practised','مشق ہو چکی'):t('Mark practised','مشق مکمل کریں')}</button><button onClick={next} disabled={active===22}>{t('Next unit','اگلا سبق')}<ArrowRight size={15}/></button></div>{voiceStatus&&<p className="qaida-voice-status" role="status" lang={language} dir={language==='ur'?'rtl':'ltr'}>{voiceStatus}</p>}<div className="qaida-teacher-note" lang={language} dir={language==='ur'?'rtl':'ltr'}>{t('Teacher note: this is an original digital practice pathway. System speech is synthetic. A qualified teacher should review articulation, recitation rules, and your reading before you consider a skill mastered.','استاد کے لیے نوٹ: یہ اصل ڈیجیٹل مشقی نصاب ہے۔ سسٹم کی آواز مصنوعی ہے۔ مخارج، تجوید اور آپ کی قرأت کی جانچ کسی ماہر استاد سے کروائیں۔')}</div></>}</>}
   <footer className="qaida-footer"><span>{t('Small, steady practice builds confident reading.','مسلسل تھوڑی مشق سے پراعتماد قرأت بنتی ہے۔')}</span><a href="#/muqaddama">{t('Next stage: Muqaddama','اگلا مرحلہ: مقدمہ')} <ArrowRight size={14}/></a></footer>
  </main>
 </div>
}
