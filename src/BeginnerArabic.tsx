import { useState } from 'react'
import { Apple, ArrowLeft, ArrowRight, BookOpen, Cat, Check, ChevronRight, CircleDot, Droplets, Fish, GlassWater, House, MessageCircle, Pencil, RotateCcw, Sparkles, TreePine, UsersRound, Wheat, Volume2 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { LanguageSwitcher, tr, useUiLanguage } from './i18n'

type BeginnerTab = 'speak' | 'patterns' | 'letters' | 'sounds' | 'chat'
type PictureWord = { icon: LucideIcon; image?: string; imageAlt?: string; pluralImage?: string; category: string; arabic: string; latin: string; meaning: string; meaningUr: string; sentence: string; sentenceMeaning: string; sentenceMeaningUr: string; voice: string; dual?: string; plural?: string; gender: 'masculine' | 'feminine' }

const pictureWords: PictureWord[] = [
  { icon:BookOpen, image:'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/OpenBook.jpg/640px-OpenBook.jpg', pluralImage:'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Bookspine.jpg/640px-Bookspine.jpg', imageAlt:'An open book', category:'Classroom', arabic:'كِتَابٌ', latin:'kitābun', meaning:'a book', meaningUr:'ایک کتاب', sentence:'هٰذَا كِتَابٌ.', sentenceMeaning:'This is a book.', sentenceMeaningUr:'یہ ایک کتاب ہے۔', voice:'كِتَابٌ', dual:'كِتَابَانِ', plural:'كُتُبٌ', gender:'masculine' },
  { icon:Apple, image:'https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Single_Apple_on_an_Apple_Tree.jpg/640px-Single_Apple_on_an_Apple_Tree.jpg', pluralImage:'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Apples_fruit.jpg/640px-Apples_fruit.jpg', imageAlt:'A red apple', category:'Food', arabic:'تُفَّاحَةٌ', latin:'tuffāḥatun', meaning:'an apple', meaningUr:'ایک سیب', sentence:'هٰذِهِ تُفَّاحَةٌ.', sentenceMeaning:'This is an apple.', sentenceMeaningUr:'یہ ایک سیب ہے۔', voice:'تُفَّاحَةٌ', dual:'تُفَّاحَتَانِ', plural:'تُفَّاحَاتٌ', gender:'feminine' },
  { icon:Pencil, image:'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/School_Supplies.jpg/640px-School_Supplies.jpg', imageAlt:'School supplies', category:'Classroom', arabic:'قَلَمٌ', latin:'qalamun', meaning:'a pen', meaningUr:'ایک قلم', sentence:'هٰذَا قَلَمٌ.', sentenceMeaning:'This is a pen.', sentenceMeaningUr:'یہ ایک قلم ہے۔', voice:'قَلَمٌ', dual:'قَلَمَانِ', plural:'أَقْلَامٌ', gender:'masculine' },
  { icon:BookOpen, image:'https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/A_school_Bag.jpg/640px-A_school_Bag.jpg', imageAlt:'A school bag on a table', category:'Classroom', arabic:'حَقِيبَةٌ', latin:'ḥaqībatun', meaning:'a bag', meaningUr:'ایک بستہ', sentence:'هٰذِهِ حَقِيبَةٌ.', sentenceMeaning:'This is a bag.', sentenceMeaningUr:'یہ ایک بستہ ہے۔', voice:'حَقِيبَةٌ', dual:'حَقِيبَتَانِ', plural:'حَقَائِبُ', gender:'feminine' },
  { icon:Cat, image:'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Cat_Photo.jpg/640px-Cat_Photo.jpg', pluralImage:'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Two_domestic_cats.jpg/640px-Two_domestic_cats.jpg', imageAlt:'A black cat', category:'Animals', arabic:'قِطَّةٌ', latin:'qiṭṭatun', meaning:'a cat', meaningUr:'ایک بلی', sentence:'هٰذِهِ قِطَّةٌ.', sentenceMeaning:'This is a cat.', sentenceMeaningUr:'یہ ایک بلی ہے۔', voice:'قِطَّةٌ', dual:'قِطَّتَانِ', plural:'قِطَطٌ', gender:'feminine' },
  { icon:UsersRound, image:'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Dog_image.jpg/640px-Dog_image.jpg', imageAlt:'A domestic dog', category:'Animals', arabic:'كَلْبٌ', latin:'kalbun', meaning:'a dog', meaningUr:'ایک کتا', sentence:'هٰذَا كَلْبٌ.', sentenceMeaning:'This is a dog.', sentenceMeaningUr:'یہ ایک کتا ہے۔', voice:'كَلْبٌ', dual:'كَلْبَانِ', plural:'كِلَابٌ', gender:'masculine' },
  { icon:Apple, image:'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Orange_fruit.jpg/640px-Orange_fruit.jpg', pluralImage:'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Oranges_fruit.jpg/640px-Oranges_fruit.jpg', imageAlt:'A fresh orange', category:'Food', arabic:'بُرْتُقَالَةٌ', latin:'burtuqālatun', meaning:'an orange', meaningUr:'ایک مالٹا', sentence:'هٰذِهِ بُرْتُقَالَةٌ.', sentenceMeaning:'This is an orange.', sentenceMeaningUr:'یہ ایک مالٹا ہے۔', voice:'بُرْتُقَالَةٌ', dual:'بُرْتُقَالَتَانِ', plural:'بُرْتُقَالَاتٌ', gender:'feminine' },
  { icon:Apple, image:'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Picture_of_a_Banana.jpg/640px-Picture_of_a_Banana.jpg', imageAlt:'A banana', category:'Food', arabic:'مَوْزَةٌ', latin:'mawzatun', meaning:'a banana', meaningUr:'ایک کیلا', sentence:'هٰذِهِ مَوْزَةٌ.', sentenceMeaning:'This is a banana.', sentenceMeaningUr:'یہ ایک کیلا ہے۔', voice:'مَوْزَةٌ', gender:'feminine' },
  { icon:House, image:'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/SchoolDeskFrontViewWebsterNewYork.jpg/640px-SchoolDeskFrontViewWebsterNewYork.jpg', imageAlt:'A wooden school desk', category:'Classroom', arabic:'مَكْتَبٌ', latin:'maktabun', meaning:'a desk', meaningUr:'ایک میز', sentence:'هٰذَا مَكْتَبٌ.', sentenceMeaning:'This is a desk.', sentenceMeaningUr:'یہ ایک میز ہے۔', voice:'مَكْتَبٌ', dual:'مَكْتَبَانِ', plural:'مَكَاتِبُ', gender:'masculine' },
  { icon:House, image:'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Wooden_Dining_Chair.jpg/640px-Wooden_Dining_Chair.jpg', imageAlt:'A wooden dining chair', category:'Home', arabic:'كُرْسِيٌّ', latin:'kursiyyun', meaning:'a chair', meaningUr:'ایک کرسی', sentence:'هٰذَا كُرْسِيٌّ.', sentenceMeaning:'This is a chair.', sentenceMeaningUr:'یہ ایک کرسی ہے۔', voice:'كُرْسِيٌّ', dual:'كُرْسِيَّانِ', plural:'كَرَاسِيُّ', gender:'masculine' },
  { icon:TreePine, image:'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Tree_image.jpg/640px-Tree_image.jpg', imageAlt:'A tree with pink flowers', category:'Nature', arabic:'شَجَرَةٌ', latin:'shajaratun', meaning:'a tree', meaningUr:'ایک درخت', sentence:'هٰذِهِ شَجَرَةٌ.', sentenceMeaning:'This is a tree.', sentenceMeaningUr:'یہ ایک درخت ہے۔', voice:'شَجَرَةٌ', dual:'شَجَرَتَانِ', plural:'أَشْجَارٌ', gender:'feminine' },
  { icon:CircleDot, image:'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Car_Photography.jpg/640px-Car_Photography.jpg', imageAlt:'A car photographed from the front', category:'Transport', arabic:'سَيَّارَةٌ', latin:'sayyāratun', meaning:'a car', meaningUr:'ایک گاڑی', sentence:'هٰذِهِ سَيَّارَةٌ.', sentenceMeaning:'This is a car.', sentenceMeaningUr:'یہ ایک گاڑی ہے۔', voice:'سَيَّارَةٌ', dual:'سَيَّارَتَانِ', plural:'سَيَّارَاتٌ', gender:'feminine' },
  { icon:GlassWater, image:'https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Glass-of-water.jpg/640px-Glass-of-water.jpg', imageAlt:'A clear glass filled with water', category:'Food', arabic:'كَأْسٌ', latin:'kaʾsun', meaning:'a drinking glass', meaningUr:'ایک گلاس', sentence:'هٰذَا كَأْسٌ.', sentenceMeaning:'This is a glass.', sentenceMeaningUr:'یہ ایک گلاس ہے۔', voice:'كَأْسٌ', dual:'كَأْسَانِ', plural:'كُؤُوسٌ', gender:'masculine' },
  { icon:Droplets, image:'https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Glass-of-water.jpg/640px-Glass-of-water.jpg', imageAlt:'Water in a glass', category:'Food', arabic:'مَاءٌ', latin:'māʾun', meaning:'water', meaningUr:'پانی', sentence:'هٰذَا مَاءٌ.', sentenceMeaning:'This is water.', sentenceMeaningUr:'یہ پانی ہے۔', voice:'مَاءٌ', gender:'masculine' },
  { icon:Wheat, image:'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Sourdough_Bread_Loaf.jpg/640px-Sourdough_Bread_Loaf.jpg', imageAlt:'A freshly baked loaf of bread', category:'Food', arabic:'رَغِيفٌ', latin:'raghīfun', meaning:'a loaf of bread', meaningUr:'روٹی کا ایک ٹکڑا', sentence:'هٰذَا رَغِيفٌ.', sentenceMeaning:'This is a loaf of bread.', sentenceMeaningUr:'یہ روٹی کا ایک ٹکڑا ہے۔', voice:'رَغِيفٌ', dual:'رَغِيفَانِ', plural:'أَرْغِفَةٌ', gender:'masculine' },
  { icon:Fish, image:'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Fish_%282%29.jpg/640px-Fish_%282%29.jpg', imageAlt:'A fish swimming in an aquarium', category:'Animals', arabic:'سَمَكَةٌ', latin:'samakah', meaning:'a fish', meaningUr:'ایک مچھلی', sentence:'هٰذِهِ سَمَكَةٌ.', sentenceMeaning:'This is a fish.', sentenceMeaningUr:'یہ ایک مچھلی ہے۔', voice:'سَمَكَةٌ', dual:'سَمَكَتَانِ', plural:'أَسْمَاكٌ', gender:'feminine' },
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

type ChatRound = { icon:LucideIcon; image?:string; alt?:string; prompt:string; meaning:string; choices:readonly (readonly [string,string,boolean])[] }

const chatRounds: readonly ChatRound[] = [
  { icon:BookOpen, image:'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/OpenBook.jpg/640px-OpenBook.jpg', alt:'An open book', prompt:'مَا هٰذَا؟', meaning:'What is this?', choices:[['هٰذَا كِتَابٌ.','This is a book.',true],['هٰذِهِ تُفَّاحَةٌ.','This is an apple.',false],['أَنَا طَالِبٌ.','I am a student.',false]] },
  { icon:Apple, image:'https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Single_Apple_on_an_Apple_Tree.jpg/640px-Single_Apple_on_an_Apple_Tree.jpg', alt:'A red apple', prompt:'مَا هٰذِهِ؟', meaning:'What is this?', choices:[['هٰذَا بَيْتٌ.','This is a house.',false],['هٰذِهِ تُفَّاحَةٌ.','This is an apple.',true],['هُمْ أَصْدِقَاءُ.','They are friends.',false]] },
  { icon:UsersRound, prompt:'مَنْ هٰؤُلَاءِ؟', meaning:'Who are these?', choices:[['هٰؤُلَاءِ طُلَّابٌ.','These are students.',true],['ذٰلِكَ بَابٌ.','That is a door.',false],['هٰذَا قَلَمٌ.','This is a pen.',false]] },
  { icon:UsersRound, prompt:'مَنْ هُمْ؟', meaning:'Who are they?', choices:[['نَحْنُ طُلَّابٌ.','We are students.',false],['هُمْ أَصْدِقَاءُ.','They are friends.',true],['هٰذِهِ قِطَّةٌ.','This is a cat.',false]] },
  { icon:UsersRound, prompt:'مَنْ نَحْنُ؟', meaning:'Who are we?', choices:[['نَحْنُ طُلَّابٌ.','We are students.',true],['هٰذَا كِتَابٌ.','This is a book.',false],['تِلْكَ شَجَرَةٌ.','That is a tree.',false]] },
  { icon:Apple, image:'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Apples_fruit.jpg/640px-Apples_fruit.jpg', alt:'Several apples', prompt:'مَا هٰذِهِ؟', meaning:'What are these?', choices:[['هٰذِهِ تُفَّاحَاتٌ.','These are apples.',true],['هٰذَا تُفَّاحَةٌ.','This is an apple.',false],['هُمْ أَصْدِقَاءُ.','They are friends.',false]] }
  ,{ icon:Cat, image:'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Two_domestic_cats.jpg/640px-Two_domestic_cats.jpg', alt:'Two cats', prompt:'مَا هَاتَانِ؟', meaning:'What are these two?', choices:[['هَاتَانِ قِطَّتَانِ.','These are two cats.',true],['هٰذِهِ قِطَّةٌ.','This is a cat.',false],['هٰذَا كَلْبٌ.','This is a dog.',false]] }
  ,{ icon:UsersRound, prompt:'مَنْ هٰذَا؟', meaning:'Who is this?', choices:[['هٰذَا طَالِبٌ.','This is a male student.',true],['هٰذِهِ طَالِبَةٌ.','This is a female student.',false],['هٰؤُلَاءِ طُلَّابٌ.','These are students.',false]] }
  ,{ icon:UsersRound, prompt:'مَنْ هٰذِهِ؟', meaning:'Who is this?', choices:[['هٰذِهِ طَالِبَةٌ.','This is a female student.',true],['هٰذَا طَالِبٌ.','This is a male student.',false],['هُمْ أَصْدِقَاءُ.','They are friends.',false]] }
] as const

const beginnerUrdu:Record<string,string> = {
 'What is this?':'یہ کیا ہے؟','This is a book.':'یہ ایک کتاب ہے۔','This is an apple.':'یہ ایک سیب ہے۔','I am a student.':'میں طالب علم ہوں۔','Who are these?':'یہ کون ہیں؟','These are students.':'یہ طلبہ ہیں۔','That is a door.':'وہ دروازہ ہے۔','This is a pen.':'یہ ایک قلم ہے۔','Who are they?':'وہ کون ہیں؟','We are students.':'ہم طلبہ ہیں۔','They are friends.':'وہ دوست ہیں۔','That is a tree.':'وہ ایک درخت ہے۔','What are these?':'یہ کیا ہیں؟','These are apples.':'یہ سیب ہیں۔','What are these two?':'یہ دو کیا ہیں؟','These are two cats.':'یہ دو بلیاں ہیں۔','This is a cat.':'یہ ایک بلی ہے۔','This is a dog.':'یہ ایک کتا ہے۔','Who is this?':'یہ کون ہے؟','This is a male student.':'یہ ایک طالب علم ہے۔','This is a female student.':'یہ ایک طالبہ ہے۔','Good try. Look at the picture again and listen to the question.':'اچھی کوشش۔ تصویر دوبارہ دیکھیں اور سوال سنیں۔','أَحْسَنْتَ! That reply fits the picture. Say it aloud once more.':'أَحْسَنْتَ! یہ جواب تصویر کے مطابق ہے۔ اسے ایک بار پھر بلند آواز سے بولیں۔','Arabic system speech is not available in this browser.':'اس براؤزر میں عربی کی سسٹم آواز دستیاب نہیں۔','Using your device’s Arabic system voice.':'آپ کے آلے کی عربی سسٹم آواز استعمال ہو رہی ہے۔','Loading your device’s voice list…':'آپ کے آلے کی آوازوں کی فہرست لوڈ ہو رہی ہے…','No Arabic voice was found yet. If pronunciation is unavailable, install an Arabic text-to-speech voice in device settings.':'ابھی عربی آواز نہیں ملی۔ اگر تلفظ کی آواز دستیاب نہ ہو تو آلے کی ترتیبات میں عربی ٹیکسٹ ٹو اسپیچ آواز نصب کریں۔','No Arabic voice was found. Install an Arabic text-to-speech voice in device settings; the browser may use its default voice meanwhile.':'عربی آواز نہیں ملی۔ آلے کی ترتیبات میں عربی ٹیکسٹ ٹو اسپیچ آواز نصب کریں؛ فی الحال براؤزر اپنی طے شدہ آواز استعمال کر سکتا ہے۔'
}
const tabLabels: { id: BeginnerTab; label: [string,string]; detail: [string,string] }[] = [
  { id:'speak', label:['Picture vocabulary','تصویری الفاظ'], detail:['See, hear, and say','دیکھیں، سنیں اور بولیں'] },
  { id:'patterns', label:['One, two, and many','واحد، تثنیہ اور جمع'], detail:['Singular, dual, plural, male, female','واحد، تثنیہ، جمع، مذکر، مؤنث'] },
  { id:'chat', label:['Play the picture chat','تصویری گفتگو'], detail:['Look, listen, and answer','دیکھیں، سنیں اور جواب دیں'] },
  { id:'letters', label:['Learn Alif Bā','الف با سیکھیں'], detail:['Letters, sounds, and examples','حروف، آوازیں اور مثالیں'] },
  { id:'sounds', label:['Build sounds and words','آوازیں اور الفاظ بنائیں'], detail:['A Qaida-style sound ladder','قاعدہ طرز کی صوتی مشق'] },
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
  const { language } = useUiLanguage()
  const t = (en:string,ur:string) => tr(language,en,ur)
  const loc = (text:string) => language==='ur' ? (beginnerUrdu[text]||text) : text
  const [categoryFilter,setCategoryFilter] = useState('All')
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
  const visibleWords = categoryFilter==='All' ? pictureWords : pictureWords.filter(word=>word.category===categoryFilter)
  const chatComplete = round >= chatRounds.length
  const markDone = (key: string) => setDone(old => {
    const next = old.includes(key) ? old : [...old, key]
    localStorage.setItem('arabic-zero-beginner-progress', JSON.stringify(next))
    return next
  })
  const say = (text: string) => speakArabic(text, setMessage)
  const chooseReply = (choice: readonly [string,string,boolean]) => {
    if (!choice[2]) { setFeedback(t('Good try. Look at the picture again and listen to the question.','اچھی کوشش۔ تصویر دوبارہ دیکھیں اور سوال سنیں۔')); return }
    setFeedback(t('أَحْسَنْتَ! That reply fits the picture. Say it aloud once more.','أَحْسَنْتَ! یہ جواب تصویر کے مطابق ہے۔ اسے ایک بار پھر بلند آواز سے بولیں۔'))
    setScore(value => value + 1)
    setRound(value => value + 1)
  }
  const restartChat = () => { setRound(0); setScore(0); setFeedback('') }

  return <div className="app-shell beginner-app">
    <header className="topbar"><a className="brand" href="#/"><span className="brand-mark" lang="ar" dir="rtl">عَرَبِيَّة</span><span className="brand-copy"><strong>ARABIC LEARNING</strong><small>{t("Start from zero · no grammar required","بالکل ابتدا سے · قواعد کے بغیر")}</small></span></a><div className="topbar-right"><LanguageSwitcher/><a className="back-link" href="#/">{t("← Learning path","← سیکھنے کا راستہ")}</a></div></header>
    <main className="language-page beginner-page">
      <div className="eyebrow">{t("MUQADDAMA · THE FOUNDATIONAL LECTURE SERIES","مقدمہ · بنیادی اسباق کا سلسلہ")}</div>
      <h1>{t("Your first steps in Arabic.","عربی میں آپ کے پہلے قدم۔")}</h1>
      <p className="language-page-lead" lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("No grammar terms. No memorising tables. Look at a photograph, hear a sound, say a little Arabic, and build confidence one small step at a time.","قواعد کی اصطلاحات یا جدول یاد کرنے کی ضرورت نہیں۔ تصویر دیکھیں، آواز سنیں، عربی بولیں اور آہستہ آہستہ اعتماد پیدا کریں۔")}</p>
      <div className="beginner-overview">
        <div><Sparkles/><span><strong>{t("Start with meaning","معنی سے آغاز کریں")}</strong><small>{t("See it · hear it · say it","دیکھیں · سنیں · بولیں")}</small></span></div>
        <div><BookOpen/><span><strong>{t("Learn the letters","حروف سیکھیں")}</strong><small>{t("Only if you need them","اگر ضرورت ہو")}</small></span></div>
        <div><MessageCircle/><span><strong>{t("Play and respond","کھیلیں اور جواب دیں")}</strong><small>{t("Practice in a friendly chat","آسان گفتگو میں مشق کریں")}</small></span></div>
      </div>
      <a className="scene-library-entry" href="#/muqaddama/scenes"><span className="scene-library-entry-icon">🏡</span><span><strong>{t("Explore 15 everyday settings","روزمرہ کے ۱۵ مناظر دیکھیں")}</strong><small>{t("Classroom · home · masjid · market · nature and more","کلاس روم · گھر · مسجد · بازار · فطرت اور بہت کچھ")}</small></span><ChevronRight size={17}/></a>
      <nav className="beginner-tabs" aria-label="Beginner learning sections">
        {tabLabels.map(item=><button type="button" key={item.id} className={tab===item.id?'active':''} aria-pressed={tab===item.id} onClick={()=>{setTab(item.id);setMessage('')}}><strong>{t(item.label[0],item.label[1])}</strong><small>{t(item.detail[0],item.detail[1])}</small></button>)}
      </nav>
      <div className="beginner-progress"><span>{done.length} {t("of 5 Muqaddama areas explored","میں سے ۵ بنیادی حصے دیکھے گئے")}</span><div><i style={{width:(done.length/5*100)+'%'}}/></div></div>

      {tab==='speak'&&<section className="beginner-section-card">
        <div className="beginner-section-heading"><span className="beginner-step">01</span><div><span className="section-kicker">{t("LOOK · LISTEN · SAY","دیکھیں · سنیں · بولیں")}</span><h2>{t("What can you see?","آپ کیا دیکھ سکتے ہیں؟")}</h2><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Each photograph gives you one useful word and one very short sentence. Open the number strip to see one, two, and many.","ہر تصویر کے ساتھ ایک مفید لفظ اور مختصر جملہ ہے۔ واحد، تثنیہ اور جمع دیکھنے کے لیے نیچے والا حصہ کھولیں۔")}</p></div></div>
        <div className="vocabulary-filter-row" aria-label="Vocabulary categories">{[['All','All','تمام'],['Classroom','Classroom','کلاس روم'],['Home','Home','گھر'],['Food','Food','کھانا'],['Animals','Animals','جانور'],['Nature','Nature','فطرت'],['Transport','Transport','سواری']].map(([value,label,ur])=><button type="button" key={value} className={categoryFilter===value?'active':''} onClick={()=>setCategoryFilter(value)}>{t(label,ur)}</button>)}<a className="photo-credit-link" href="https://github.com/mahashemi/SarfMastery/blob/main/docs/IMAGE_ATTRIBUTIONS.md" target="_blank" rel="noreferrer">{t('Photo credits','تصویروں کے ماخذ')}</a></div>
        <div className="picture-word-grid">{visibleWords.map((word,i)=><article className="picture-word-card" key={word.arabic}>
          <div className="picture-art">{word.image?<img src={word.image} alt={word.imageAlt||word.meaning} loading="lazy" decoding="async" width="720" height="480"/>:<word.icon size={43} strokeWidth={1.45}/>}</div>
          <div className="picture-word-content"><span className="picture-index">{t('WORD','لفظ')} {String(i+1).padStart(2,'0')}</span><b lang="ar" dir="rtl">{word.arabic}</b><small dir="ltr">{word.latin}</small><span className="picture-meaning" lang={language} dir={language==='ur'?'rtl':'ltr'}>{t(word.meaning,word.meaningUr)}</span><span className="word-gender-badge">{word.gender==='masculine'?t("Masculine noun","اسم مذکر"):t("Feminine noun","اسم مؤنث")}</span>
            <div className="picture-sentence"><strong lang="ar" dir="rtl">{word.sentence}</strong><span lang={language} dir={language==='ur'?'rtl':'ltr'}>{t(word.sentenceMeaning,word.sentenceMeaningUr)}</span><button type="button" onClick={()=>say(word.sentence)} aria-label={'Hear '+word.sentenceMeaning}><Volume2 size={15}/> {t('Hear sentence','جملہ سنیں')}</button></div>
            <details className="word-number-forms"><summary>{t('One · two · many','ایک · دو · بہت سے')}</summary><div><span>{t('ONE','واحد')}<b lang="ar" dir="rtl">{word.arabic}</b></span>{word.dual&&<span>{t('TWO','تثنیہ')}<b lang="ar" dir="rtl">{word.dual}</b></span>}{word.plural&&<span>{t('MANY','جمع')}<b lang="ar" dir="rtl">{word.plural}</b></span>}</div></details>
          </div><button type="button" className="picture-word-audio" onClick={()=>say(word.voice)} aria-label={'Hear '+word.meaning}><Volume2 size={16}/></button>
        </article>)}</div><div className="beginner-language-notice"><strong>{t("Notice the little patterns","چھوٹے فرق پر غور کریں")}</strong><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("You will hear different ways to say this, that, we, and they. For now, learn each sentence as a complete expression. You do not need to study a grammar rule.","آپ یہ، وہ، ہم اور وہ سب کہنے کے مختلف طریقے سنیں گے۔ ابھی ہر جملے کو مکمل اظہار کے طور پر سیکھیں؛ قواعد یاد کرنا ضروری نہیں۔")}</p></div>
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

      {tab==='patterns'&&<section className="beginner-section-card pattern-lab">
        <div className="beginner-section-heading"><span className="beginner-step">02</span><div><span className="section-kicker">{t('NOTICE THE PATTERN','انداز کو پہچانیں')}</span><h2>{t('One, two, and many','ایک، دو اور بہت سے')}</h2><p lang={language} dir={language==='ur'?'rtl':'ltr'}>{t('Look at the photographs. One object, two objects, and a group often use different Arabic word forms. Learn them as useful expressions first.','تصویریں دیکھیں۔ ایک چیز، دو چیزیں اور کئی چیزوں کے لیے عربی میں مختلف الفاظ آتے ہیں۔ پہلے انہیں مفید الفاظ کے طور پر یاد کریں۔')}</p></div></div>
        <div className="number-pattern-grid">{pictureWords.filter(word=>word.dual&&word.plural&&word.pluralImage).map(word=><article className="number-pattern-card" key={word.arabic}><div className="number-pattern-images"><figure><img src={word.image} alt={word.imageAlt} loading="lazy" decoding="async"/><figcaption>{t('ONE','ایک')}</figcaption></figure><figure><img src={word.pluralImage} alt={word.plural==='كُتُبٌ'?'A stack of books':word.plural==='تُفَّاحَاتٌ'?'Several apples':'Two cats'} loading="lazy" decoding="async"/><figcaption>{t('MANY','بہت سے')}</figcaption></figure></div><div className="number-pattern-forms"><span><small>{t('ONE','واحد')}</small><b lang="ar" dir="rtl">{word.arabic}</b></span><span><small>{t('TWO','تثنیہ')}</small><b lang="ar" dir="rtl">{word.dual}</b></span><span><small>{t('MANY','جمع')}</small><b lang="ar" dir="rtl">{word.plural}</b></span></div><p>{t(word.meaning,word.meaningUr)}</p><button onClick={()=>say(word.arabic+'، '+word.dual+'، '+word.plural)}><Volume2 size={14}/> {t('Listen to all three','تینوں سنیں')}</button></article>)}</div>
        <div className="pattern-agreement-note"><strong>{t("A useful picture clue","تصویر سے ایک مفید اشارہ")}</strong><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("For groups of non-human things, Arabic often uses a feminine singular pointer. Learn a phrase like هٰذِهِ كُتُبٌ as a whole; the formal explanation can wait.","غیر انسانی چیزوں کے جمع گروہ کے لیے عربی میں اکثر مؤنث واحد اشارہ استعمال ہوتا ہے۔ هٰذِهِ كُتُبٌ جیسے جملے کو مکمل یاد کریں؛ قواعد کی وضاحت بعد میں ہوگی۔")}</p></div><div className="gender-pattern-card"><div><span className="section-kicker">{t('PEOPLE · MASCULINE AND FEMININE','لوگ · مذکر اور مؤنث')}</span><h3>{t('Meet people in pairs','لوگوں کے الفاظ جوڑوں میں سیکھیں')}</h3><p lang={language} dir={language==='ur'?'rtl':'ltr'}>{t('The examples introduce male and female forms through common people words. Notice the pairs; you do not need a grammar lecture yet.','ان مثالوں میں مرد اور عورت کے لیے الفاظ کے جوڑے دیکھیں۔ فرق کو پہچانیں؛ ابھی قواعد کا درس ضروری نہیں۔')}</p></div><div className="gender-pair-grid">{[
          {m:'طَالِبٌ',f:'طَالِبَةٌ',dm:'طَالِبَانِ',df:'طَالِبَتَانِ',mp:'طُلَّابٌ',fp:'طَالِبَاتٌ',en:'student',ur:'طالب علم'},
          {m:'مُعَلِّمٌ',f:'مُعَلِّمَةٌ',dm:'مُعَلِّمَانِ',df:'مُعَلِّمَتَانِ',mp:'مُعَلِّمُونَ',fp:'مُعَلِّمَاتٌ',en:'teacher',ur:'استاد'},
          {m:'وَلَدٌ',f:'بِنْتٌ',dm:'وَلَدَانِ',df:'بِنْتَانِ',mp:'أَوْلَادٌ',fp:'بَنَاتٌ',en:'child',ur:'بچہ'},
          {m:'رَجُلٌ',f:'اِمْرَأَةٌ',dm:'رَجُلَانِ',df:'اِمْرَأَتَانِ',mp:'رِجَالٌ',fp:'نِسَاءٌ',en:'adult',ur:'بالغ فرد'}
        ].map(pair=><article key={pair.m}><span className="gender-avatar"><UsersRound size={25}/></span><div><small>{t('MALE','مذکر')}</small><b lang="ar" dir="rtl">{pair.m}</b><small>{t('FEMALE','مؤنث')}</small><b lang="ar" dir="rtl">{pair.f}</b><small>{t('PLURAL FORMS','جمع')}</small><span lang="ar" dir="rtl">{pair.mp} · {pair.fp}</span><p>{t(pair.en,pair.ur)}</p></div></article>)}</div></div>
        <button className="beginner-complete" onClick={()=>markDone('patterns')}><Check size={16}/> {done.includes('patterns')?t('Area explored','یہ حصہ دیکھا گیا'):t('Mark this area explored','اس حصے کو مکمل شدہ نشان زد کریں')}</button>
      </section>}
      {tab==='chat'&&<section className="beginner-section-card">
        <div className="beginner-section-heading"><span className="beginner-step">02</span><div><span className="section-kicker">{t("PICTURE CHAT · YOUR TURN","تصویری گفتگو · آپ کی باری")}</span><h2>{t("Can you answer the picture?","کیا آپ تصویر کا جواب دے سکتے ہیں؟")}</h2><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Person 1 asks a simple question. Look at the picture and answer as Person 2. Listen first, then choose.","شخص ۱ آسان سوال پوچھتا ہے۔ تصویر دیکھیں اور شخص ۲ کے طور پر جواب دیں۔ پہلے سنیں، پھر منتخب کریں۔")}</p></div></div>
        <div className="picture-chat-shell"><div className="picture-chat-top"><span><MessageCircle size={16}/> {t("PERSON 1 · PARTNER","شخص ۱ · ساتھی")}</span><small>{chatComplete?t("Finished","مکمل"):`${t("Question","سوال")} ${round+1} ${t("of","میں سے")} ${chatRounds.length}`}</small></div>
          {!chatComplete?<><div className="picture-chat-scene"><span>{currentRound.image?<img src={currentRound.image} alt={currentRound.alt||currentRound.meaning} loading="lazy" decoding="async"/>:<currentRound.icon size={48} strokeWidth={1.45}/>}</span><div><b lang="ar" dir="rtl">{currentRound.prompt}</b><small lang={language} dir={language==="ur"?"rtl":"ltr"}>{loc(currentRound.meaning)}</small><button onClick={()=>say(currentRound.prompt)}><Volume2 size={14}/> {t("Listen to the question","سوال سنیں")}</button></div></div><div className="picture-chat-replies"><span>{t("PERSON 2 · YOU — CHOOSE YOUR REPLY","شخص ۲ · آپ — اپنا جواب منتخب کریں")}</span>{currentRound.choices.map((choice,i)=><button key={i} onClick={()=>chooseReply(choice)}><b lang="ar" dir="rtl">{choice[0]}</b><small lang={language} dir={language==="ur"?"rtl":"ltr"}>{loc(choice[1])}</small></button>)}</div>{feedback&&<p className="picture-chat-feedback" role="status">{feedback}</p>}</>:<div className="picture-chat-finish"><strong>مُمْتَازٌ! {t("You finished the picture chat.","آپ نے تصویری گفتگو مکمل کر لی۔")}</strong><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("You answered","آپ نے")} {score} {t("picture questions. Repeat the chat and try to say each answer before choosing it.","تصویری سوالوں کے جواب دیے۔ دوبارہ مشق کریں اور جواب منتخب کرنے سے پہلے اسے بولنے کی کوشش کریں۔")}</p><button className="beginner-complete" onClick={restartChat}><RotateCcw size={15}/> {t("Play again","دوبارہ کھیلیں")}</button></div>}
        </div>
        <button className="beginner-complete" onClick={()=>markDone('chat')}><Check size={16}/> {done.includes('chat')?'Area explored':'Mark this area explored'}</button>
      </section>}

      {tab==='letters'&&<section className="beginner-section-card">
        <div className="beginner-section-heading"><span className="beginner-step">03</span><div><span className="section-kicker">ALIF · BĀ · TĀ</span><h2>Meet the Arabic letters.</h2><p>Start with the letter, say its sound, then connect it to a familiar word. Some letters join on both sides; others do not.</p></div></div>
        <div className="alphabet-note"><strong>{t("How to use these cards","ان کارڈز کو کیسے استعمال کریں")}</strong><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Alif can carry a hamza (أَ) and can lengthen the ā sound; it does not behave like a consonant such as ب. Look at the large letter. Say its sound. Notice its shape in a word. Tap the speaker to hear the example word. The small row shows how its shape can change when it joins other letters.","الف پر ہمزہ (أَ) آ سکتا ہے اور یہ آ کی لمبی آواز بھی ظاہر کر سکتا ہے؛ یہ ب جیسے عام حرف کی طرح نہیں۔ بڑے حرف کو دیکھیں، آواز بولیں اور لفظ میں اس کی شکل پہچانیں۔ اسپیکر دباکر مثال سنیں۔ نیچے کی قطار میں جڑنے کے بعد اس کی شکلیں دکھائی گئی ہیں۔")}</p></div>
        <div className="alphabet-grid">{letters.map((letter,i)=><article key={letter[0]} className="alphabet-card"><div className="alphabet-card-top"><span>{String(i+1).padStart(2,'0')}</span><small>{letter[1]}</small></div><b lang="ar" dir="rtl">{letter[0]}</b><strong>{letter[2]}</strong><div className="alphabet-shapes" lang="ar" dir="rtl">{letter[6]}</div><div className="alphabet-example"><b lang="ar" dir="rtl">{letter[3]}</b><span dir="ltr">{letter[4]}</span><small>{letter[5]}</small></div><button onClick={()=>say(letter[3])}><Volume2 size={14}/> {t("Hear example","مثال سنیں")}</button></article>)}</div>
        <button className="beginner-complete" onClick={()=>markDone('letters')}><Check size={16}/> {done.includes('letters')?t('Area explored','یہ حصہ دیکھا گیا'):t('Mark this area explored','اس حصے کو مکمل شدہ نشان زد کریں')}</button>
      </section>}

      {tab==='sounds'&&<section className="beginner-section-card">
        <div className="beginner-section-heading"><span className="beginner-step">04</span><div><span className="section-kicker">{t("SOUND-BUILDING · QAIDA FOUNDATIONS","آوازوں کی مشق · قاعدہ کی بنیاد")}</span><h2>{t("Build a sound, then build a word.","آواز بنائیں، پھر لفظ بنائیں۔")}</h2><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("A gentle original sequence inspired by beginner Qaida teaching: one small sound at a time, then blend it into a word. No grammar terminology is needed.","ابتدائی قاعدہ کی طرز سے متاثر ایک آسان اور اصل ترتیب: ایک وقت میں ایک آواز سیکھیں، پھر آوازوں کو جوڑ کر لفظ بنائیں۔ قواعد کی اصطلاحات کی ضرورت نہیں۔")}</p></div></div>
        <div className="qaida-step-list">{soundSteps.map((step,i)=><button key={step.title} className={soundStep===i?'selected':''} onClick={()=>setSoundStep(i)}><span>{String(i+1).padStart(2,'0')}</span><strong>{step.title}</strong><small>{i===soundStep?t('You are here','آپ یہاں ہیں'):t('Open this step','یہ مرحلہ کھولیں')}</small></button>)}</div>
        <article className="sound-practice-card"><span className="section-kicker">{t("STEP","مرحلہ")} {soundStep+1} {t("OF","میں سے")} {soundSteps.length}</span><h3>{soundSteps[soundStep].title}</h3><p>{soundSteps[soundStep].note}</p><div className="sound-form-grid">{soundSteps[soundStep].forms.map((form,i)=><button key={form} onClick={()=>say(form)}><b lang="ar" dir="rtl">{form}</b><span>{soundSteps[soundStep].latin[i]}</span><small>{soundSteps[soundStep].labels[i]}</small><Volume2 size={15}/></button>)}</div><div className="sound-step-navigation"><button disabled={soundStep===0} onClick={()=>setSoundStep(n=>n-1)}><ArrowLeft size={14}/> {t("Previous","پچھلا")}</button><button disabled={soundStep===soundSteps.length-1} onClick={()=>setSoundStep(n=>n+1)}>{t("Next sound","اگلی آواز")} <ArrowRight size={14}/></button></div></article>
        <div className="alphabet-note"><strong>{t("What this path covers","اس راستے میں کیا سیکھیں گے")}</strong><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Short vowels → long vowels → tanwīn → sukūn → shaddah → blending. These are original practice examples, not copied pages from a particular Qaida edition. A teacher can help refine pronunciation, especially for ع، ح، خ، ص، ض، ط، ظ، غ and ق.","مختصر حرکات → لمبی آوازیں → تنوین → سکون → تشدید → آوازوں کو جوڑنا۔ یہ اصل مشقی مثالیں ہیں، کسی مخصوص قاعدے کے صفحات کی نقل نہیں۔ ع، ح، خ، ص، ض، ط، ظ، غ اور ق کی ادائیگی کے لیے استاد سے مدد لیں۔")}</p></div>
        <button className="beginner-complete" onClick={()=>markDone('sounds')}><Check size={16}/> {done.includes('sounds')?t('Area explored','یہ حصہ دیکھا گیا'):t('Mark this area explored','اس حصے کو مکمل شدہ نشان زد کریں')}</button>
      </section>}

      <section className="beginner-next-card"><div><span className="section-kicker">KEEP GOING GENTLY</span><h2>Small steps become real Arabic.</h2><p>When you feel ready, continue to greetings and short conversations. You can return to the letters and sounds at any time.</p></div><a className="primary-button" href="#/week/01">Go to Week 1 <ArrowRight size={16}/></a></section>
      {message&&<p className="beginner-voice-status" role="status" lang={language} dir={language==="ur"?"rtl":"ltr"}>{loc(message)}</p>}
      <p className="beginner-disclaimer" lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Speech uses your device’s built-in browser/system voice when available. It is computer-generated, not a verified human recording. Progress records sections explored, not Arabic proficiency.","دستیاب ہونے پر آواز آپ کے آلے کے براؤزر یا سسٹم سے آتی ہے۔ یہ کمپیوٹر سے تیار شدہ ہے، انسانی ریکارڈنگ نہیں۔ پیش رفت صرف دیکھے گئے حصوں کو ظاہر کرتی ہے، عربی مہارت کو نہیں۔")}</p>
    </main>
  </div>
}
