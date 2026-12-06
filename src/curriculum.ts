export type UiCopy = { en: string; ur: string }
export type LecturePlan = { number: number; title: UiCopy; route?: string; status: 'available' | 'planned' }
export type TermPlan = { number: number; level: string; title: UiCopy; summary: UiCopy; outcome: UiCopy; lectures: LecturePlan[] }

const titles = (en: string, ur: string): UiCopy => ({ en, ur })
const lectures = (items: [string,string, string?][]): LecturePlan[] =>
  items.map(([en,ur,route], index) => ({ number:index+1, title:titles(en,ur), route, status:route ? 'available' : 'planned' }))

export const muqaddamaFoundations: { title: UiCopy; detail: UiCopy }[] = [
  { title:titles('Letters and recognition','حروف اور پہچان'), detail:titles('Recognise Arabic letters, their shapes, and familiar words.','عربی حروف، ان کی شکلوں اور مانوس الفاظ کو پہچانیں۔') },
  { title:titles('Sounds and blending','آوازیں اور جوڑ'), detail:titles('Hear short and long vowels, then blend sounds into words.','مختصر اور لمبی آوازیں سنیں اور حروف کو جوڑ کر الفاظ بنائیں۔') },
  { title:titles('Picture vocabulary','تصویری الفاظ'), detail:titles('Learn objects, food, animals, people, and places through photographs.','تصویروں کے ذریعے اشیاء، کھانے، جانوروں، لوگوں اور جگہوں کے نام سیکھیں۔') },
  { title:titles('People and descriptions','لوگ اور تعارف'), detail:titles('Meet masculine and feminine people words in real sentences.','مذکر اور مؤنث کے الفاظ کو حقیقی جملوں میں سیکھیں۔') },
  { title:titles('One, two, and many','ایک، دو اور بہت سے'), detail:titles('Compare singular, dual, and plural forms with picture groups.','تصویروں کے ذریعے واحد، تثنیہ اور جمع کا فرق سمجھیں۔') },
  { title:titles('Useful sentence chunks','روزمرہ کے آسان جملے'), detail:titles('Use this, that, these, we, and they without grammar lectures.','یہ، وہ، ہم اور وہ سب جیسے جملے قواعد کے بغیر بولیں۔') },
]

export const terms: TermPlan[] = [
  {
    number:1, level:'Level 1', title:titles('Term 1 · Everyday Arabic','ٹرم ۱ · روزمرہ عربی'),
    summary:titles('20 lectures · your first useful words and sentences','۲۰ اسباق · آپ کے پہلے مفید الفاظ اور جملے'),
    outcome:titles('Talk about familiar people, objects, food, places, and daily life.','مانوس لوگوں، اشیاء، کھانے، جگہوں اور روزمرہ زندگی کے بارے میں بات کریں۔'),
    lectures:lectures([
      ['Greetings and meeting people','سلام اور لوگوں سے تعارف','#/week/01'],
      ['Family and my home','خاندان اور میرا گھر','#/week/02'],
      ['Food and shopping','کھانا اور خریداری','#/week/03'],
      ['Places and directions','جگہیں اور راستے','#/week/04'],
      ['Weather, colours, and feelings','موسم، رنگ اور احساسات','#/week/05'],
      ['Classroom Arabic','کلاس روم کی عربی','#/week/06'],
      ['School objects and learning tools','اسکول کی اشیاء اور تعلیمی سامان'],
      ['Colours, size, and simple qualities','رنگ، سائز اور سادہ صفات'],
      ['Numbers, dates, and time','اعداد، تاریخیں اور وقت'],
      ['Fruits and vegetables','پھل اور سبزیاں'],
      ['Animals and nature','جانور اور فطرت'],
      ['Body and senses','جسم اور حواس'],
      ['Clothes and personal belongings','لباس اور ذاتی اشیاء'],
      ['Everyday routines','روزمرہ کے معمولات'],
      ['People: male and female','لوگ: مذکر اور مؤنث'],
      ['One, two, and many','ایک، دو اور بہت سے'],
      ['This, that, these, and those','یہ، وہ، یہ سب اور وہ سب'],
      ['Ask and answer','سوال اور جواب'],
      ['Describe people and things','لوگوں اور چیزوں کی وضاحت'],
      ['My first Arabic project','میرا پہلا عربی منصوبہ'],
    ])
  },
  {
    number:2, level:'Level 2', title:titles('Term 2 · Growing Arabic','ٹرم ۲ · عربی میں پیش رفت'),
    summary:titles('20 lectures · richer descriptions and everyday communication','۲۰ اسباق · بہتر وضاحت اور روزمرہ گفتگو'),
    outcome:titles('Describe, compare, ask, explain, and talk about actions and experiences.','وضاحت، موازنہ، سوال، بیان اور روزمرہ کے کاموں کے بارے میں گفتگو کریں۔'),
    lectures:lectures([
      ['Revisiting one, two, and many','واحد، تثنیہ اور جمع کی مشق'],
      ['People and description pairs','لوگ اور تعریفی الفاظ'],
      ['Describing with adjectives','صفات کے ذریعے وضاحت'],
      ['Colours, shapes, size, and qualities','رنگ، شکل، سائز اور خوبیاں'],
      ['Family relationships and possession','خاندانی رشتے اور ملکیت'],
      ['Rooms, furniture, and home life','کمرے، فرنیچر اور گھریلو زندگی'],
      ['Where things are','چیزیں کہاں ہیں'],
      ['Daily actions','روزمرہ کے کام'],
      ['What I do now','میں ابھی کیا کرتا ہوں'],
      ['What happened yesterday','کل کیا ہوا'],
      ['Plans for tomorrow','کل کے منصوبے'],
      ['Likes, needs, and preferences','پسند، ضرورت اور ترجیحات'],
      ['Requests and permission','درخواست اور اجازت'],
      ['Shopping and quantities','خریداری اور مقدار'],
      ['Food preparation','کھانا تیار کرنا'],
      ['Health and how I feel','صحت اور میری کیفیت'],
      ['Transport and journeys','سواری اور سفر'],
      ['Weather, seasons, and plans','موسم اور منصوبوں کی بات'],
      ['Comparing and choosing','موازنہ اور انتخاب'],
      ['Practical communication project','عملی گفتگو کا منصوبہ'],
    ])
  },
  {
    number:3, level:'Level 3', title:titles('Term 3 · Connected Arabic','ٹرم ۳ · مربوط عربی'),
    summary:titles('20 lectures · stories, reading, explanations, and Arabic-medium readiness','۲۰ اسباق · کہانیاں، مطالعہ، وضاحت اور عربی میں تعلیم کی تیاری'),
    outcome:titles('Understand connected texts and explain familiar ideas in simple Arabic.','مربوط عبارتیں سمجھیں اور مانوس خیالات کو آسان عربی میں بیان کریں۔'),
    lectures:lectures([
      ['Describing an event','کسی واقعے کی وضاحت'],
      ['Past and present narratives','ماضی اور حال کے واقعات'],
      ['Sequencing ideas','خیالات کی ترتیب'],
      ['Telling a short story','مختصر کہانی سنانا'],
      ['Opinions and reasons','رائے اور وجوہات'],
      ['Explaining how something works','کسی چیز کے کام کرنے کی وضاحت'],
      ['Learning in Arabic','عربی میں سیکھنا'],
      ['Asking and discussing','سوال اور گفتگو'],
      ['Reading graded passages','درجہ وار عبارتیں پڑھنا'],
      ['Listening to longer exchanges','طویل گفتگو سننا'],
      ['Writing a paragraph','پیراگراف لکھنا'],
      ['Summarising a story','کہانی کا خلاصہ'],
      ['Places, people, and culture','جگہیں، لوگ اور ثقافت'],
      ['Everyday and heritage vocabulary','روزمرہ اور کلاسیکی الفاظ'],
      ['Talking about language patterns','زبان کے انداز پر بات کرنا'],
      ['Expanding a sentence','جملے کو وسیع کرنا'],
      ['Following references in a text','عبارت میں حوالوں کو سمجھنا'],
      ['Connecting a short text','مختصر عبارت کو مربوط کرنا'],
      ['Short presentation and discussion','مختصر تقریر اور گفتگو'],
      ['Arabic readiness portfolio','عربی کی تیاری کا جائزہ'],
    ])
  },
  {
    number:4, level:'Grammar term', title:titles('Term 4 · Sarf and Nahw','ٹرم ۴ · صرف اور نحو'),
    summary:titles('20 proposed lectures · formal grammar after language readiness','۲۰ مجوزہ اسباق · زبان کی بنیاد کے بعد باقاعدہ قواعد'),
    outcome:titles('Study grammar through Arabic definitions, examples, and exercises.','عربی تعریفوں، مثالوں اور مشقوں کے ذریعے قواعد سیکھیں۔'),
    lectures:lectures([
      ['Entering the Arabic grammar classroom','عربی قواعد کی کلاس میں داخلہ'],
      ['The word and the sentence','کلمہ اور جملہ'],
      ['Nominal sentences','جملہ اسمیہ'],
      ['Verbal sentences','جملہ فعلیہ'],
      ['Noun endings and case','اسم کے اعراب'],
      ['The subject and object','فاعل اور مفعول'],
      ['Prepositions and genitive phrases','حروفِ جر اور مجرور'],
      ['Iḍāfah','اضافت'],
      ['Adjectives and agreement','صفت اور موصوف کی مطابقت'],
      ['Pronouns and reference','ضمائر اور ان کا استعمال'],
      ['Roots and the Ṣarfī Mīzān','مادہ اور میزانِ صرفی'],
      ['The active past verb','فعل ماضی معروف'],
      ['The present verb','فعل مضارع'],
      ['Command and prohibition','امر اور نہی'],
      ['The fourteen ṣīghahs','چودہ صیغے'],
      ['Mujarrad and mazīd','مجرد اور مزید'],
      ['Common Abwāb','مشہور ابواب'],
      ['Maṣdar and derived nouns','مصدر اور مشتق اسماء'],
      ['Weak, hamzated, and doubled roots','معتل، مہموز اور مضاعف مادے'],
      ['Reading and analysing authentic text','مستند عبارت کا مطالعہ اور تجزیہ'],
    ])
  }
]
