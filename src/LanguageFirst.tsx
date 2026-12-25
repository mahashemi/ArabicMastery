import { lazy, Suspense, useState, type ReactNode } from 'react'
import { LanguageSwitcher, tr, useUiLanguage, type UiLanguage } from './i18n'
import { terms } from './curriculum'
import { BookOpen, Headphones, Brain, GraduationCap, ChevronRight, Volume2, Sparkles, RotateCcw, UserRound, MessageCircle } from 'lucide-react'
const NooraniQaida = lazy(() => import('./NooraniQaida'))
const MuqaddamaScenes = lazy(() => import('./MuqaddamaScenes'))
const MuqaddamaHome = lazy(() => import('./MuqaddamaHome'))
const MuqaddamaPictureChat = lazy(() => import('./MuqaddamaPictureChat'))

type Level = 'comfortable' | 'some' | 'beginner' | ''
const phrases = [
  ['السَّلَامُ عَلَيْكُمْ','as-salāmu ʿalaykum','Peace be upon you.','A respectful greeting.'],
  ['وَعَلَيْكُمُ السَّلَامُ','wa-ʿalaykumu s-salām','And peace be upon you.','The common reply.'],
  ['مَا اسْمُكَ؟','mā ismuka?','What is your name? (to a male)','To a female: مَا اسْمُكِ؟'],
  ['اِسْمِي مُحَمَّدٌ','ismī Muḥammadun','My name is Muhammad.','Replace the name with your own.'],
  ['كَيْفَ حَالُكَ؟','kayfa ḥāluka?','How are you? (to a male)','To a female: كَيْفَ حَالُكِ؟'],
  ['أَنَا بِخَيْرٍ، شُكْرًا','anā bikhayrin, shukran','I am well, thank you.','A simple response.'],
  ['مِنْ أَيْنَ أَنْتَ؟','min ayna anta?','Where are you from? (to a male)','To a female: مِنْ أَيْنَ أَنْتِ؟'],
  ['أَنَا مِنَ الْهِنْدِ','anā mina l-hindi','I am from India.','Change the country to your own.'],
]

const urduCopy:Record<string,string> = {
 'Peace be upon you.':'آپ پر سلامتی ہو۔',
 'A respectful greeting.':'احترام کے ساتھ سلام۔',
 'And peace be upon you.':'اور آپ پر بھی سلامتی ہو۔',
 'The common reply.':'اس کا عام جواب۔',
 'What is your name? (to a male)':'آپ کا نام کیا ہے؟ (مرد سے)',
 'To a female: مَا اسْمُكِ؟':'عورت سے: مَا اسْمُكِ؟',
 'My name is Muhammad.':'میرا نام محمد ہے۔',
 'Replace the name with your own.':'نام کی جگہ اپنا نام استعمال کریں۔',
 'How are you? (to a male)':'آپ کیسے ہیں؟ (مرد سے)',
 'To a female: كَيْفَ حَالُكِ؟':'عورت سے: كَيْفَ حَالُكِ؟',
 'I am well, thank you.':'میں خیریت سے ہوں، شکریہ۔',
 'A simple response.':'ایک آسان جواب۔',
 'Where are you from? (to a male)':'آپ کہاں سے ہیں؟ (مرد سے)',
 'To a female: مِنْ أَيْنَ أَنْتِ؟':'عورت سے: مِنْ أَيْنَ أَنْتِ؟',
 'I am from India.':'میں بھارت سے ہوں۔',
 'Change the country to your own.':'ملک کی جگہ اپنے ملک کا نام استعمال کریں۔',
 'Listen.':'سنیں۔',
 'Read.':'پڑھیں۔',
 'Repeat.':'دہرائیں۔',
 'Write.':'لکھیں۔',
 'Answer.':'جواب دیں۔',
 'Choose.':'انتخاب کریں۔',
 'This is my house.':'یہ میرا گھر ہے۔',
 'This is my mother.':'یہ میری والدہ ہیں۔',
 'My father is at home.':'میرے والد گھر میں ہیں۔',
 'I read a book.':'میں ایک کتاب پڑھتا ہوں۔',
 'I write my lesson.':'میں اپنا سبق لکھتا ہوں۔',
 'Where is the book?':'کتاب کہاں ہے؟',
 'The book is on the table.':'کتاب میز پر ہے۔',
 'I am reading.':'میں پڑھ رہا ہوں۔',
 'What are you doing?':'آپ کیا کر رہے ہیں؟',
 'I am writing my lesson.':'میں اپنا سبق لکھ رہا ہوں۔',
 'In the house.':'گھر میں۔',
 'Please.':'براہِ کرم۔',
 'Who is at home?':'گھر میں کون ہے؟',
 'My father and my mother.':'میرے والد اور میری والدہ۔',
 'Where is the house?':'گھر کہاں ہے؟',
 'I am from here.':'میں یہاں سے ہوں۔',
 'Water, please.':'پانی دیجیے، براہِ کرم۔',
 'I want bread.':'مجھے روٹی چاہیے۔',
 'How much is this?':'یہ کتنے کا ہے؟',
 'This is delicious.':'یہ لذیذ ہے۔',
 'I like apples.':'مجھے سیب پسند ہیں۔',
 'Thank you very much.':'بہت شکریہ۔',
 'What would you like?':'آپ کیا لینا چاہیں گے؟',
 'I would like bread.':'مجھے روٹی چاہیے۔',
 'Would you like water?':'کیا آپ پانی لینا چاہیں گے؟',
 'Yes, please.':'جی ہاں، براہِ کرم۔',
 'How is the food?':'کھانا کیسا ہے؟',
 'Delicious, thank you.':'لذیذ ہے، شکریہ۔',
 'Where is the library?':'کتب خانہ کہاں ہے؟',
 'The mosque is near.':'مسجد قریب ہے۔',
 'Go to the right.':'دائیں طرف جائیں۔',
 'Go to the left.':'بائیں طرف جائیں۔',
 'I am going to the library.':'میں کتب خانے جا رہا ہوں۔',
 'Here.':'یہاں۔',
 'The library is nearby.':'کتب خانہ قریب ہے۔',
 'I am well.':'میں خیریت سے ہوں۔',
 'Where are you going?':'آپ کہاں جا رہے ہیں؟',
 'I am going to the mosque.':'میں مسجد جا رہا ہوں۔',
 'How do I get to the library?':'میں کتب خانے کیسے جاؤں؟',
 'How are you today?':'آج آپ کی طبیعت کیسی ہے؟',
 'I am happy.':'میں خوش ہوں۔',
 'I am a little tired.':'میں تھوڑا تھکا ہوا ہوں۔',
 'The weather is beautiful.':'موسم خوشگوار ہے۔',
 'It is hot today.':'آج گرمی ہے۔',
 'What will you do today?':'آج آپ کیا کریں گے؟',
 'I am happy, thank you.':'میں خوش ہوں، شکریہ۔',
 'I will read and study.':'میں پڑھوں گا اور مطالعہ کروں گا۔',
 'I do not understand.':'میں نہیں سمجھا۔',
 'Please repeat.':'براہِ کرم دوبارہ کہیں۔',
 'What does this word mean?':'اس لفظ کا کیا مطلب ہے؟',
 'Can you help me?':'کیا آپ میری مدد کر سکتے ہیں؟',
 'Yes, I understood.':'جی ہاں، میں سمجھ گیا۔',
 'Open the book.':'کتاب کھولیے۔',
 'Did you understand?':'کیا آپ سمجھ گئے؟',
 'No, I do not understand.':'نہیں، میں نہیں سمجھا۔',
 'What do you need?':'آپ کو کیا چاہیے؟',
 'Would you like help?':'کیا آپ مدد لینا چاہیں گے؟',
 'Talk about familiar people, places, and everyday actions.':'مانوس لوگوں، جگہوں اور روزمرہ کاموں کے بارے میں بات کریں۔',
 'By the end of this week, you can say who is at home, describe a simple daily action, and ask where something is.':'اس ہفتے کے اختتام تک آپ بتا سکیں گے کہ گھر میں کون ہے، روزمرہ کا ایک آسان کام بیان کر سکیں گے اور کسی چیز کی جگہ پوچھ سکیں گے۔',
 'Tell a partner three things: who is at home, what you do each day, and where one familiar object is.':'اپنے ساتھی کو تین باتیں بتائیں: گھر میں کون ہے، آپ روزانہ کیا کرتے ہیں، اور ایک مانوس چیز کہاں ہے۔',
 'Can you answer أَيْنَ؟ (Where?), مَنْ؟ (Who?), and مَاذَا؟ (What?) without looking at the English?':'کیا آپ انگریزی دیکھے بغیر أَيْنَ؟ (کہاں)، مَنْ؟ (کون) اور مَاذَا؟ (کیا) کے جواب دے سکتے ہیں؟',
 'Use Arabic to ask for something, express a preference, and respond politely.':'کسی چیز کی درخواست، اپنی پسند کا اظہار اور مؤدبانہ جواب دینے کے لیے عربی استعمال کریں۔',
 'By the end of this week, you can ask for water or food, say what you like, and complete a short exchange in a shop or café.':'اس ہفتے کے اختتام تک آپ پانی یا کھانے کی درخواست کر سکیں گے، اپنی پسند بتا سکیں گے اور دکان یا کیفے میں مختصر گفتگو کر سکیں گے۔',
 'Role-play ordering a simple snack or drink. Ask for one item, ask its price, and thank the shopkeeper.':'کسی ہلکی غذا یا مشروب کا آرڈر دینے کی مشق کریں۔ ایک چیز مانگیں، قیمت پوچھیں اور دکاندار کا شکریہ ادا کریں۔',
 'Can you make a polite request and understand a simple question about what you want?':'کیا آپ مؤدبانہ درخواست کر سکتے ہیں اور اپنی خواہش کے بارے میں آسان سوال سمجھ سکتے ہیں؟',
 'Find familiar places and keep a simple conversation going.':'مانوس جگہوں کا پتا لگائیں اور آسان گفتگو جاری رکھیں۔',
 'By the end of this week, you can ask where a place is, understand basic directions, and describe where you are going.':'اس ہفتے کے اختتام تک آپ کسی جگہ کا پتا پوچھ سکیں گے، بنیادی راستے سمجھ سکیں گے اور بتا سکیں گے کہ کہاں جا رہے ہیں۔',
 'Imagine a visitor asks for the library. Give a simple direction, then say where you are going.':'تصور کریں کہ ایک مہمان کتب خانے کا راستہ پوچھتا ہے۔ اسے آسان راستہ بتائیں اور پھر بتائیں کہ آپ کہاں جا رہے ہیں۔',
 'Can you ask أَيْنَ؟ and understand قَرِيبٌ، يَمِينٌ، يَسَارٌ؟':'کیا آپ أَيْنَ؟ پوچھ سکتے ہیں اور قَرِيبٌ، يَمِينٌ، يَسَارٌ سمجھ سکتے ہیں؟',
 'Describe how you feel, talk about the weather, and say what you plan to do.':'اپنی کیفیت بیان کریں، موسم کے بارے میں بات کریں اور اپنے منصوبے بتائیں۔',
 'By the end of this week, you can describe simple weather and feelings, ask how someone is, and say what you will do today.':'اس ہفتے کے اختتام تک آپ موسم اور احساسات بیان کر سکیں گے، کسی کی خیریت پوچھ سکیں گے اور بتا سکیں گے کہ آج کیا کریں گے۔',
 'Tell a friend how you feel, describe today’s weather, and say two things you plan to do.':'دوست کو بتائیں کہ آپ کیسا محسوس کر رہے ہیں، آج کا موسم بیان کریں اور اپنے دو منصوبے بتائیں۔',
 'Can you answer كَيْفَ؟ (How?), describe the weather, and say what you will do?':'کیا آپ كَيْفَ؟ (کیسے) کا جواب دے سکتے ہیں، موسم بیان کر سکتے ہیں اور اپنے ارادے بتا سکتے ہیں؟',
 'Become comfortable using Arabic to learn with a teacher and classmates.':'استاد اور ساتھی طلبہ کے ساتھ عربی میں سیکھنے کے عادی ہوں۔',
 'By the end of this week, you can ask someone to repeat, say when you do not understand, ask the meaning of a word, and respond to simple classroom instructions.':'اس ہفتے کے اختتام تک آپ کسی سے بات دہرانے کی درخواست کر سکیں گے، نہ سمجھنے کا اظہار کر سکیں گے، لفظ کا مطلب پوچھ سکیں گے اور کلاس کی آسان ہدایات کا جواب دے سکیں گے۔',
 'Imagine you are in an Arabic lesson. Ask the teacher to repeat one sentence, ask what a word means, and tell the teacher when you understand.':'تصور کریں کہ آپ عربی کے سبق میں ہیں۔ استاد سے ایک جملہ دہرانے کو کہیں، کسی لفظ کا مطلب پوچھیں اور سمجھ آنے پر بتائیں۔',
 'Can you keep learning in Arabic by asking for clarification instead of switching immediately to English?':'کیا آپ فوراً انگریزی کی طرف جانے کے بجائے وضاحت مانگ کر عربی میں سیکھنا جاری رکھ سکتے ہیں؟',
 'Try again. Listen to the question and choose the response that answers it.':'دوبارہ کوشش کریں۔ سوال سنیں اور ایسا جواب منتخب کریں جو اس کا جواب ہو۔',
}
Object.assign(urduCopy,{
 'My day and my home':'میرا دن اور میرا گھر',
 'Food, shopping, and polite requests':'کھانا، خریداری اور مؤدبانہ درخواستیں',
 'Places, directions, and meeting people':'جگہیں، راستے اور لوگوں سے ملاقات',
 'Weather, feelings, and plans':'موسم، احساسات اور منصوبے',
 'In class: ask, understand, and respond':'کلاس میں: پوچھیں، سمجھیں اور جواب دیں',
 'Connected Arabic':'مربوط عربی',
 'YOUR GOAL THIS WEEK':'اس ہفتے کا مقصد',
 'Your progress':'آپ کی پیش رفت',
 'stages completed':'مراحل مکمل ہوئے',
 'STAGE 1 · HEAR AND NOTICE':'مرحلہ ۱ · سنیں اور پہچانیں',
 'Useful expressions':'مفید جملے',
 'Listen, read the transliteration, then check the meaning.':'سنیں، تلفظ پڑھیں، پھر معنی دیکھیں۔',
 'EXPRESSION':'جملہ',
 'Listen to expression':'جملہ سنیں',
 'Complete Stage 1':'مرحلہ ۱ مکمل کریں',
 '✓ Stage completed':'✓ مرحلہ مکمل',
 'STAGE 2 · LISTEN AND RESPOND':'مرحلہ ۲ · سنیں اور جواب دیں',
 'Chat with a partner':'ساتھی کے ساتھ گفتگو',
 'Follow the conversation. Person 1 speaks; you answer as Person 2.':'گفتگو پر عمل کریں۔ پہلا شخص بولے گا اور آپ دوسرے شخص کے طور پر جواب دیں گے۔',
 'Complete Stage 2':'مرحلہ ۲ مکمل کریں',
 'STAGE 3 · SPEAK AND CREATE':'مرحلہ ۳ · بولیں اور بنائیں',
 'Your real-life mission':'آپ کی عملی مشق',
 'TRY IT WITHOUT COPYING':'بغیر نقل کیے کوشش کریں',
 'Hear the model':'مثالی جملہ سنیں',
 'Write your own version':'اپنا جملہ لکھیں',
 'Complete Stage 3':'مرحلہ ۳ مکمل کریں',
 'STAGE 4 · MAKE IT YOURS':'مرحلہ ۴ · خود استعمال کریں',
 'WEEK':'ہفتہ',
 'WEEK CHECKPOINT':'ہفتہ وار جائزہ',
 'You completed this week’s three stages.':'آپ نے اس ہفتے کے تینوں مراحل مکمل کر لیے۔',
 'Your next small step':'آپ کا اگلا چھوٹا قدم',
 'Finish each clearly numbered stage. You can revisit any stage whenever you like.':'ہر واضح مرحلہ مکمل کریں۔ آپ جب چاہیں کسی بھی مرحلے کو دوبارہ دیکھ سکتے ہیں۔',
 'Previous week':'پچھلا ہفتہ',
 'Continue to Week':'اگلے ہفتے پر جائیں',
 'Return to learning path':'سیکھنے کے راستے پر واپس جائیں',
 'Role-play':'کردار ادا کرنے کی مشق',
 'Complete':'مکمل',
 'PERSON 1':'شخص ۱',
 'PERSON 2':'شخص ۲',
 'PARTNER':'ساتھی',
 'YOU':'آپ',
 'YOUR TURN · PERSON 2':'آپ کی باری · شخص ۲',
 'Choose your reply':'اپنا جواب منتخب کریں',
 'Say the answer aloud first, then select it.':'پہلے جواب بلند آواز سے بولیں، پھر اسے منتخب کریں۔',
 'Listen':'سنیں',
 'Practise again':'دوبارہ مشق کریں',
 'Now repeat the whole exchange aloud. Try to answer before looking at the English.':'اب پوری گفتگو بلند آواز سے دہرائیں۔ انگریزی دیکھنے سے پہلے جواب دینے کی کوشش کریں۔',
 'Week 1 · Greetings and classroom':'ہفتہ ۱ · سلام اور کلاس روم',
 'Week 1 practice':'ہفتہ ۱ کی مشق',
 'of 4 learning areas explored':'میں سے ۴ حصے دیکھے گئے',
 'STAGE 1 OF 4 · LEARN THE PHRASES':'مرحلہ ۱ از ۴ · جملے سیکھیں',
 'Meet someone':'کسی سے ملیں',
 'First, recognise and hear the expressions. Open each card to reveal its meaning.':'پہلے جملوں کو پہچانیں اور سنیں۔ معنی دیکھنے کے لیے ہر کارڈ کھولیں۔',
 'USEFUL PHRASES':'مفید جملے',
 'Tap a phrase to reveal its meaning. Use the speaker button for your browser’s computer-generated Arabic voice, if available.':'معنی دیکھنے کے لیے جملے پر دبائیں۔ دستیاب ہونے پر اسپیکر کا بٹن دباکر براؤزر کی مصنوعی عربی آواز سنیں۔',
 'PHRASE':'جملہ',
 'HIDE':'چھپائیں',
 'REVEAL':'دکھائیں',
 'Hear computer voice':'کمپیوٹر کی آواز سنیں',
 'Mark phrases explored':'جملوں کی مشق مکمل نشان زد کریں',
 '✓ Phrases explored':'✓ جملوں کی مشق ہو گئی',
 'OPTIONAL · DAILY MEMORY PRACTICE':'اختیاری · روزانہ یادداشت کی مشق',
 'Review phrases you have already learned':'پہلے سیکھے ہوئے جملوں کا اعادہ کریں',
 'A short recall activity—not another required stage.':'یہ مختصر یادداشت کی مشق ہے، لازمی مرحلہ نہیں۔',
 'STAGE 2 OF 4 · LISTEN AND RESPOND':'مرحلہ ۲ از ۴ · سنیں اور جواب دیں',
 'Have a short conversation':'مختصر گفتگو کریں',
 'Follow the chat and choose a reply that fits what the other person says.':'گفتگو سنیں اور دوسرے شخص کی بات کے مطابق جواب منتخب کریں۔',
 'CONVERSATION PRACTICE':'گفتگو کی مشق',
 'Your first real conversation':'آپ کی پہلی حقیقی گفتگو',
 'Imagine you have just met someone. Read the incoming message, then choose a natural reply. Listen to the Arabic and say your answer aloud before tapping it.':'تصور کریں کہ آپ ابھی کسی سے ملے ہیں۔ اس کا پیغام پڑھیں اور فطری جواب منتخب کریں۔ عربی سنیں اور جواب منتخب کرنے سے پہلے بلند آواز سے بولیں۔',
 'Mark listening explored':'سننے کی مشق مکمل نشان زد کریں',
 '✓ Listening explored':'✓ سننے کی مشق ہو گئی',
 'STAGE 3 OF 4 · READ IN CONTEXT':'مرحلہ ۳ از ۴ · سیاق میں پڑھیں',
 'Understand classroom Arabic':'کلاس روم کی عربی سمجھیں',
 'Recognise common instructions, then read a short passage.':'عام ہدایات پہچانیں، پھر مختصر عبارت پڑھیں۔',
 'READ AND NOTICE':'پڑھیں اور غور کریں',
 'Read the classroom words':'کلاس روم کے الفاظ پڑھیں',
 'These are instructions you will meet often. Notice the sound and meaning; no grammar table is needed.':'یہ وہ ہدایات ہیں جو آپ کو بار بار ملیں گی۔ آواز اور معنی پر غور کریں؛ قواعد کا جدول ضروری نہیں۔',
 'A MINI READING':'مختصر مطالعہ',
 'Show reading support':'مطالعے میں مدد دکھائیں',
 'Hide reading support':'مطالعے میں مدد چھپائیں',
 'Mark reading explored':'مطالعے کی مشق مکمل نشان زد کریں',
 '✓ Reading explored':'✓ مطالعے کی مشق ہو گئی',
 'STAGE 4 OF 4 · MAKE IT YOURS':'مرحلہ ۴ از ۴ · خود استعمال کریں',
 'Speak and write about yourself':'اپنے بارے میں بولیں اور لکھیں',
 'Use the expressions without copying the model word for word.':'مثالی جملے کی لفظ بہ لفظ نقل کیے بغیر ان جملوں کو استعمال کریں۔',
 'YOUR OWN INTRODUCTION':'اپنا تعارف',
 'Make the language yours':'عربی کو اپنی زبان بنائیں',
 'Say the lines aloud, then write a short introduction. You may use your own name and country.':'جملے بلند آواز سے بولیں، پھر اپنا مختصر تعارف لکھیں۔ اپنا نام اور ملک استعمال کر سکتے ہیں۔',
 'Speaking challenge':'بولنے کی مشق',
 'Greet someone and introduce yourself using these frames:':'ان جملوں کی مدد سے کسی کو سلام کریں اور اپنا تعارف کرائیں۔',
 'Hear an example':'مثال سنیں',
 'Mark speaking explored':'بولنے کی مشق مکمل نشان زد کریں',
 '✓ Speaking explored':'✓ بولنے کی مشق ہو گئی',
 'See what comes later':'آگے کیا آئے گا دیکھیں',
 'Where did the Sarf lessons go?':'صرف کے اسباق کہاں گئے؟',
 'They are being kept for the later grammar stage. We will return to roots, patterns, the fourteen forms, and traditional morphology after you have built enough Arabic to study those subjects in Arabic.':'انہیں بعد کے قواعد کے مرحلے کے لیے محفوظ رکھا گیا ہے۔ جب آپ اتنی عربی سیکھ لیں گے کہ عربی میں قواعد سمجھ سکیں، تب مادّوں، اوزان، چودہ صیغوں اور روایتی صرف کی طرف واپس آئیں گے۔'
});

Object.assign(urduCopy,{
 'My day and my home':'میرا دن اور میرا گھر',
 'Food, shopping, and polite requests':'کھانا، خریداری اور مؤدبانہ درخواستیں',
 'Places, directions, and meeting people':'جگہیں، راستے اور لوگوں سے ملاقات',
 'Weather, feelings, and plans':'موسم، احساسات اور منصوبے',
 'In class: ask, understand, and respond':'کلاس میں: پوچھیں، سمجھیں اور جواب دیں'
});
Object.assign(urduCopy,{
 'Can you say it without looking?':'کیا آپ دیکھے بغیر یہ جملہ بول سکتے ہیں؟',
 'HOW DO YOU SAY THIS IN ARABIC?':'یہ عربی میں کیسے کہیں گے؟',
 'Reveal Arabic':'عربی دکھائیں',
 'Need more practice':'مزید مشق کی ضرورت ہے',
 'I remembered it':'مجھے یاد آ گیا',
 'Your phrase cards are ready':'آپ کے جملوں کے کارڈ تیار ہیں',
 'You are caught up for now.':'فی الحال آپ کا اعادہ مکمل ہے۔',
 'Your new phrases will appear here. Recall the Arabic from the English meaning before revealing the answer.':'آپ کے نئے جملے یہاں آئیں گے۔ جواب دیکھنے سے پہلے اردو معنی سے عربی یاد کرنے کی کوشش کریں۔',
 'You reviewed':'آپ نے اعادہ کیا',
 'phrase cards in this session. Come back when the next cards are due.':'جملوں کے کارڈ اس نشست میں دیکھے۔ اگلے اعادے کے وقت دوبارہ آئیں۔',
 'Next scheduled review:':'اگلا مقررہ اعادہ:',
 'Cards you remember return after 1, 3, then 7 days. Cards needing practice return sooner. This is a simple review schedule, not a proficiency score.':'جو جملے یاد رہیں وہ ۱، پھر ۳، پھر ۷ دن بعد واپس آئیں گے۔ جن جملوں میں مزید مشق درکار ہو وہ جلد واپس آئیں گے۔ یہ اعادے کا آسان نظام ہے، مہارت کا اسکور نہیں۔',
 'A SHORT, FRIENDLY SELF-CHECK':'ایک مختصر اور آسان خود جائزہ',
 'Where should we begin?':'ہم کہاں سے آغاز کریں؟',
 'This is not an exam. It helps us choose a comfortable starting point. Be honest; you can change your path later.':'یہ امتحان نہیں ہے۔ اس سے مناسب ابتدائی مرحلہ منتخب کرنے میں مدد ملے گی۔ درست جواب دیں؛ بعد میں راستہ بدل سکتے ہیں۔',
 'Arabic script':'عربی رسم الخط',
 'Can you read a simple, fully vowelled Arabic word aloud?':'کیا آپ اعراب والے آسان عربی لفظ کو بلند آواز سے پڑھ سکتے ہیں؟',
 'Listening':'سننا',
 'Can you understand a short, slow Arabic greeting without seeing its translation?':'کیا آپ ترجمہ دیکھے بغیر آہستہ بولے گئے عربی سلام کو سمجھ سکتے ہیں؟',
 'Speaking':'بولنا',
 'Can you introduce yourself in one or two simple Arabic sentences?':'کیا آپ عربی کے ایک یا دو آسان جملوں میں اپنا تعارف کرا سکتے ہیں؟',
 'Reading':'مطالعہ',
 'Can you understand a short, fully vowelled Arabic sentence?':'کیا آپ اعراب والے مختصر عربی جملے کو سمجھ سکتے ہیں؟',
 'Writing':'لکھنا',
 'Can you write a simple Arabic sentence about yourself?':'کیا آپ اپنے بارے میں عربی کا ایک آسان جملہ لکھ سکتے ہیں؟',
 'Yes, comfortably':'جی ہاں، آسانی سے',
 'A little / with support':'تھوڑا سا / مدد کے ساتھ',
 'Not yet':'ابھی نہیں',
 'See my suggested starting point':'میرا تجویز کردہ ابتدائی مرحلہ دیکھیں',
 'YOUR SUGGESTED START':'آپ کے لیے تجویز کردہ آغاز',
 'Begin with the Arabic script bridge.':'عربی رسم الخط کے بنیادی اسباق سے آغاز کریں۔',
 'Start with functional beginner Arabic.':'روزمرہ استعمال کی ابتدائی عربی سے آغاز کریں۔',
 'Start with Week 1 and use the supports you need.':'ہفتہ ۱ سے آغاز کریں اور ضرورت کے مطابق مدد استعمال کریں۔',
 'Strengthen letter recognition, joining, and short vowels. You can explore spoken phrases alongside it.':'حروف کی پہچان، جوڑ اور مختصر حرکات کی مشق کریں۔ ساتھ ہی بولے جانے والے جملے بھی سیکھ سکتے ہیں۔',
 'The first lessons build listening, speaking, reading, and writing together. Use the supports you need and repeat activities at your own pace.':'ابتدائی اسباق میں سننے، بولنے، پڑھنے اور لکھنے کی مشق ساتھ ساتھ ہوگی۔ ضرورت کے مطابق مدد لیں اور اپنی رفتار سے دہرائیں۔',
 'Open literacy bridge':'رسم الخط کے اسباق کھولیں',
 'Continue to Week 1':'ہفتہ ۱ شروع کریں',
 'Your answers stay in this browser on this device. This is guidance, not a certified proficiency assessment.':'آپ کے جوابات اسی آلے کے اسی براؤزر میں محفوظ رہتے ہیں۔ یہ رہنمائی ہے، کسی باقاعدہ مہارت کے امتحان کی سند نہیں۔',
 'The later grammar stage':'قواعد کا اگلا مرحلہ',
 'STAGE 04 · AFTER ARABIC READINESS':'مرحلہ ۰۴ · عربی کی بنیاد کے بعد',
 'Grammar, taught in Arabic.':'قواعد، عربی زبان میں۔',
 'The formal Sarf lessons are retained for this stage. They are not the beginner entry course.':'باقاعدہ صرف کے اسباق اسی مرحلے کے لیے محفوظ ہیں۔ یہ بالکل نئے سیکھنے والوں کا ابتدائی کورس نہیں۔',
 'What will you study here?':'یہاں آپ کیا پڑھیں گے؟',
 'Word categories, roots and patterns, past and present forms, pronouns, the fourteen ṣīghahs, common Abwāb, derived nouns, sound and weak verbs, iʿlāl, and idghām—first through simple Arabic explanations, with optional English, Persian, or Urdu support.':'اسم، فعل اور حرف، مادّے اور اوزان، ماضی و مضارع، ضمائر، چودہ صیغے، مشہور ابواب، مشتق اسماء، صحیح و معتل افعال، اعلال اور ادغام — پہلے آسان عربی وضاحتوں کے ساتھ، اور ضرورت پر انگریزی، فارسی یا اردو مدد بھی۔',
 'Return to language learning':'زبان سیکھنے کے راستے پر واپس جائیں'
});

Object.assign(urduCopy,{
 'My name is Ali.':'میرا نام علی ہے۔',
 'What is your name?':'آپ کا نام کیا ہے؟',
 'How are you?':'آپ کیسے ہیں؟',
 'Where are you from?':'آپ کہاں سے ہیں؟',
 'This is my book.':'یہ میری کتاب ہے۔',
 'How is the weather?':'موسم کیسا ہے؟',
 'I am reading a book.':'میں کتاب پڑھ رہا ہوں۔',
 'I want water.':'مجھے پانی چاہیے۔',
 'Where is the mosque?':'مسجد کہاں ہے؟'
});

function localized(language:UiLanguage,text:string) { return language==='ur' ? (urduCopy[text] || text) : text }

const commands = [
  ['اِسْمَعْ','Listen.','ismaʿ'],
  ['اِقْرَأْ','Read.','iqraʾ'],
  ['أَعِدْ','Repeat.','aʿid'],
  ['اُكْتُبْ','Write.','uktub'],
  ['أَجِبْ','Answer.','ajib'],
  ['اِخْتَرْ','Choose.','ikhtar'],
]
function sayArabic(text:string) {
  if (!('speechSynthesis' in window)) return
  const synth = window.speechSynthesis
  synth.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  const arabicVoice = synth.getVoices().find(voice => voice.lang.toLowerCase().startsWith('ar'))
  if (arabicVoice) utterance.voice = arabicVoice
  utterance.lang = arabicVoice?.lang || 'ar'
  utterance.rate = 0.78
  synth.speak(utterance)
}


function CourseMap() {
  const { language } = useUiLanguage()
  const copy = (value:{en:string;ur:string}) => value[language]
  return <section className="learning-path-section">
    <div className="language-section-heading"><span className="section-kicker">{tr(language,"YOUR SEVEN LEARNING STAGES","آپ کے سیکھنے کے سات مراحل")}</span><h2>{tr(language,"One clear path, from the first letter to grammar","پہلے حرف سے قواعد تک ایک واضح راستہ")}</h2><p lang={language} dir={language==='ur'?'rtl':'ltr'}>{tr(language,"Begin with reading, build everyday Arabic, progress through three language terms, and then study Ṣarf and Naḥw as separate subjects.","قرأت سے آغاز کریں، روزمرہ عربی سیکھیں، زبان کے تین ٹرم مکمل کریں، پھر صرف اور نحو الگ الگ پڑھیں۔")}</p></div>
    <div className="learning-path-grid">
      <a className="learning-path-card path-qaida" href="#/pre-level-1"><span className="learning-path-number">01</span><span className="learning-path-kicker">{tr(language,"PRE-LEVEL 1 · START FROM ZERO","پری لیول ۱ · بالکل ابتدا سے")}</span><span className="learning-path-arabic" lang="ar" dir="rtl">نُورَانِي قَاعِدَة</span><strong>{tr(language,"Noorani Qaida","نورانی قاعدہ")}</strong><span className="learning-path-description">{tr(language,"Build the complete reading foundation: letters, sounds, joining, vowel marks, blending, and practice.","حروف، آوازوں، جڑائی، حرکات، الفاظ بنانے اور قرأت کی مکمل بنیاد۔")}</span><span className="learning-path-action">{tr(language,"Start reading","قرأت شروع کریں")} <ChevronRight size={15}/></span></a>
      <a className="learning-path-card path-muqaddama" href="#/muqaddama"><span className="learning-path-number">02</span><span className="learning-path-kicker">{tr(language,"BEGINNER · PICTURES AND SPEAKING","ابتدائی · تصاویر اور گفتگو")}</span><span className="learning-path-arabic" lang="ar" dir="rtl">مُقَدِّمَة</span><strong>Muqaddama · مقدمہ</strong><span className="learning-path-description">{tr(language,"Build everyday Arabic through pictures, familiar places, people, and short conversations. Sounds, words, numbers, and useful sentence patterns are revisited throughout—not taught as a separate grammar course.","تصویروں، مانوس جگہوں، لوگوں اور مختصر گفتگو کے ذریعے روزمرہ عربی سیکھیں۔ آوازوں، الفاظ، اعداد اور مفید جملوں کی ساخت کو ابتدائی اسباق میں بار بار دہرایا جائے گا، الگ قواعد کے کورس کے طور پر نہیں۔")}</span><span className="learning-path-action">{tr(language,"Explore Muqaddama","مقدمہ شروع کریں")} <ChevronRight size={15}/></span></a>
      {terms.filter(term=>term.number<=3).map(term=><details className={`learning-path-card path-term path-term-${term.number}`} key={term.number}>
        <summary><span className="learning-path-number">{String(term.number+2).padStart(2,'0')}</span><span className="learning-path-kicker">{tr(language,`LANGUAGE STAGE · TERM ${term.number}`,`زبان کا مرحلہ · ٹرم ${term.number}`)}</span><strong lang={language} dir={language==='ur'?'rtl':'ltr'}>{copy(term.title)}</strong><span className="learning-path-description" lang={language} dir={language==='ur'?'rtl':'ltr'}>{copy(term.summary)}</span><span className="learning-path-action">{tr(language,"View the 20-lecture plan","۲۰ اسباق کا منصوبہ دیکھیں")} <ChevronRight size={15}/></span></summary>
        <div className="learning-path-details"><p lang={language} dir={language==='ur'?'rtl':'ltr'}>{copy(term.outcome)}</p><ol className="lecture-plan-list">{term.lectures.map(lecture=><li key={lecture.number} className={lecture.status==='available'?'lecture-available':'lecture-planned'}><span className="lecture-number">{String(lecture.number).padStart(2,'0')}</span><span className="lecture-title" lang={language} dir={language==='ur'?'rtl':'ltr'}>{copy(lecture.title)}</span>{lecture.route?<a href={lecture.route}>{tr(language,'Open','کھولیں')} <ChevronRight size={13}/></a>:<span className="lecture-status">{tr(language,'Planned','زیرِ منصوبہ')}</span>}</li>)}</ol></div>
      </details>)}
      <a className="learning-path-card path-sarf" href="#/grammar-preview/sarf"><span className="learning-path-number">06</span><span className="learning-path-kicker">{tr(language,"LATER STAGE · AFTER TERM 3 · SARF","بعد کا مرحلہ · ٹرم ۳ کے بعد · صرف")}</span><span className="learning-path-arabic" lang="ar" dir="rtl">عِلْمُ الصَّرْف</span><strong>Sarf · علم الصرف</strong><span className="learning-path-description">{tr(language,"Understand roots, patterns, verb forms, the fourteen ṣīghahs, and how Arabic words are built.","مادّے، اوزان، افعال کی گردان، چودہ صیغے اور عربی الفاظ کی ساخت سمجھیں۔")}</span><span className="learning-path-action">{tr(language,"Explore Sarf","صرف کا تعارف")} <ChevronRight size={15}/></span></a>
      <a className="learning-path-card path-nahw" href="#/grammar-preview/nahw"><span className="learning-path-number">07</span><span className="learning-path-kicker">{tr(language,"LATER STAGE · AFTER TERM 3 · NAHW","بعد کا مرحلہ · ٹرم ۳ کے بعد · نحو")}</span><span className="learning-path-arabic" lang="ar" dir="rtl">عِلْمُ النَّحْو</span><strong>Nahw · علم النحو</strong><span className="learning-path-description">{tr(language,"Learn how words work together: sentence types, case endings, subjects, objects, and grammatical relationships.","جملے کی اقسام، اعراب، فاعل، مفعول اور الفاظ کے باہمی نحوی تعلقات سیکھیں۔")}</span><span className="learning-path-action">{tr(language,"Explore Nahw","نحو کا تعارف")} <ChevronRight size={15}/></span></a>
    </div>
  </section>
}

function Home() {
  const { language } = useUiLanguage()
  const t = (en:string,ur:string) => tr(language,en,ur)
  const done = localStorage.getItem('arabic-diagnostic-done') === 'yes'
  return <div className="app-shell language-home">
    <header className="topbar"><a className="brand" href="#/"><span className="brand-mark" lang="ar" dir="rtl">عَرَبِيَّة</span><span className="brand-copy"><strong>ARABIC LEARNING</strong><small>{t("Language first · Grammar next","پہلے زبان · پھر قواعد")}</small></span></a><div className="topbar-right"><LanguageSwitcher/><span className="streak"><Sparkles size={15}/> {t("A little Arabic every day","ہر روز تھوڑی سی عربی")}</span><span className="profile-mark"><GraduationCap size={16}/></span></div></header>
    <main className="language-page language-home-page">
      <section className="language-hero"><div className="eyebrow">{t('YOUR JOURNEY INTO ARABIC','عربی سیکھنے کا سفر')}</div><h1>{t('Learn to use Arabic.','عربی بولنا اور سمجھنا سیکھیں۔')}<br/><em>{t('Then learn how it works.','پھر اس کے قواعد سمجھیں۔')}</em></h1><p lang={language} dir={language==='ur'?'rtl':'ltr'}>{t('First understand and use the language in real situations. When Arabic explanations become comfortable, we will study grammar in Arabic itself—and later connect it to traditional Hawza texts.','پہلے حقیقی حالات میں عربی سمجھیں اور استعمال کریں۔ جب عربی میں وضاحت سمجھنا آسان ہو جائے تو قواعد بھی عربی ہی میں پڑھیں گے، اور پھر حوزوی متون سے رابطہ قائم کریں گے۔')}</p><div className="language-hero-actions"><a className="primary-button" href={done?'#/week/01':'#/diagnostic'}>{done?t('Continue Week 1','سبق ۱ جاری رکھیں'):t('Find my starting point','اپنا ابتدائی مرحلہ منتخب کریں')} <ChevronRight size={16}/></a><span>{t('20–30 minutes a day · progress at your pace','روزانہ ۲۰ تا ۳۰ منٹ · اپنی رفتار سے')}</span></div></section>
      
      
       <section className="language-principle-grid"><article><Headphones/><strong>{t("Hear and understand","سنیں اور سمجھیں")}</strong><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Start with meaningful phrases and short conversations.","معنی خیز جملوں اور مختصر گفتگو سے آغاز کریں۔")}</p></article><article><BookOpen/><strong>{t("Read and notice","پڑھیں اور غور کریں")}</strong><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Meet Arabic in context before memorising grammar labels.","قواعد کی اصطلاحات یاد کرنے سے پہلے عربی کو سیاق و سباق میں سمجھیں۔")}</p></article><article><Brain/><strong>{t("Speak and write","بولیں اور لکھیں")}</strong><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Use what you learn, retrieve it, and make it your own.","جو سیکھیں اسے بولنے، یاد کرنے اور اپنے جملوں میں استعمال کرنے کی مشق کریں۔")}</p></article></section>
      <section className="survival-launch-card"><div className="survival-launch-art" aria-hidden="true"><span>ع</span><i>✦</i><b>⚔</b></div><div className="survival-launch-copy"><span className="section-kicker">{t("LEARN THROUGH PLAY","کھیل کے ذریعے سیکھیں")}</span><h2>{t("Arabic Survival","عربی سروائیول")}</h2><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Enter a continuous survival battle where every Arabic answer strengthens your squad. Practise vocabulary now, with Sarf, Nahw, listening and speaking challenges growing alongside the curriculum.","مسلسل جنگ میں شامل ہوں جہاں ہر درست عربی جواب آپ کے دستے کو مضبوط بناتا ہے۔ ابھی الفاظ کی مشق کریں؛ صرف، نحو، سننے اور بولنے کے مراحل نصاب کے ساتھ آگے بڑھیں گے۔")}</p><a className="primary-button" href="#/game/survival">{t("Enter the battlefield","میدانِ جنگ میں داخل ہوں")} <ChevronRight size={16}/></a></div></section>
      <CourseMap/>      <section className="language-start-card"><div><span className="section-kicker">YOUR FIRST WEEK</span><h2>Greetings and classroom Arabic</h2><p>Learn to greet someone, introduce yourself, ask a simple question, and understand common classroom instructions.</p><div className="language-start-meta"><span>4 skill areas</span><span>14 useful phrases</span><span>Short daily practice</span></div></div><a className="primary-button" href="#/week/01">Start Week 1 <ChevronRight size={16}/></a></section>
      
      <footer className="footer"><span>ARABIC LEARNING <b lang="ar">عَرَبِيَّة</b></span><span>Understand · Use · Reflect · Master</span></footer>
    </main>
  </div>
}

function Diagnostic() {
  const {language}=useUiLanguage()
  const t=(en:string,ur:string)=>tr(language,en,ur)
  const loc=(text:string)=>localized(language,text)
  const [a,setA] = useState<Level[]>(['','','','',''])
  const [result,setResult] = useState(false)
  const labels = [
    ['Arabic script','Can you read a simple, fully vowelled Arabic word aloud?'],
    ['Listening','Can you understand a short, slow Arabic greeting without seeing its translation?'],
    ['Speaking','Can you introduce yourself in one or two simple Arabic sentences?'],
    ['Reading','Can you understand a short, fully vowelled Arabic sentence?'],
    ['Writing','Can you write a simple Arabic sentence about yourself?'],
  ]
  const complete = a.every(Boolean)
  const literacy = a[0] === 'beginner'
  const mostlyNew = a.slice(1).filter(x=>x==='beginner').length >= 3
  return <Shell title="Starting-point check"><main className="language-page"><div className="eyebrow">{t("A SHORT, FRIENDLY SELF-CHECK","ایک مختصر اور آسان خود جائزہ")}</div><h1>{t("Where should we begin?","ہم کہاں سے آغاز کریں؟")}</h1><p className="language-page-lead" lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("This is not an exam. It helps us choose a comfortable starting point. Be honest; you can change your path later.","یہ امتحان نہیں ہے۔ اس سے مناسب ابتدائی مرحلہ منتخب کرنے میں مدد ملے گی۔ درست جواب دیں؛ بعد میں راستہ بدل سکتے ہیں۔")}</p><div className="diagnostic-fields">{labels.map((f,i)=><section className="diagnostic-field" key={f[0]}><div className="diagnostic-field-title"><span>{String(i+1).padStart(2,'0')}</span><div><strong>{loc(f[0])}</strong><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{loc(f[1])}</p></div></div><div className="diagnostic-options">{[['comfortable','Yes, comfortably','جی ہاں، آسانی سے'],['some','A little / with support','تھوڑا سا / مدد کے ساتھ'],['beginner','Not yet','ابھی نہیں']].map(([v,label,ur])=><button type="button" key={v} className={a[i]===v?'selected':''} aria-pressed={a[i]===v} onClick={()=>{setA(old=>old.map((x,j)=>j===i?v as Level:x));setResult(false)}}>{t(label,ur)}</button>)}</div></section>)}</div>{!result?<button className="primary-button diagnostic-submit" disabled={!complete} onClick={()=>{localStorage.setItem('arabic-diagnostic-done','yes');localStorage.setItem('arabic-literacy-needed',literacy?'yes':'no');setResult(true)}}>{t("See my suggested starting point","میرا تجویز کردہ ابتدائی مرحلہ دیکھیں")} <ChevronRight size={16}/></button>:<section className="diagnostic-result"><span className="section-kicker">{t("YOUR SUGGESTED START","آپ کے لیے تجویز کردہ آغاز")}</span><h2>{loc(literacy?"Begin with the Arabic script bridge.":mostlyNew?"Start with functional beginner Arabic.":"Start with Week 1 and use the supports you need.")}</h2><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{loc(literacy?"Strengthen letter recognition, joining, and short vowels. You can explore spoken phrases alongside it.":"The first lessons build listening, speaking, reading, and writing together. Use the supports you need and repeat activities at your own pace.")}</p><div className="diagnostic-result-actions">{literacy&&<a className="quiet-button" href="#/pre-level-1">{t("Open literacy bridge","رسم الخط کے اسباق کھولیں")}</a>}<a className="primary-button" href="#/week/01">{t("Continue to Week 1","ہفتہ ۱ شروع کریں")} <ChevronRight size={16}/></a></div></section>}<p className="diagnostic-footnote" lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Your answers stay in this browser on this device. This is guidance, not a certified proficiency assessment.","آپ کے جوابات اسی آلے کے اسی براؤزر میں محفوظ رہتے ہیں۔ یہ رہنمائی ہے، کسی باقاعدہ مہارت کے امتحان کی سند نہیں۔")}</p></main></Shell>
}

function Shell({children,title}:{children:ReactNode;title:string}) {
 const {language}=useUiLanguage()
 const back=tr(language,"← Learning path","← سیکھنے کا راستہ")
 return <div className="app-shell"><header className="topbar"><a className="brand" href="#/"><span className="brand-mark" lang="ar">عَرَبِيَّة</span><span className="brand-copy"><strong>ARABIC LEARNING</strong><small>{title}</small></span></a><div className="topbar-right"><LanguageSwitcher/><a className="back-link" href="#/">{back}</a></div></header>{children}</div>
}


type PhraseReviewRecord = { box:number; dueAt:number }
const phraseReviewKey = 'arabic-phrase-review-v1'
function loadPhraseReview():Record<number,PhraseReviewRecord> {
 try { return JSON.parse(localStorage.getItem(phraseReviewKey)||'{}') as Record<number,PhraseReviewRecord> }
 catch { return {} }
}
function PhraseReview() {
 const {language}=useUiLanguage()
 const t=(en:string,ur:string)=>tr(language,en,ur)
 const loc=(text:string)=>localized(language,text)
 const [records,setRecords] = useState<Record<number,PhraseReviewRecord>>(loadPhraseReview)
 const [queue] = useState<number[]>(()=>phrases.map((_,i)=>i).filter(i=>!records[i]||records[i].dueAt<=Date.now()))
 const [position,setPosition] = useState(0)
 const [revealed,setRevealed] = useState(false)
 const [remembered,setRemembered] = useState(0)
 const current = queue[position]
 const save = (index:number,record:PhraseReviewRecord) => {
  const next={...records,[index]:record}
  setRecords(next)
  localStorage.setItem(phraseReviewKey,JSON.stringify(next))
  setPosition(position+1)
  setRevealed(false)
 }
 const markRemembered=()=>{const previous=records[current]?.box||0;const box=Math.min(3,previous+1);const days=[0,1,3,7][box];save(current,{box,dueAt:Date.now()+days*24*60*60*1000});setRemembered(n=>n+1)}
 const markAgain=()=>save(current,{box:0,dueAt:Date.now()+10*60*1000})
 if(current===undefined) {
  const future=Object.values(records).filter(r=>r.dueAt>Date.now()).sort((a,b)=>a.dueAt-b.dueAt)[0]
  return <section className="phrase-review-card"><span className="section-kicker">{t("SPACED RECALL","وقفے وقفے سے اعادہ")}</span><h3>{queue.length===0&&Object.keys(records).length===0?t("Your phrase cards are ready","آپ کے جملوں کے کارڈ تیار ہیں"):t("You are caught up for now.","فی الحال آپ کا اعادہ مکمل ہے۔")}</h3><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{queue.length===0&&Object.keys(records).length===0?t("Your new phrases will appear here. Recall the Arabic from the English meaning before revealing the answer.","آپ کے نئے جملے یہاں آئیں گے۔ جواب دیکھنے سے پہلے معنی سے عربی یاد کرنے کی کوشش کریں۔"):t("You reviewed","آپ نے اعادہ کیا")+" "+remembered+" "+t("phrase cards in this session. Come back when the next cards are due.","جملوں کے کارڈ اس نشست میں دیکھے۔ اگلے اعادے کے وقت دوبارہ آئیں۔")}</p>{future&&<small>{t("Next scheduled review:","اگلا مقررہ اعادہ:")} {new Date(future.dueAt).toLocaleString()}</small>}</section>
 }
 const phrase=phrases[current]
 return <section className="phrase-review-card"><div className="phrase-review-head"><div><span className="section-kicker">{t("SPACED RECALL · ACTIVE MEMORY","وقفے وقفے سے اعادہ · فعال یادداشت")}</span><h3>{t("Can you say it without looking?","کیا آپ دیکھے بغیر یہ جملہ بول سکتے ہیں؟")}</h3></div><small>{position+1} / {queue.length}</small></div><div className="phrase-review-prompt"><span>{t("HOW DO YOU SAY THIS IN ARABIC?","یہ عربی میں کیسے کہیں گے؟")}</span><strong lang={language} dir={language==="ur"?"rtl":"ltr"}>{loc(phrase[2])}</strong>{revealed?<><b lang="ar" dir="rtl">{phrase[0]}</b><small>{phrase[1]}</small></>:<button className="primary-button" onClick={()=>setRevealed(true)}>{t("Reveal Arabic","عربی دکھائیں")} <ChevronRight size={15}/></button>}</div>{revealed&&<div className="phrase-review-actions"><button className="review-again" onClick={markAgain}>{t("Need more practice","مزید مشق کی ضرورت ہے")}</button><button className="review-known" onClick={markRemembered}>{t("I remembered it","مجھے یاد آ گیا")}</button></div>}<p className="phrase-review-note" lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Cards you remember return after 1, 3, then 7 days. Cards needing practice return sooner. This is a simple review schedule, not a proficiency score.","جو جملے یاد رہیں وہ ۱، پھر ۳، پھر ۷ دن بعد واپس آئیں گے۔ جن جملوں میں مزید مشق درکار ہو وہ جلد واپس آئیں گے۔ یہ اعادے کا آسان نظام ہے، مہارت کا اسکور نہیں۔")}</p></section>
}

type ChatTurn = { prompt:string; meaning:string; choices:{text:string;meaning:string;correct:boolean}[] }
const chatTurns:ChatTurn[] = [
 {prompt:'السَّلَامُ عَلَيْكُمْ',meaning:'Peace be upon you.',choices:[{text:'وَعَلَيْكُمُ السَّلَامُ',meaning:'And peace be upon you.',correct:true},{text:'اِسْمِي عَلِيٌّ',meaning:'My name is Ali.',correct:false},{text:'أَنَا بِخَيْرٍ',meaning:'I am well.',correct:false}]},
 {prompt:'مَا اسْمُكَ؟',meaning:'What is your name?',choices:[{text:'أَنَا مِنَ الْهِنْدِ',meaning:'I am from India.',correct:false},{text:'اِسْمِي عَلِيٌّ',meaning:'My name is Ali.',correct:true},{text:'وَعَلَيْكُمُ السَّلَامُ',meaning:'And peace be upon you.',correct:false}]},
 {prompt:'كَيْفَ حَالُكَ؟',meaning:'How are you?',choices:[{text:'أَنَا بِخَيْرٍ، شُكْرًا',meaning:'I am well, thank you.',correct:true},{text:'مَا اسْمُكَ؟',meaning:'What is your name?',correct:false},{text:'اِسْمِي عَلِيٌّ',meaning:'My name is Ali.',correct:false}]},
 {prompt:'مِنْ أَيْنَ أَنْتَ؟',meaning:'Where are you from?',choices:[{text:'كَيْفَ حَالُكَ؟',meaning:'How are you?',correct:false},{text:'أَنَا مِنَ الْهِنْدِ',meaning:'I am from India.',correct:true},{text:'السَّلَامُ عَلَيْكُمْ',meaning:'Peace be upon you.',correct:false}]}
]
function ConversationPractice() {
 const {language}=useUiLanguage()
 const t=(en:string,ur:string)=>tr(language,en,ur)
 const loc=(text:string)=>localized(language,text)
 const [step,setStep]=useState(0)
 const [history,setHistory]=useState<{text:string;meaning:string}[]>([])
 const [feedback,setFeedback]=useState('')
 const finished=step>=chatTurns.length
 const turn=chatTurns[Math.min(step,chatTurns.length-1)]
 const answer=(choice:{text:string;meaning:string;correct:boolean})=>{
  if(!choice.correct){setFeedback(t('Not quite. Think about what the other person just asked, then choose a reply that fits.','ابھی درست نہیں۔ سوچیں کہ دوسرے شخص نے کیا پوچھا ہے، پھر اس کے مطابق جواب منتخب کریں۔'));return}
  setHistory(old=>[...old,{text:choice.text,meaning:choice.meaning}])
  setFeedback('')
  setStep(n=>n+1)
 }
 const restart=()=>{setStep(0);setHistory([]);setFeedback('')}
 return <div className="conversation-practice">
  <div className="chat-topline"><span><MessageCircle size={15}/> {t("Conversation practice","گفتگو کی مشق")} <em className="chat-participant-key"><span>{t("1 · Partner","۱ · ساتھی")}</span><span>{t("2 · You","۲ · آپ")}</span></em></span><small>{finished?t("Completed","مکمل"):t("Turn","باری") + " "+(step+1)+" "+t("of","میں سے")+" "+chatTurns.length}</small></div>
  <div className="chat-transcript" aria-live="polite">
   {chatTurns.slice(0,step+1).map((item,i)=><div className="chat-turn" key={i}><div className="chat-message partner-message"><span className="chat-avatar partner-avatar"><UserRound size={17}/><i>1</i></span><div className="chat-bubble-wrap"><small><b>{t("PERSON 1","شخص ۱")}</b> · {t("YOUR PARTNER","آپ کا ساتھی")}</small><div className="chat-bubble"><b className="chat-arabic-line" lang="ar" dir="rtl">{item.prompt}</b><span lang={language} dir={language==="ur"?"rtl":"ltr"}>{loc(item.meaning)}</span><button aria-label={t("Hear this Arabic message","یہ عربی پیغام سنیں")} onClick={()=>sayArabic(item.prompt)}><Volume2 size={14}/> {t("Listen","سنیں")}</button></div></div></div>{history[i]&&<div className="chat-message learner-message"><div className="chat-bubble-wrap"><small><b>{t("PERSON 2","شخص ۲")}</b> · {t("YOU","آپ")}</small><div className="chat-bubble"><b className="chat-arabic-line" lang="ar" dir="rtl">{history[i].text}</b><span lang={language} dir={language==="ur"?"rtl":"ltr"}>{loc(history[i].meaning)}</span></div></div><span className="chat-avatar learner-avatar"><UserRound size={17}/><i>2</i></span></div>}</div>)}
   {finished&&<div className="chat-message partner-message"><span className="chat-avatar partner-avatar"><UserRound size={17}/><i>1</i></span><div className="chat-bubble-wrap"><small><b>PERSON 1</b> · YOUR PARTNER</small><div className="chat-bubble"><b className="chat-arabic-line" lang="ar" dir="rtl">سُرِرْتُ بِلِقَائِكَ!</b><span lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Nice to meet you!","آپ سے مل کر خوشی ہوئی!")}</span></div></div></div>}
  </div>
  {!finished?<div className="chat-reply-area"><div className="chat-stage-label">{t("YOUR TURN · PERSON 2","آپ کی باری · شخص ۲")}</div><strong>{t("What would you say next?","آپ آگے کیا کہیں گے؟")}</strong><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Choose the reply that makes sense in this conversation.","اس گفتگو کے مطابق مناسب جواب منتخب کریں۔")}</p><div className="chat-reply-options">{turn.choices.map((choice,i)=><button key={i} onClick={()=>answer(choice)}><b className="chat-arabic-line" lang="ar" dir="rtl">{choice.text}</b><span lang={language} dir={language==="ur"?"rtl":"ltr"}>{loc(choice.meaning)}</span></button>)}</div>{feedback&&<p className="chat-feedback" role="status">{feedback}</p>}</div>:<div className="chat-finish"><strong>مُمْتَازٌ! {t("You kept the conversation going.","آپ نے گفتگو جاری رکھی۔")}</strong><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("You replied to a greeting, gave your name, answered how you were, and said where you were from. Try the conversation again and say each line aloud.","آپ نے سلام کا جواب دیا، اپنا نام بتایا، خیریت کا جواب دیا اور بتایا کہ آپ کہاں سے ہیں۔ دوبارہ گفتگو کریں اور ہر جملہ بلند آواز سے بولیں۔")}</p><button className="quiet-button" onClick={restart}><RotateCcw size={14}/> {t("Practise again","دوبارہ مشق کریں")}</button></div>}
 </div>
}

function WeekOne() {
 const {language}=useUiLanguage()
 const t=(en:string,ur:string)=>tr(language,en,ur)
 const loc=(text:string)=>localized(language,text)
 const [revealed,setRevealed] = useState<number[]>([])
 const [writing,setWriting] = useState('')
 const [completed,setCompleted] = useState<string[]>(JSON.parse(localStorage.getItem('arabic-week-01-sections')||'[]'))
 const [support,setSupport] = useState(false)
 const toggle = (key:string) => setCompleted(old=>{const next=old.includes(key)?old.filter(x=>x!==key):[...old,key];localStorage.setItem('arabic-week-01-sections',JSON.stringify(next));if(next.length===4)localStorage.setItem('arabic-week-01-done','yes');else localStorage.removeItem('arabic-week-01-done');return next})
 const progress = completed.length/4*100
 return <Shell title={t("Week 1 · Greetings and classroom","ہفتہ ۱ · سلام اور کلاس روم")}><main className="language-page week-one-page"><div className="eyebrow">{t("WEEK 01 · GREETINGS AND CLASSROOM","ہفتہ ۰۱ · سلام اور کلاس روم")}</div><h1>{t("Let’s begin speaking Arabic.","آئیے عربی بولنا شروع کریں۔")}</h1><p className="language-page-lead" lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("By the end of this week, you can greet someone, introduce yourself, ask a simple question, and understand common classroom instructions.","اس ہفتے کے اختتام تک آپ کسی کو سلام کر سکیں گے، اپنا تعارف کرا سکیں گے، آسان سوال پوچھ سکیں گے اور کلاس روم کی عام ہدایات سمجھ سکیں گے۔")}</p><div className="week-progress-card"><div><strong>{t("Your Week 1 practice","ہفتہ ۱ کی مشق")}</strong><span>{completed.length} {t("of 4 learning areas explored","میں سے ۴ حصے دیکھے گئے")}</span></div><div className="diagnostic-progress"><span style={{width:progress+'%'}}/></div></div><MuqaddamaCapsule week="01"/>
 <section className="language-lesson-section week-stage-card"><div className="week-stage-heading"><span className="week-stage-number">01</span><div><span className="section-kicker">{t("STAGE 1 OF 4 · LEARN THE PHRASES","مرحلہ ۱ از ۴ · جملے سیکھیں")}</span><h2>{t("Meet someone","کسی سے ملیں")}</h2><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("First, recognise and hear the expressions. Open each card to reveal its meaning.","پہلے جملوں کو پہچانیں اور سنیں۔ معنی دیکھنے کے لیے ہر کارڈ کھولیں۔")}</p></div></div><div className="language-section-heading week-stage-subheading"><span className="section-kicker">{t("USEFUL PHRASES","مفید جملے")}</span><h2>{t("Meet someone","کسی سے ملیں")}</h2><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Tap a phrase to reveal its meaning. Use the speaker button for your browser’s computer-generated Arabic voice, if available.","معنی دیکھنے کے لیے جملے پر دبائیں۔ دستیاب ہونے پر اسپیکر کا بٹن دباکر براؤزر کی مصنوعی عربی آواز سنیں۔")}</p></div><div className="phrase-grid">{phrases.map((p,i)=><article className={'phrase-card '+(revealed.includes(i)?'revealed':'')} key={p[0]}><button type="button" className="phrase-reveal" onClick={()=>setRevealed(old=>old.includes(i)?old.filter(x=>x!==i):[...old,i])}><span>{t("PHRASE","جملہ")} {String(i+1).padStart(2,'0')} · {revealed.includes(i)?t("HIDE","چھپائیں"):t("REVEAL","دکھائیں")}</span><b lang="ar" dir="rtl">{p[0]}</b><small>{p[1]}</small>{revealed.includes(i)&&<span className="phrase-meaning"><strong>{loc(p[2])}</strong><i lang={language} dir={language==="ur"?"rtl":"ltr"}>{loc(p[3])}</i></span>}</button><button className="phrase-speak" onClick={()=>sayArabic(p[0])}><Volume2 size={14}/> {t("Hear computer voice","کمپیوٹر کی آواز سنیں")}</button></article>)}</div><button className="quiet-button section-complete-button" onClick={()=>toggle('phrases')}>{completed.includes('phrases')?t("✓ Phrases explored","✓ جملوں کی مشق ہو گئی"):t("Mark phrases explored","جملوں کی مشق مکمل نشان زد کریں")}</button></section>
 <aside className="week-support-tool"><div><span className="section-kicker">{t("OPTIONAL · DAILY MEMORY PRACTICE","اختیاری · روزانہ یادداشت کی مشق")}</span><strong>{t("Review phrases you have already learned","پہلے سیکھے ہوئے جملوں کا اعادہ کریں")}</strong><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("A short recall activity—not another required stage.","یہ مختصر یادداشت کی مشق ہے، لازمی مرحلہ نہیں۔")}</p></div><PhraseReview/></aside>
 <section className="language-lesson-section week-stage-card"><div className="week-stage-heading"><span className="week-stage-number">02</span><div><span className="section-kicker">{t("STAGE 2 OF 4 · LISTEN AND RESPOND","مرحلہ ۲ از ۴ · سنیں اور جواب دیں")}</span><h2>{t("Have a short conversation","مختصر گفتگو کریں")}</h2><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Follow the chat and choose a reply that fits what the other person says.","گفتگو سنیں اور دوسرے شخص کی بات کے مطابق جواب منتخب کریں۔")}</p></div></div><div className="language-section-heading week-stage-subheading"><span className="section-kicker">{t("CONVERSATION PRACTICE","گفتگو کی مشق")}</span><h2>{t("Your first real conversation","آپ کی پہلی حقیقی گفتگو")}</h2><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Imagine you have just met someone. Read the incoming message, then choose a natural reply. Listen to the Arabic and say your answer aloud before tapping it.","تصور کریں کہ آپ ابھی کسی سے ملے ہیں۔ اس کا پیغام پڑھیں اور فطری جواب منتخب کریں۔ عربی سنیں اور جواب منتخب کرنے سے پہلے بلند آواز سے بولیں۔")}</p></div><ConversationPractice/><button className="quiet-button section-complete-button" onClick={()=>toggle('listening')}>{completed.includes('listening')?t('✓ Listening explored','✓ سننے کی مشق ہو گئی'):t('Mark listening explored','سننے کی مشق مکمل نشان زد کریں')}</button></section>
 <section className="language-lesson-section week-stage-card"><div className="week-stage-heading"><span className="week-stage-number">03</span><div><span className="section-kicker">{t("STAGE 3 OF 4 · READ IN CONTEXT","مرحلہ ۳ از ۴ · سیاق میں پڑھیں")}</span><h2>{t("Understand classroom Arabic","کلاس روم کی عربی سمجھیں")}</h2><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Recognise common instructions, then read a short passage.","عام ہدایات پہچانیں، پھر مختصر عبارت پڑھیں۔")}</p></div></div><div className="language-section-heading week-stage-subheading"><span className="section-kicker">{t("READ AND NOTICE","پڑھیں اور غور کریں")}</span><h2>{t("Read the classroom words","کلاس روم کے الفاظ پڑھیں")}</h2><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("These are instructions you will meet often. Notice the sound and meaning; no grammar table is needed.","یہ وہ ہدایات ہیں جو آپ کو بار بار ملیں گی۔ آواز اور معنی پر غور کریں؛ قواعد کا جدول ضروری نہیں۔")}</p></div><div className="classroom-word-list">{commands.map(x=><div key={x[0]}><b lang="ar" dir="rtl">{x[0]}</b><span lang={language} dir={language==="ur"?"rtl":"ltr"}>{loc(x[1])}</span><small>{x[2]}</small><button aria-label={t("Hear classroom instruction","کلاس کی ہدایت سنیں")} onClick={()=>sayArabic(x[0])}><Volume2 size={15}/></button></div>)}</div><div className="reading-passage"><span className="section-kicker">{t("A MINI READING","مختصر مطالعہ")}</span><p lang="ar" dir="rtl">السَّلَامُ عَلَيْكُمْ. اِسْمِي عَلِيٌّ. أَنَا طَالِبٌ. أَقْرَأُ الْعَرَبِيَّةَ.</p><small lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Peace be upon you. My name is Ali. I am a student. I read Arabic.","آپ پر سلامتی ہو۔ میرا نام علی ہے۔ میں طالب علم ہوں۔ میں عربی پڑھتا ہوں۔")}</small><button className="quiet-button" onClick={()=>setSupport(!support)}>{support?t('Hide reading support','مطالعے میں مدد چھپائیں'):t('Show reading support','مطالعے میں مدد دکھائیں')}</button>{support&&<p className="reading-support" lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Read in short groups:","چھوٹے حصوں میں پڑھیں:")} السَّلَامُ عَلَيْكُمْ / اِسْمِي عَلِيٌّ / أَنَا طَالِبٌ / أَقْرَأُ الْعَرَبِيَّةَ. {t("Cover the translation and say what you understood.","ترجمہ چھپا کر بتائیں کہ آپ نے کیا سمجھا۔")}</p>}</div><button className="quiet-button section-complete-button" onClick={()=>toggle('reading')}>{completed.includes('reading')?t('✓ Reading explored','✓ مطالعے کی مشق ہو گئی'):t('Mark reading explored','مطالعے کی مشق مکمل نشان زد کریں')}</button></section>
 <section className="language-lesson-section week-stage-card"><div className="week-stage-heading"><span className="week-stage-number">04</span><div><span className="section-kicker">{t("STAGE 4 OF 4 · MAKE IT YOURS","مرحلہ ۴ از ۴ · خود استعمال کریں")}</span><h2>{t("Speak and write about yourself","اپنے بارے میں بولیں اور لکھیں")}</h2><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Use the expressions without copying the model word for word.","مثالی جملے کی لفظ بہ لفظ نقل کیے بغیر ان جملوں کو استعمال کریں۔")}</p></div></div><div className="language-section-heading week-stage-subheading"><span className="section-kicker">{t("YOUR OWN INTRODUCTION","اپنا تعارف")}</span><h2>{t("Make the language yours","عربی کو اپنی زبان بنائیں")}</h2><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Say the lines aloud, then write a short introduction. You may use your own name and country.","جملے بلند آواز سے بولیں، پھر اپنا مختصر تعارف لکھیں۔ اپنا نام اور ملک استعمال کر سکتے ہیں۔")}</p></div><div className="speaking-prompt"><strong>{t("Speaking challenge","بولنے کی مشق")}</strong><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Greet someone and introduce yourself using these frames:","ان جملوں کی مدد سے کسی کو سلام کریں اور اپنا تعارف کرائیں۔")}</p><div lang="ar" dir="rtl">السَّلَامُ عَلَيْكُمْ. اِسْمِي _____. أَنَا مِنْ _____.</div><button className="quiet-button" onClick={()=>sayArabic('السَّلَامُ عَلَيْكُمْ. اِسْمِي عَلِيٌّ. أَنَا مِنَ الْهِنْدِ.')}>{t("Hear an example","مثال سنیں")} <Volume2 size={14}/></button></div><label className="writing-task"><strong>{t("Writing challenge","لکھنے کی مشق")}</strong><span lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Write two or three simple Arabic sentences about yourself.","اپنے بارے میں عربی کے دو یا تین آسان جملے لکھیں۔")}</span><textarea dir="rtl" lang="ar" value={writing} onChange={e=>setWriting(e.target.value)} placeholder="السَّلَامُ عَلَيْكُمْ. اِسْمِي ..."/></label><p className="writing-feedback">{writing.trim().length>=8?t('Good start. Read your sentences aloud and check that each one communicates what you intend.','اچھی شروعات ہے۔ اپنے جملے بلند آواز سے پڑھیں اور دیکھیں کہ وہ آپ کا مطلب واضح کرتے ہیں۔'):t('Try writing at least one greeting and one sentence about yourself.','کم از کم ایک سلام اور اپنے بارے میں ایک جملہ لکھنے کی کوشش کریں۔')}</p><button className="quiet-button section-complete-button" onClick={()=>toggle('production')}>{completed.includes('production')?t('✓ Speaking and writing explored','✓ بولنے اور لکھنے کی مشق ہو گئی'):t('Mark speaking and writing explored','بولنے اور لکھنے کی مشق مکمل نشان زد کریں')}</button></section>
 <section className="week-finish-card"><span className="section-kicker">{t("WEEK 1 CHECKPOINT","ہفتہ ۱ کا جائزہ")}</span><h2>{completed.length===4?t("You have explored all four learning areas.","آپ نے سیکھنے کے چاروں حصے دیکھ لیے ہیں۔"):t("Keep going, one small step at a time.","آہستہ آہستہ ایک ایک قدم آگے بڑھیں۔")}</h2><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{completed.length===4?t("Repeat the activities over several days to make the phrases easier to recall.","جملوں کو آسانی سے یاد کرنے کے لیے کئی دن تک ان مشقوں کو دہرائیں۔"):t("Explore each learning area and return to the phrases for spaced practice.","ہر حصے کی مشق کریں اور وقفے وقفے سے جملوں کا اعادہ کریں۔")}</p><a className="primary-button" href="#/">{t("Return to your learning path","اپنے سیکھنے کے راستے پر واپس جائیں")} <ChevronRight size={16}/></a></section><p className="audio-disclaimer" lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Pronunciation note: audio buttons use the voice installed by your browser/device. It is computer-generated, may not be available, and is not a verified human recording. Early Arabic content is fully vowelled.","تلفظ کا نوٹ: آڈیو بٹن آپ کے براؤزر یا آلے میں نصب آواز استعمال کرتے ہیں۔ یہ کمپیوٹر سے تیار شدہ آواز ہے، ہر جگہ دستیاب نہیں اور انسانی ریکارڈنگ کی تصدیق شدہ مثال نہیں۔ ابتدائی عربی عبارت پر اعراب موجود ہیں۔")}</p></main></Shell>
}


type ScenarioChoice = { text:string; transliteration:string; meaning:string; correct:boolean }
type ScenarioTurn = { prompt:string; transliteration:string; meaning:string; choices:ScenarioChoice[] }
type ScenarioWeekData = { number:string; title:string; subtitle:string; outcome:string; vocabulary:{ar:string;latin:string;meaning:string}[]; turns:ScenarioTurn[]; mission:string; model:string; reflection:string }
const scenarioWeeks:Record<string,ScenarioWeekData> = {
 '02': {
  number:'02', title:'My day and my home', subtitle:'Talk about familiar people, places, and everyday actions.',
  outcome:'By the end of this week, you can say who is at home, describe a simple daily action, and ask where something is.',
  vocabulary:[
   {ar:'هٰذَا بَيْتِي',latin:'hādhā baytī',meaning:'This is my house.'},
   {ar:'هٰذِهِ أُمِّي',latin:'hādhihi ummī',meaning:'This is my mother.'},
   {ar:'أَبِي فِي الْبَيْتِ',latin:'abī fī l-bayti',meaning:'My father is at home.'},
   {ar:'أَقْرَأُ كِتَابًا',latin:'aqraʾu kitāban',meaning:'I read a book.'},
   {ar:'أَكْتُبُ دَرْسِي',latin:'aktubu darsī',meaning:'I write my lesson.'},
   {ar:'أَيْنَ الْكِتَابُ؟',latin:'ayna l-kitābu?',meaning:'Where is the book?'}
  ],
  turns:[
   {prompt:'أَيْنَ الْكِتَابُ؟',transliteration:'ayna l-kitābu?',meaning:'Where is the book?',choices:[
    {text:'الْكِتَابُ عَلَى الطَّاوِلَةِ',transliteration:'al-kitābu ʿalā ṭ-ṭāwilati',meaning:'The book is on the table.',correct:true},
    {text:'أَنَا أَقْرَأُ',transliteration:'anā aqraʾu',meaning:'I am reading.',correct:false},
    {text:'هٰذِهِ أُمِّي',transliteration:'hādhihi ummī',meaning:'This is my mother.',correct:false}]},
   {prompt:'مَاذَا تَفْعَلُ؟',transliteration:'mādhā tafʿalu?',meaning:'What are you doing?',choices:[
    {text:'أَكْتُبُ دَرْسِي',transliteration:'aktubu darsī',meaning:'I am writing my lesson.',correct:true},
    {text:'فِي الْبَيْتِ',transliteration:'fī l-bayti',meaning:'In the house.',correct:false},
    {text:'مِنْ فَضْلِكَ',transliteration:'min faḍlika',meaning:'Please.',correct:false}]},
   {prompt:'مَنْ فِي الْبَيْتِ؟',transliteration:'man fī l-bayti?',meaning:'Who is at home?',choices:[
    {text:'أَبِي وَأُمِّي',transliteration:'abī wa-ummī',meaning:'My father and my mother.',correct:true},
    {text:'أَيْنَ الْبَيْتُ؟',transliteration:'ayna l-baytu?',meaning:'Where is the house?',correct:false},
    {text:'أَنَا مِنْ هُنَا',transliteration:'anā min hunā',meaning:'I am from here.',correct:false}]}
  ],
  mission:'Tell a partner three things: who is at home, what you do each day, and where one familiar object is.',
  model:'هٰذَا بَيْتِي. أَقْرَأُ كِتَابًا. الْكِتَابُ عَلَى الطَّاوِلَةِ.',
  reflection:'Can you answer أَيْنَ؟ (Where?), مَنْ؟ (Who?), and مَاذَا؟ (What?) without looking at the English?'
 },
 '03': {
  number:'03', title:'Food, shopping, and polite requests', subtitle:'Use Arabic to ask for something, express a preference, and respond politely.',
  outcome:'By the end of this week, you can ask for water or food, say what you like, and complete a short exchange in a shop or café.',
  vocabulary:[
   {ar:'مَاءٌ مِنْ فَضْلِكَ',latin:'māʾun min faḍlika',meaning:'Water, please.'},
   {ar:'أُرِيدُ خُبْزًا',latin:'urīdu khubzan',meaning:'I want bread.'},
   {ar:'بِكَمْ هٰذَا؟',latin:'bikam hādhā?',meaning:'How much is this?'},
   {ar:'هٰذَا لَذِيذٌ',latin:'hādhā ladhīdhun',meaning:'This is delicious.'},
   {ar:'أُحِبُّ التُّفَّاحَ',latin:'uḥibbu t-tuffāḥa',meaning:'I like apples.'},
   {ar:'شُكْرًا جَزِيلًا',latin:'shukran jazīlan',meaning:'Thank you very much.'}
  ],
  turns:[
   {prompt:'مَاذَا تُرِيدُ؟',transliteration:'mādhā turīdu?',meaning:'What would you like?',choices:[
    {text:'أُرِيدُ خُبْزًا',transliteration:'urīdu khubzan',meaning:'I would like bread.',correct:true},
    {text:'بِكَمْ هٰذَا؟',transliteration:'bikam hādhā?',meaning:'How much is this?',correct:false},
    {text:'أَنَا مِنَ الْهِنْدِ',transliteration:'anā mina l-hindi',meaning:'I am from India.',correct:false}]},
   {prompt:'هَلْ تُرِيدُ مَاءً؟',transliteration:'hal turīdu māʾan?',meaning:'Would you like water?',choices:[
    {text:'نَعَمْ، مِنْ فَضْلِكَ',transliteration:'naʿam, min faḍlika',meaning:'Yes, please.',correct:true},
    {text:'أَيْنَ الْكِتَابُ؟',transliteration:'ayna l-kitābu?',meaning:'Where is the book?',correct:false},
    {text:'هٰذَا بَيْتِي',transliteration:'hādhā baytī',meaning:'This is my house.',correct:false}]},
   {prompt:'كَيْفَ الطَّعَامُ؟',transliteration:'kayfa ṭ-ṭaʿāmu?',meaning:'How is the food?',choices:[
    {text:'لَذِيذٌ، شُكْرًا',transliteration:'ladhīdhun, shukran',meaning:'Delicious, thank you.',correct:true},
    {text:'فِي الْبَيْتِ',transliteration:'fī l-bayti',meaning:'In the house.',correct:false},
    {text:'مَا اسْمُكَ؟',transliteration:'mā ismuka?',meaning:'What is your name?',correct:false}]}
  ],
  mission:'Role-play ordering a simple snack or drink. Ask for one item, ask its price, and thank the shopkeeper.',
  model:'أُرِيدُ مَاءً وَخُبْزًا، مِنْ فَضْلِكَ. شُكْرًا جَزِيلًا.',
  reflection:'Can you make a polite request and understand a simple question about what you want?'
 },
 '04': {
  number:'04', title:'Places, directions, and meeting people', subtitle:'Find familiar places and keep a simple conversation going.',
  outcome:'By the end of this week, you can ask where a place is, understand basic directions, and describe where you are going.',
  vocabulary:[
   {ar:'أَيْنَ الْمَكْتَبَةُ؟',latin:'ayna l-maktabatu?',meaning:'Where is the library?'},
   {ar:'الْمَسْجِدُ قَرِيبٌ',latin:'al-masjidu qarībun',meaning:'The mosque is near.'},
   {ar:'اِذْهَبْ إِلَى الْيَمِينِ',latin:'idhhab ilā l-yamīni',meaning:'Go to the right.'},
   {ar:'اِذْهَبْ إِلَى الْيَسَارِ',latin:'idhhab ilā l-yasāri',meaning:'Go to the left.'},
   {ar:'أَنَا ذَاهِبٌ إِلَى الْمَكْتَبَةِ',latin:'anā dhāhibun ilā l-maktabati',meaning:'I am going to the library.'},
   {ar:'هُنَا',latin:'hunā',meaning:'Here.'}
  ],
  turns:[
   {prompt:'أَيْنَ الْمَكْتَبَةُ؟',transliteration:'ayna l-maktabatu?',meaning:'Where is the library?',choices:[
    {text:'الْمَكْتَبَةُ قَرِيبَةٌ',transliteration:'al-maktabatu qarībatun',meaning:'The library is nearby.',correct:true},
    {text:'أُرِيدُ خُبْزًا',transliteration:'urīdu khubzan',meaning:'I want bread.',correct:false},
    {text:'أَنَا بِخَيْرٍ',transliteration:'anā bikhayrin',meaning:'I am well.',correct:false}]},
   {prompt:'إِلَى أَيْنَ تَذْهَبُ؟',transliteration:'ilā ayna tadhhabu?',meaning:'Where are you going?',choices:[
    {text:'أَذْهَبُ إِلَى الْمَسْجِدِ',transliteration:'adhhabu ilā l-masjidi',meaning:'I am going to the mosque.',correct:true},
    {text:'الْمَسْجِدُ قَرِيبٌ',transliteration:'al-masjidu qarībun',meaning:'The mosque is near.',correct:false},
    {text:'شُكْرًا جَزِيلًا',transliteration:'shukran jazīlan',meaning:'Thank you very much.',correct:false}]},
   {prompt:'كَيْفَ أَذْهَبُ إِلَى الْمَكْتَبَةِ؟',transliteration:'kayfa adhhabu ilā l-maktabati?',meaning:'How do I get to the library?',choices:[
    {text:'اِذْهَبْ إِلَى الْيَمِينِ',transliteration:'idhhab ilā l-yamīni',meaning:'Go to the right.',correct:true},
    {text:'مَاءٌ مِنْ فَضْلِكَ',transliteration:'māʾun min faḍlika',meaning:'Water, please.',correct:false},
    {text:'هٰذَا كِتَابِي',transliteration:'hādhā kitābī',meaning:'This is my book.',correct:false}]}
  ],
  mission:'Imagine a visitor asks for the library. Give a simple direction, then say where you are going.',
  model:'الْمَكْتَبَةُ قَرِيبَةٌ. اِذْهَبْ إِلَى الْيَمِينِ. أَنَا ذَاهِبٌ إِلَى الْمَسْجِدِ.',
  reflection:'Can you ask أَيْنَ؟ and understand قَرِيبٌ، يَمِينٌ، يَسَارٌ؟'
 }
}

scenarioWeeks['05']={
 number:'05',title:'Weather, feelings, and plans',subtitle:'Describe how you feel, talk about the weather, and say what you plan to do.',
 outcome:'By the end of this week, you can describe simple weather and feelings, ask how someone is, and say what you will do today.',
 vocabulary:[
  {ar:'كَيْفَ حَالُكَ الْيَوْمَ؟',latin:'kayfa ḥāluka l-yawma?',meaning:'How are you today?'},
  {ar:'أَنَا سَعِيدٌ',latin:'anā saʿīdun',meaning:'I am happy.'},
  {ar:'أَنَا تَعْبَانُ قَلِيلًا',latin:'anā taʿbānu qalīlan',meaning:'I am a little tired.'},
  {ar:'الْجَوُّ جَمِيلٌ',latin:'al-jawwu jamīlun',meaning:'The weather is beautiful.'},
  {ar:'الْيَوْمَ حَارٌّ',latin:'al-yawma ḥārrun',meaning:'It is hot today.'},
  {ar:'مَاذَا سَتَفْعَلُ الْيَوْمَ؟',latin:'mādhā satafʿalu l-yawma?',meaning:'What will you do today?'}
 ],
 turns:[
  {prompt:'كَيْفَ حَالُكَ الْيَوْمَ؟',transliteration:'kayfa ḥāluka l-yawma?',meaning:'How are you today?',choices:[
   {text:'أَنَا سَعِيدٌ، شُكْرًا',transliteration:'anā saʿīdun, shukran',meaning:'I am happy, thank you.',correct:true},
   {text:'الْجَوُّ جَمِيلٌ',transliteration:'al-jawwu jamīlun',meaning:'The weather is beautiful.',correct:false},
   {text:'أَيْنَ الْمَكْتَبَةُ؟',transliteration:'ayna l-maktabatu?',meaning:'Where is the library?',correct:false}]},
  {prompt:'كَيْفَ الْجَوُّ؟',transliteration:'kayfa l-jawwu?',meaning:'How is the weather?',choices:[
   {text:'الْجَوُّ حَارٌّ الْيَوْمَ',transliteration:'al-jawwu ḥārrun l-yawma',meaning:'It is hot today.',correct:true},
   {text:'أَنَا أَقْرَأُ كِتَابًا',transliteration:'anā aqraʾu kitāban',meaning:'I am reading a book.',correct:false},
   {text:'أُرِيدُ مَاءً',transliteration:'urīdu māʾan',meaning:'I want water.',correct:false}]},
  {prompt:'مَاذَا سَتَفْعَلُ الْيَوْمَ؟',transliteration:'mādhā satafʿalu l-yawma?',meaning:'What will you do today?',choices:[
   {text:'سَأَقْرَأُ وَأَدْرُسُ',transliteration:'sa-aqraʾu wa-adrusu',meaning:'I will read and study.',correct:true},
   {text:'أَنَا تَعْبَانُ قَلِيلًا',transliteration:'anā taʿbānu qalīlan',meaning:'I am a little tired.',correct:false},
   {text:'الْمَسْجِدُ قَرِيبٌ',transliteration:'al-masjidu qarībun',meaning:'The mosque is near.',correct:false}]}
 ],
 mission:'Tell a friend how you feel, describe today’s weather, and say two things you plan to do.',
 model:'أَنَا بِخَيْرٍ. الْجَوُّ جَمِيلٌ. سَأَقْرَأُ وَأَدْرُسُ الْيَوْمَ.',
 reflection:'Can you answer كَيْفَ؟ (How?), describe the weather, and say what you will do?'
}
scenarioWeeks['06']={
 number:'06',title:'In class: ask, understand, and respond',subtitle:'Become comfortable using Arabic to learn with a teacher and classmates.',
 outcome:'By the end of this week, you can ask someone to repeat, say when you do not understand, ask the meaning of a word, and respond to simple classroom instructions.',
 vocabulary:[
  {ar:'لَا أَفْهَمُ',latin:'lā afhamu',meaning:'I do not understand.'},
  {ar:'أَعِدْ مِنْ فَضْلِكَ',latin:'aʿid min faḍlika',meaning:'Please repeat.'},
  {ar:'مَاذَا تَعْنِي هٰذِهِ الْكَلِمَةُ؟',latin:'mādhā taʿnī hādhihi l-kalimatu?',meaning:'What does this word mean?'},
  {ar:'هَلْ يُمْكِنُكَ أَنْ تُسَاعِدَنِي؟',latin:'hal yumkinuka an tusāʿidanī?',meaning:'Can you help me?'},
  {ar:'نَعَمْ، فَهِمْتُ',latin:'naʿam, fahimtu',meaning:'Yes, I understood.'},
  {ar:'اِفْتَحِ الْكِتَابَ',latin:'iftaḥi l-kitāba',meaning:'Open the book.'}
 ],
 turns:[
  {prompt:'هَلْ فَهِمْتَ؟',transliteration:'hal fahimta?',meaning:'Did you understand?',choices:[
   {text:'لَا، لَا أَفْهَمُ',transliteration:'lā, lā afhamu',meaning:'No, I do not understand.',correct:true},
   {text:'أَنَا مِنَ الْهِنْدِ',transliteration:'anā mina l-hindi',meaning:'I am from India.',correct:false},
   {text:'الْجَوُّ جَمِيلٌ',transliteration:'al-jawwu jamīlun',meaning:'The weather is beautiful.',correct:false}]},
  {prompt:'مَاذَا تَحْتَاجُ؟',transliteration:'mādhā taḥtāju?',meaning:'What do you need?',choices:[
   {text:'أَعِدْ مِنْ فَضْلِكَ',transliteration:'aʿid min faḍlika',meaning:'Please repeat.',correct:true},
   {text:'أَنَا سَعِيدٌ',transliteration:'anā saʿīdun',meaning:'I am happy.',correct:false},
   {text:'هٰذَا بَيْتِي',transliteration:'hādhā baytī',meaning:'This is my house.',correct:false}]},
  {prompt:'هَلْ تُرِيدُ مُسَاعَدَةً؟',transliteration:'hal turīdu musāʿadatan?',meaning:'Would you like help?',choices:[
   {text:'نَعَمْ، مِنْ فَضْلِكَ',transliteration:'naʿam, min faḍlika',meaning:'Yes, please.',correct:true},
   {text:'بِكَمْ هٰذَا؟',transliteration:'bikam hādhā?',meaning:'How much is this?',correct:false},
   {text:'أَيْنَ الْمَسْجِدُ؟',transliteration:'ayna l-masjidu?',meaning:'Where is the mosque?',correct:false}]}
 ],
 mission:'Imagine you are in an Arabic lesson. Ask the teacher to repeat one sentence, ask what a word means, and tell the teacher when you understand.',
 model:'لَا أَفْهَمُ. أَعِدْ مِنْ فَضْلِكَ. مَاذَا تَعْنِي هٰذِهِ الْكَلِمَةُ؟ نَعَمْ، فَهِمْتُ.',
 reflection:'Can you keep learning in Arabic by asking for clarification instead of switching immediately to English?'
}

const foundationCapsules:Record<string,{title:[string,string];description:[string,string];examples:string[];route:string}> = {
 '01':{title:['Sounds and first words','آوازیں اور پہلے الفاظ'],description:['Warm up with short vowels and blend familiar sounds into simple words.','مختصر حرکات کی مشق کریں اور مانوس آوازوں کو جوڑ کر آسان الفاظ بنائیں۔'],examples:['بَ','بِ','بُ','بَابٌ','بَيْتٌ'],route:'#/pre-level-1/unit/22'},
 '04':{title:['This, that, these, and those','یہ، وہ، یہ سب اور وہ سب'],description:['Learn pointing words as ready-to-use expressions with familiar objects.','مانوس چیزوں کے ساتھ اشارے کے الفاظ مکمل جملوں میں سیکھیں۔'],examples:['هٰذَا كِتَابٌ','هٰذِهِ تُفَّاحَةٌ','ذٰلِكَ بَابٌ','تِلْكَ شَجَرَةٌ'],route:'#/muqaddama/scenes/classroom'},
 '05':{title:['Describing people and things','لوگوں اور چیزوں کی وضاحت'],description:['Hear how simple descriptions change with the person or thing being described.','سنیں کہ کسی شخص یا چیز کی وضاحت کرتے وقت الفاظ کیسے بدلتے ہیں۔'],examples:['جَمِيلٌ','جَمِيلَةٌ','سَعِيدٌ','سَعِيدَةٌ'],route:'#/muqaddama/scenes/family'},
 '06':{title:['Blend sounds into words','آوازیں جوڑ کر الفاظ بنائیں'],description:['Bring letter sounds together and recognise useful classroom words.','حروف کی آوازیں جوڑیں اور کلاس روم کے مفید الفاظ پہچانیں۔'],examples:['كِتَابٌ','قَلَمٌ','مَدْرَسَةٌ','مُعَلِّمٌ'],route:'#/pre-level-1/unit/22'}
}

function MuqaddamaCapsule({week}:{week:string}) {
 const {language}=useUiLanguage()
 const t=(en:string,ur:string)=>tr(language,en,ur)
 const capsule=foundationCapsules[week]
 if(!capsule) return null
 return <aside className="muqaddama-week-capsule">
  <div className="muqaddama-week-capsule-head"><span className="capsule-mark">م</span><div><span className="section-kicker">{t("MUQADDAMA · FOUNDATION THREAD","مقدمہ · بنیادی سلسلہ")}</span><h3 lang={language} dir={language==="ur"?"rtl":"ltr"}>{t(capsule.title[0],capsule.title[1])}</h3><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t(capsule.description[0],capsule.description[1])}</p></div></div>
  <div className="muqaddama-capsule-examples">{capsule.examples.map(example=><button type="button" key={example} lang="ar" dir="rtl" onClick={()=>sayArabic(example)}>{example}<Volume2 size={13}/></button>)}</div>
  <a href={capsule.route}>{t("Explore this foundation","اس بنیادی سبق کی مشق کریں")} <ChevronRight size={14}/></a>
 </aside>
}

function ScenarioConversation({turns,onFinish}:{turns:ScenarioTurn[];onFinish:()=>void}) {
 const {language}=useUiLanguage()
 const t=(en:string,ur:string)=>tr(language,en,ur)
 const loc=(text:string)=>localized(language,text)
 const [step,setStep]=useState(0)
 const [answers,setAnswers]=useState<ScenarioChoice[]>([])
 const [feedback,setFeedback]=useState('')
 const finished=step===turns.length
 const current=turns[Math.min(step,turns.length-1)]
 const choose=(choice:ScenarioChoice)=>{
  if(!choice.correct){setFeedback(t('Try again. Listen to the question and choose the response that answers it.','دوبارہ کوشش کریں۔ سوال سنیں اور اس کے مطابق جواب منتخب کریں۔'));return}
  setAnswers(old=>[...old,choice]);if(step===turns.length-1) onFinish();setStep(n=>n+1);setFeedback('')
 }
 return <div className="conversation-practice scenario-chat">
  <div className="chat-topline"><span><MessageCircle size={15}/> {t("Role-play","کردار ادا کرنے کی مشق")} <em className="chat-participant-key"><span>{t("1 · Partner","۱ · ساتھی")}</span><span>{t("2 · You","۲ · آپ")}</span></em></span><small>{finished?t("Complete","مکمل"):`${t("Turn","باری")} ${step+1} ${t("of","میں سے")} ${turns.length}`}</small></div>
  <div className="chat-transcript">
   {turns.slice(0,step+1).map((turn,i)=><div className="chat-turn" key={i}>
    <div className="chat-message partner-message"><span className="chat-avatar partner-avatar"><UserRound size={17}/><i>1</i></span><div className="chat-bubble-wrap"><small><b>{t("PERSON 1","شخص ۱")}</b> · {t("PARTNER","ساتھی")}</small><div className="chat-bubble"><b className="chat-arabic-line" lang="ar" dir="rtl">{turn.prompt}</b><span dir="ltr">{turn.transliteration}</span><span lang={language} dir={language==="ur"?"rtl":"ltr"}>{loc(turn.meaning)}</span><button onClick={()=>sayArabic(turn.prompt)}><Volume2 size={14}/> {t("Listen","سنیں")}</button></div></div></div>
    {answers[i]&&<div className="chat-message learner-message"><div className="chat-bubble-wrap"><small><b>{t("PERSON 2","شخص ۲")}</b> · {t("YOU","آپ")}</small><div className="chat-bubble"><b className="chat-arabic-line" lang="ar" dir="rtl">{answers[i].text}</b><span dir="ltr">{answers[i].transliteration}</span><span lang={language} dir={language==="ur"?"rtl":"ltr"}>{loc(answers[i].meaning)}</span></div></div><span className="chat-avatar learner-avatar"><UserRound size={17}/><i>2</i></span></div>}
   </div>)}
  </div>
  {!finished?<div className="chat-reply-area"><div className="chat-stage-label">{t("YOUR TURN · PERSON 2","آپ کی باری · شخص ۲")}</div><strong>{t("Choose your reply","اپنا جواب منتخب کریں")}</strong><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Say the answer aloud first, then select it.","پہلے جواب بلند آواز سے بولیں، پھر اسے منتخب کریں۔")}</p><div className="chat-reply-options">{current.choices.map((choice,i)=><button key={i} onClick={()=>choose(choice)}><b className="chat-arabic-line" lang="ar" dir="rtl">{choice.text}</b><small dir="ltr">{choice.transliteration}</small><span lang={language} dir={language==="ur"?"rtl":"ltr"}>{loc(choice.meaning)}</span></button>)}</div>{feedback&&<p className="chat-feedback" role="status">{feedback}</p>}</div>:<div className="chat-finish"><strong>مُمْتَازٌ! {t("Conversation complete.","گفتگو مکمل ہو گئی۔")}</strong><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Now repeat the whole exchange aloud. Try to answer before looking at the English.","اب پوری گفتگو بلند آواز سے دہرائیں۔ انگریزی دیکھنے سے پہلے جواب دینے کی کوشش کریں۔")}</p><button className="quiet-button" onClick={()=>{setStep(0);setAnswers([]);setFeedback('')}}><RotateCcw size={14}/> {t("Practise again","دوبارہ مشق کریں")}</button></div>}
 </div>
}
function ScenarioWeek({week}:{week:ScenarioWeekData}) {
 const {language}=useUiLanguage()
 const t=(en:string,ur:string)=>tr(language,en,ur)
 const loc=(text:string)=>localized(language,text)
 const storageKey='arabic-week-'+week.number+'-complete'
 const [completed,setCompleted]=useState<string[]>(()=>JSON.parse(localStorage.getItem(storageKey)||'[]'))
 const [draft,setDraft]=useState('')
 const [conversationDone,setConversationDone]=useState(false)
 const mark=(key:string)=>setCompleted(old=>{const next=old.includes(key)?old.filter(x=>x!==key):[...old,key];localStorage.setItem(storageKey,JSON.stringify(next));return next})
 const pct=completed.length/3*100
 return <Shell title={`${t("Week","ہفتہ")} ${week.number} · ${loc(week.title)}`}><main className="language-page scenario-week-page">
  <div className="week-hero-card"><div className="eyebrow">{t("WEEK","ہفتہ")} {week.number} · {t("CONNECTED ARABIC","مربوط عربی")}</div><h1>{loc(week.title)}</h1><p className="language-page-lead" lang={language} dir={language==="ur"?"rtl":"ltr"}>{loc(week.subtitle)}</p><div className="week-outcome"><strong>{t("YOUR GOAL THIS WEEK","اس ہفتے کا مقصد")}</strong><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{loc(week.outcome)}</p></div><div className="week-progress-card"><div><strong>{t("Your progress","آپ کی پیش رفت")}</strong><span>{completed.length} {t("of 3 stages completed","میں سے ۳ مراحل مکمل ہوئے")}</span></div><div className="diagnostic-progress"><span style={{width:pct+'%'}}/></div></div></div>
  <MuqaddamaCapsule week={week.number}/>
  <section className="scenario-stage-card"><div className="week-stage-heading"><span className="week-stage-number">01</span><div><span className="section-kicker">{t("STAGE 1 · HEAR AND NOTICE","مرحلہ ۱ · سنیں اور پہچانیں")}</span><h2>{t("Useful expressions","مفید جملے")}</h2><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Listen, read the transliteration, then check the meaning.","سنیں، تلفظ پڑھیں، پھر معنی دیکھیں۔")}</p></div></div><div className="scenario-vocabulary-grid">{week.vocabulary.map((v,i)=><article key={i}><div className="scenario-vocab-top"><span>{t("EXPRESSION","جملہ")} {String(i+1).padStart(2,'0')}</span><button aria-label={t("Listen to expression","جملہ سنیں")} onClick={()=>sayArabic(v.ar)}><Volume2 size={16}/></button></div><b lang="ar" dir="rtl">{v.ar}</b><small dir="ltr">{v.latin}</small><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{loc(v.meaning)}</p></article>)}</div><button className={completed.includes('vocabulary')?'stage-action is-done':'stage-action'} onClick={()=>mark('vocabulary')}>{completed.includes('vocabulary')?t('✓ Stage completed','✓ مرحلہ مکمل'):t('Complete Stage 1','مرحلہ ۱ مکمل کریں')}</button></section>
  <section className="scenario-stage-card"><div className="week-stage-heading"><span className="week-stage-number">02</span><div><span className="section-kicker">{t("STAGE 2 · LISTEN AND RESPOND","مرحلہ ۲ · سنیں اور جواب دیں")}</span><h2>{t("Chat with a partner","ساتھی کے ساتھ گفتگو")}</h2><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{t("Follow the conversation. Person 1 speaks; you answer as Person 2.","گفتگو پر عمل کریں۔ پہلا شخص بولے گا اور آپ دوسرے شخص کے طور پر جواب دیں گے۔")}</p></div></div><ScenarioConversation turns={week.turns} onFinish={()=>setConversationDone(true)}/><button disabled={!conversationDone&&!completed.includes('conversation')} className={completed.includes('conversation')?'stage-action is-done':'stage-action'} onClick={()=>mark('conversation')}>{completed.includes('conversation')?t('✓ Stage completed','✓ مرحلہ مکمل'):t('Complete Stage 2','مرحلہ ۲ مکمل کریں')}</button></section>
  <section className="scenario-stage-card"><div className="week-stage-heading"><span className="week-stage-number">03</span><div><span className="section-kicker">{t("STAGE 3 · SPEAK AND CREATE","مرحلہ ۳ · بولیں اور بنائیں")}</span><h2>{t("Your real-life mission","آپ کی عملی مشق")}</h2><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{loc(week.mission)}</p></div></div><div className="scenario-mission"><strong>{t("TRY IT WITHOUT COPYING","بغیر نقل کیے کوشش کریں")}</strong><p lang="ar" dir="rtl">{week.model}</p><button className="quiet-button" onClick={()=>sayArabic(week.model)}><Volume2 size={14}/> {t("Hear the model","مثالی جملہ سنیں")}</button><label><strong>{t("Write your own version","اپنا جملہ لکھیں")}</strong><textarea dir="rtl" lang="ar" value={draft} onChange={e=>setDraft(e.target.value)} placeholder="اُكْتُبْ هُنَا..."/></label><p className="mission-reflection" lang={language} dir={language==="ur"?"rtl":"ltr"}>{loc(week.reflection)}</p></div><button className={completed.includes('mission')?'stage-action is-done':'stage-action'} onClick={()=>mark('mission')}>{completed.includes('mission')?t('✓ Stage completed','✓ مرحلہ مکمل'):t('Complete Stage 3','مرحلہ ۳ مکمل کریں')}</button></section>
  <section className="week-finish-card"><span className="section-kicker">{t("WEEK","ہفتہ")} {week.number} {t("CHECKPOINT","کا جائزہ")}</span><h2>{completed.length===3?t("You completed this week’s three stages.","آپ نے اس ہفتے کے تینوں مراحل مکمل کر لیے۔"):t("Your next small step","آپ کا اگلا چھوٹا قدم")}</h2><p lang={language} dir={language==="ur"?"rtl":"ltr"}>{completed.length===3?t("Return tomorrow and try the conversation without reading the English.","کل واپس آئیں اور انگریزی پڑھے بغیر گفتگو کرنے کی کوشش کریں۔"):t("Finish each clearly numbered stage. You can revisit any stage whenever you like.","ہر واضح مرحلہ مکمل کریں۔ آپ جب چاہیں کسی بھی مرحلے کو دوبارہ دیکھ سکتے ہیں۔")}</p><div className="week-navigation"><a className="quiet-button" href={week.number==='02'?'#/week/01':`#/week/${String(Number(week.number)-1).padStart(2,'0')}`}>{t("← Previous week","← پچھلا ہفتہ")}</a>{week.number==='06'?<a className="primary-button" href="#/">{t("Return to learning path","سیکھنے کے راستے پر واپس جائیں")} <ChevronRight size={16}/></a>:<a className="primary-button" href={`#/week/${String(Number(week.number)+1).padStart(2,'0')}`}>{t("Continue to Week","اگلے ہفتے پر جائیں")} {Number(week.number)+1} <ChevronRight size={16}/></a>}</div></section>
 </main></Shell>
}

function GrammarPreview({stage}:{stage:'sarf'|'nahw'|'all'}) {
 const {language}=useUiLanguage()
 const t=(en:string,ur:string)=>tr(language,en,ur)
 const isSarf=stage==='sarf'
 const title=stage==='all'?t("Sarf and Nahw","صرف اور نحو"):isSarf?"Sarf · علم الصرف":"Nahw · علم النحو"
 const description=stage==='all'?t("Formal grammar begins after you have built a working foundation in Arabic.","عربی کی عملی بنیاد مضبوط ہونے کے بعد باقاعدہ قواعد شروع ہوں گے۔"):isSarf?t("Ṣarf studies how Arabic words are formed and how verbs and derived words change across patterns.","صرف میں عربی الفاظ کی ساخت، افعال کی گردان اور مختلف اوزان پر الفاظ کی تبدیلی پڑھی جاتی ہے۔"):t("Naḥw studies how words function together in sentences and how grammatical relationships are expressed.","نحو میں جملے کے اندر الفاظ کے کردار اور ان کے باہمی نحوی تعلقات کا مطالعہ کیا جاتا ہے۔")
 const topics=stage==='all'?["Word categories and sentence types","Sarf: roots, patterns, and the fourteen forms","Nahw: case endings and sentence relationships"]:isSarf?["Roots and the Ṣarfī Mīzān","Past, present, command, and prohibition","The fourteen ṣīghahs","Mujarrad and mazīd patterns and common Abwāb","Maṣdar and derived nouns","Sound, weak, hamzated, and doubled roots","Iʿlāl and idghām"]:["The word: noun, verb, and particle","Nominal and verbal sentences","Case endings and iʿrāb","Subject, predicate, and object","Prepositions and genitive phrases","Iḍāfah, adjectives, and agreement","Pronouns and reference"]
 return <Shell title={title}><main className="language-page"><div className="eyebrow">{t("STAGE 06–07 · AFTER ARABIC READINESS","مرحلہ ۶–۷ · عربی کی بنیاد کے بعد")}</div><h1>{stage==='all'?t("Grammar, taught in Arabic.","قواعد، عربی زبان میں۔"):title}</h1><p className="language-page-lead" lang={language} dir={language==="ur"?"rtl":"ltr"}>{description}</p><div className="language-grammar-note"><GraduationCap/><div><strong>{t("What will you study?","آپ کیا پڑھیں گے؟")}</strong><p>{topics.join(" · ")}</p><p>{t("These are separate learning paths. Their detailed lecture sequences will open as the language foundation is completed.","یہ دو الگ تعلیمی راستے ہیں۔ زبان کی بنیاد مکمل ہونے کے ساتھ ان کے تفصیلی اسباق دستیاب ہوں گے۔")}</p></div></div><a className="quiet-button" href="#/">{t("Return to the seven learning stages","سات تعلیمی مراحل پر واپس جائیں")}</a></main></Shell>
}

export default function LanguageFirstApp({route}:{route:string}) {
 const sceneMatch=route==='#/muqaddama/scenes' || route.startsWith('#/muqaddama/scenes/')
 const sceneSlug=sceneMatch&&route.includes('/scenes/')?route.slice(route.lastIndexOf('/')+1):null
 if(sceneMatch || route==='#/muqaddama/patterns') return <Suspense fallback={<main className="language-page" role="status">Loading Muqaddama scenes…</main>}><MuqaddamaScenes initialScene={sceneSlug}/></Suspense>
 if(route==='#/muqaddama/chat') return <Suspense fallback={<main className="language-page" role="status">Loading picture chat…</main>}><MuqaddamaPictureChat/></Suspense>
 if(route==='#/muqaddama') return <Suspense fallback={<main className="language-page" role="status">Loading Muqaddama…</main>}><MuqaddamaHome/></Suspense>
 const qaidaAlias=route==='#/muqaddama/letters' || route==='#/muqaddama/sounds' || route==='#/beginner/letters' || route==='#/beginner/qaida' || route==='#/literacy'
 const qaidaMatch=route==='#/pre-level-1' || route.startsWith('#/pre-level-1/unit/') || qaidaAlias
 const qaidaUnit=route==='#/muqaddama/letters' || route==='#/beginner/letters' ? 21 : route==='#/muqaddama/sounds' || route==='#/beginner/qaida' ? 22 : route.includes('/unit/')?Number(route.slice(route.lastIndexOf('/')+1)):null
 if(qaidaMatch) return <Suspense fallback={<main className="language-page" role="status">Loading Noorani Qaida…</main>}><NooraniQaida initialUnit={qaidaUnit}/></Suspense>
 if(route==='#/muqaddama' || route==='#/beginner') return <Suspense fallback={<main className="language-page" role="status">Loading Muqaddama…</main>}><MuqaddamaHome/></Suspense>
 if(route==='#/muqaddama/chat' || route==='#/beginner/chat') return <Suspense fallback={<main className="language-page" role="status">Loading picture chat…</main>}><MuqaddamaPictureChat/></Suspense>
 if(route==='#/diagnostic') return <Diagnostic/>
 if(route==='#/week/01') return <WeekOne/>
 if(route==='#/week/02') return <ScenarioWeek week={scenarioWeeks['02']}/>
 if(route==='#/week/03') return <ScenarioWeek week={scenarioWeeks['03']}/>
 if(route==='#/week/04') return <ScenarioWeek week={scenarioWeeks['04']}/>
 if(route==='#/week/05') return <ScenarioWeek week={scenarioWeeks['05']}/>
 if(route==='#/week/06') return <ScenarioWeek week={scenarioWeeks['06']}/>
 if(route==='#/grammar-preview/sarf') return <GrammarPreview stage='sarf'/>
 if(route==='#/grammar-preview/nahw') return <GrammarPreview stage='nahw'/>
 if(route==='#/grammar-preview') return <GrammarPreview stage='all'/>
 return <Home/>
}
