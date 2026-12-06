import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronRight, Volume2 } from 'lucide-react'
import { LanguageSwitcher, tr, useUiLanguage } from './i18n'
import type { ScenePack } from './muqaddama/types'

type Loader=()=>Promise<{scene:ScenePack}>
const loaders:Record<string,Loader>={
 classroom:()=>import('./muqaddama/scenes/classroom'),home:()=>import('./muqaddama/scenes/home'),kitchen:()=>import('./muqaddama/scenes/kitchen'),bedroom:()=>import('./muqaddama/scenes/bedroom'),family:()=>import('./muqaddama/scenes/family'),masjid:()=>import('./muqaddama/scenes/masjid'),market:()=>import('./muqaddama/scenes/market'),dining:()=>import('./muqaddama/scenes/dining'),produce:()=>import('./muqaddama/scenes/produce'),animals:()=>import('./muqaddama/scenes/animals'),nature:()=>import('./muqaddama/scenes/nature'),body:()=>import('./muqaddama/scenes/body'),clothing:()=>import('./muqaddama/scenes/clothing'),transport:()=>import('./muqaddama/scenes/transport'),public:()=>import('./muqaddama/scenes/public')
}
const manifest=[
 ['classroom','Classroom','کلاس روم','🏫','Learning tools and classroom objects','تعلیمی سامان اور کلاس روم کی اشیاء'],['home','Home & living room','گھر اور بیٹھک','🏠','Rooms and household objects','گھر کے کمرے اور روزمرہ اشیاء'],['kitchen','Kitchen','باورچی خانہ','🍳','Utensils and appliances','برتن اور باورچی خانے کے آلات'],['bedroom','Bedroom & bathroom','سونے کا کمرہ اور غسل خانہ','🛏️','Personal care and bedroom objects','ذاتی صفائی اور سونے کے کمرے کی اشیاء'],['family','Family & people','خاندان اور لوگ','👨‍👩‍👧','Family members and people','خاندان کے افراد اور لوگ'],['masjid','Masjid & learning circle','مسجد اور درس گاہ','🕌','A place to pray and learn','عبادت اور علم حاصل کرنے کی جگہ'],['market','Market & shop','بازار اور دکان','🛒','People and objects when shopping','خریداری کے وقت لوگ اور اشیاء'],['dining','Food & dining','کھانا اور دسترخوان','🍽️','Meals and everyday food','روزمرہ کھانے اور غذائیں'],['produce','Fruit & vegetables','پھل اور سبزیاں','🥕','Fresh produce','تازہ پھل اور سبزیاں'],['animals','Animals & farm','جانور اور کھیت','🐄','Animals around us','ہمارے اردگرد کے جانور'],['nature','Garden & nature','باغ اور فطرت','🌳','Plants and the natural world','پودے اور قدرتی دنیا'],['body','Body & health','جسم اور صحت','🫀','Body parts and wellbeing','جسم کے حصے اور صحت'],['clothing','Clothes & personal items','لباس اور ذاتی اشیاء','👕','What we wear and carry','لباس اور ذاتی استعمال کی چیزیں'],['transport','Street & transport','سڑک اور سواری','🚗','Vehicles and roads','گاڑیاں اور سڑکیں'],['public','Public places','عوامی مقامات','🏥','Places around town','شہر کے مختلف مقامات']
] as const
const progressKey='muqaddama-scene-progress-v1'
function readProgress():string[]{try{return JSON.parse(localStorage.getItem(progressKey)||'[]') as string[]}catch{return []}}
function speak(text:string,language:string,setStatus:(s:string)=>void){
 if(typeof window==='undefined'||!('speechSynthesis'in window)){setStatus(language==='ur'?'اس براؤزر میں آواز دستیاب نہیں۔':'Speech is not available in this browser.');return}
 const synth=window.speechSynthesis
 const play=(voice:SpeechSynthesisVoice)=>{synth.cancel();const u=new SpeechSynthesisUtterance(text);u.voice=voice;u.lang=voice.lang;u.rate=.8;u.onstart=()=>setStatus(language==='ur'?'عربی آواز چل رہی ہے۔':'Playing Arabic system voice.');u.onerror=()=>setStatus(language==='ur'?'آواز چل نہیں سکی۔':'The system voice could not play.');synth.speak(u)}
 const voice=synth.getVoices().find(v=>v.lang.toLowerCase().startsWith('ar'))
 if(voice){play(voice);return}
 setStatus(language==='ur'?'عربی آوازوں کی فہرست لوڈ ہو رہی ہے…':'Loading Arabic system voices…')
 synth.addEventListener('voiceschanged',()=>{const v=synth.getVoices().find(x=>x.lang.toLowerCase().startsWith('ar'));if(v)play(v);else setStatus(language==='ur'?'عربی آواز نہیں ملی۔ آلے کی ترتیبات میں عربی آواز نصب کریں۔':'No Arabic voice found. Install one in device settings.')},{once:true})
}
export default function MuqaddamaScenes({initialScene=null}:{initialScene:string|null}){
 const {language}=useUiLanguage()
 const t=(en:string,ur:string)=>tr(language,en,ur)
 const [active,setActive]=useState<string|null>(initialScene)
 const [scene,setScene]=useState<ScenePack|null>(null)
 const [loading,setLoading]=useState(false)
 const [progress,setProgress]=useState<string[]>(readProgress)
 const [voiceStatus,setVoiceStatus]=useState('')
 useEffect(()=>{setActive(initialScene)},[initialScene])
 useEffect(()=>{
  if(!active)return
  let alive=true
  setLoading(true);setScene(null)
  const loader=loaders[active]
  if(!loader){setLoading(false);return}
  loader().then(result=>{if(alive)setScene(result.scene)}).catch(()=>{if(alive)setVoiceStatus(t('This scene could not load. Please try again.','یہ منظر لوڈ نہیں ہو سکا۔ دوبارہ کوشش کریں۔'))}).finally(()=>{if(alive)setLoading(false)})
  return()=>{alive=false}
 },[active])
 const open=(slug:string)=>{setActive(slug);window.location.hash=`#/muqaddama/scenes/${slug}`}
 const markDone=()=>{if(!active)return;setProgress(old=>{const next=old.includes(active)?old:[...old,active];try{localStorage.setItem(progressKey,JSON.stringify(next))}catch{};return next})}
 return <div className="app-shell scenes-app">
  <header className="topbar"><a className="brand" href="#/"><span className="brand-mark" lang="ar">عَرَبِيَّة</span><span className="brand-copy"><strong>ARABIC LEARNING</strong><small>{t('Muqaddama · Everyday Arabic','مقدمہ · روزمرہ عربی')}</small></span></a><div className="topbar-right"><LanguageSwitcher/><a className="back-link" href="#/muqaddama">{t('← Muqaddama','← مقدمہ')}</a></div></header>
  <main className="language-page scenes-page">
   <div className="scenes-breadcrumb"><a href="#/">{t('Learning path','سیکھنے کا راستہ')}</a><ChevronRight size={13}/><span>Muqaddama</span><ChevronRight size={13}/><span>{t('Everyday scenes','روزمرہ کے مناظر')}</span></div>
   {active===null?<><section className="scenes-hero"><span className="section-kicker">{t('EXPLORE THE WORLD IN ARABIC','دنیا کو عربی میں پہچانیں')}</span><h1>{t('Learn the words around you.','اپنے اردگرد کی چیزوں کے نام سیکھیں۔')}</h1><p lang={language} dir={language==='ur'?'rtl':'ltr'}>{t('Choose a familiar setting. Open one small vocabulary pack, listen to the Arabic, and practise a natural sentence.','اپنی مانوس جگہ منتخب کریں۔ ایک مختصر لفظی سبق کھولیں، عربی سنیں اور آسان جملے کی مشق کریں۔')}</p><div className="scenes-stats"><strong>15 {t('settings','مناظر')}</strong><strong>60 {t('starter words','ابتدائی الفاظ')}</strong><strong>{progress.length}/15 {t('explored','دیکھے گئے')}</strong></div></section><section className="scene-gallery">{manifest.map((item,i)=><button className={progress.includes(item[0])?'scene-card explored':'scene-card'} key={item[0]} onClick={()=>open(item[0])}><span className="scene-card-visual">{item[3]}</span><span className="scene-card-copy"><small>{t('SCENE','منظر')} {String(i+1).padStart(2,'0')}</small><strong>{tr(language,item[1],item[2])}</strong><em>{tr(language,item[4],item[5])}</em><span>{t('4 starter words','۴ ابتدائی الفاظ')}</span></span>{progress.includes(item[0])?<Check size={17}/>:<ChevronRight size={17}/>}</button>)}</section><p className="scene-library-note" lang={language} dir={language==='ur'?'rtl':'ltr'}>{t('This is the first 60-word scene set. We will expand each setting in reviewed batches toward 150–200 useful words. Arabic forms are learning drafts pending qualified review.','یہ مناظر کے پہلے ۶۰ الفاظ ہیں۔ ہر جگہ کے الفاظ مرحلہ وار بڑھا کر ۱۵۰ تا ۲۰۰ مفید الفاظ تک پہنچائیں گے۔ عربی صیغوں کی ماہر استاد سے جانچ ابھی باقی ہے۔')}</p></>:<><button className="scene-back-button" onClick={()=>{setActive(null);window.location.hash='#/muqaddama/scenes'}}><ArrowLeft size={15}/>{t('All 15 settings','تمام ۱۵ مناظر')}</button>{loading||!scene?<div className="scene-loading" role="status">{t('Loading this setting…','یہ منظر لوڈ ہو رہا ہے…')}</div>:<><section className="scene-detail-hero"><span>{scene.emoji}</span><div><span className="section-kicker">{t('EVERYDAY SCENE','روزمرہ کا منظر')}</span><h1>{tr(language,scene.title,scene.titleUr)}</h1><p lang={language} dir={language==='ur'?'rtl':'ltr'}>{tr(language,scene.description,scene.descriptionUr)}</p></div></section><div className="scene-word-grid">{scene.words.map((word,i)=><article className="scene-word-card" key={word.arabic}><div className="scene-word-top"><span>{word.emoji}</span><small>{t('WORD','لفظ')} {String(i+1).padStart(2,'0')}</small></div><b className="scene-word-arabic" lang="ar" dir="rtl">{word.arabic}</b><span className="scene-word-translit">{word.transliteration}</span><strong className="scene-word-meaning" lang={language} dir={language==='ur'?'rtl':'ltr'}>{tr(language,word.meaning,word.meaningUr)}</strong><div className="scene-word-sentence"><b lang="ar" dir="rtl">{word.sentence}</b><span lang={language} dir={language==='ur'?'rtl':'ltr'}>{tr(language,word.sentenceMeaning,word.sentenceMeaningUr)}</span><button onClick={()=>speak(word.sentence,language,setVoiceStatus)}><Volume2 size={14}/>{t('Hear sentence','جملہ سنیں')}</button></div>{(word.dual||word.plural)&&<details className="scene-number-forms"><summary>{t('One · two · many','واحد · تثنیہ · جمع')}</summary><div><span><small>{t('ONE','واحد')}</small><b lang="ar" dir="rtl">{word.arabic}</b></span>{word.dual&&<span><small>{t('TWO','تثنیہ')}</small><b lang="ar" dir="rtl">{word.dual}</b></span>}{word.plural&&<span><small>{t('MANY','جمع')}</small><b lang="ar" dir="rtl">{word.plural}</b></span>}</div></details>}</article>)}</div><div className="scene-detail-actions"><button onClick={markDone}><Check size={15}/>{progress.includes(active)?t('Scene explored','منظر دیکھ لیا'):t('Mark scene explored','منظر مکمل کریں')}</button><button onClick={()=>{const index=manifest.findIndex(s=>s[0]===active);if(index>=0&&index<manifest.length-1)open(manifest[index+1][0]);else{setActive(null);window.location.hash='#/muqaddama/scenes'}}}>{t('Next setting','اگلا منظر')}<ArrowRight size={15}/></button></div></>}{voiceStatus&&<p className="scene-voice-status" role="status">{voiceStatus}</p>}</>}
   <footer className="scenes-footer"><a href="#/muqaddama">{t('Return to Muqaddama','مقدمہ پر واپس جائیں')}</a><span>{t('See · Hear · Say · Remember','دیکھیں · سنیں · بولیں · یاد رکھیں')}</span></footer>
  </main>
 </div>
}
