export const lesson = {
  title: "Build sounds and words · final sound ladder",
  goal: "Bring the Qaida skills together: short vowels, long vowels, tanwīn, sukūn, shaddah, and blending complete words.",
  note: "Move from one small sound to a connected word. Read each line aloud, then blend it smoothly without adding an extra vowel. These original examples support practice; they do not replace teacher-guided recitation.",
  ladder: [
    { title: "1. One letter, three short sounds", titleUr: "ایک حرف، تین مختصر آوازیں", note: "Fatḥah, kasrah, and ḍammah give a short vowel after the letter.", noteUr: "زبر، زیر اور پیش حرف کے بعد مختصر آواز دیتی ہیں۔", forms: ["بَ","بِ","بُ"], latin: ["ba","bi","bu"], labels: ["fatḥah · a","kasrah · i","ḍammah · u"] },
    { title: "2. Stretch the vowel", titleUr: "آواز کو کھینچیں", note: "Alif, yāʾ, and wāw can lengthen the matching vowel sound.", noteUr: "الف، یاء اور واو متعلقہ حرکت کی آواز کو لمبا کر سکتے ہیں۔", forms: ["بَا","بِي","بُو"], latin: ["bā","bī","bū"], labels: ["long ā","long ī","long ū"] },
    { title: "3. Hear the ending", titleUr: "لفظ کا آخری حصہ سنیں", note: "Tanwīn adds a light n-sound at the end of a word. Listen to the three forms.", noteUr: "تنوین لفظ کے آخر میں ہلکی ن کی آواز پیدا کرتی ہے۔ تینوں صورتیں سنیں۔", forms: ["بًا","بٍ","بٌ"], latin: ["ban","bin","bun"], labels: ["fatḥatān","kasratān","ḍammatān"] },
    { title: "4. Stop the vowel", titleUr: "حرکت روکیں", note: "Sukūn means the consonant has no short vowel after it. Join the sounds slowly.", noteUr: "سکون کا مطلب ہے کہ حرف کے بعد مختصر حرکت نہیں۔ آوازوں کو آہستہ ملائیں۔", forms: ["أَبْ","بِنْ","بُتْ"], latin: ["ʾab","bin","but"], labels: ["still ending","n ending","t ending"] },
    { title: "5. Double the consonant", titleUr: "حرف کو مشدد ادا کریں", note: "Shaddah means the consonant is held/doubled. Listen carefully to the middle sound.", noteUr: "تشدید حرف کو دوہرا اور قدرے روک کر ادا کرنے کی علامت ہے۔ درمیانی آواز غور سے سنیں۔", forms: ["رَبُّ","مُدَرِّسٌ","قِطَّةٌ"], latin: ["rabbu","mudarrisun","qiṭṭatun"], labels: ["Lord","teacher","cat"] },
    { title: "6. Blend sounds into words", titleUr: "آوازوں کو ملا کر الفاظ بنائیں", note: "Read the whole word smoothly, then listen and repeat.", noteUr: "پورا لفظ روانی سے پڑھیں، پھر سنیں اور دہرائیں۔", forms: ["بَابٌ","بَيْتٌ","كِتَابٌ"], latin: ["bābun","baytun","kitābun"], labels: ["door","house","book"] }
  ],
  examples: [
    { arabic: "بَ  بِ  بُ", transliteration: "ba · bi · bu", meaning: "Short vowels: fatḥah, kasrah, ḍammah" },
    { arabic: "بَا  بِي  بُو", transliteration: "bā · bī · bū", meaning: "Long vowels: madd" },
    { arabic: "بًا  بٍ  بٌ", transliteration: "ban · bin · bun", meaning: "Tanwīn" },
    { arabic: "أَبْ  أَتْ  أَجْ", transliteration: "ab · at · aj", meaning: "Sukūn" },
    { arabic: "رَبَّ", transliteration: "rabba", meaning: "Shaddah" },
    { arabic: "كَ + تَ + بَ  ←  كَتَبَ", transliteration: "ka + ta + ba → kataba", meaning: "Blend syllables into a word" },
    { arabic: "دَ + رَ + سَ  ←  دَرَسَ", transliteration: "da + ra + sa → darasa", meaning: "Blend syllables into a word" },
    { arabic: "كِتَابٌ", transliteration: "kitābun", meaning: "A complete vowelled word" },
    { arabic: "مَدْرَسَةٌ", transliteration: "madrasatun", meaning: "A complete vowelled word" },
    { arabic: "هٰذَا بَيْتٌ", transliteration: "hādhā baytun", meaning: "A short connected phrase" }
  ],
  prompt: "Which example shows three short-vowel sounds blended into one word?",
  options: ["كَتَبَ", "بَا", "رَبَّ"],
  answer: "كَتَبَ"
}
