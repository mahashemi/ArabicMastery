export const lesson = {
  title: "Build sounds and words · final sound ladder",
  goal: "Bring the Qaida skills together: short vowels, long vowels, tanwīn, sukūn, shaddah, and blending complete words.",
  note: "Move from one small sound to a connected word. Read each line aloud, then blend it smoothly without adding an extra vowel. These original examples support practice; they do not replace teacher-guided recitation.",
  ladder: [
    { title: "1. One letter, three short sounds", note: "Fatḥah, kasrah, and ḍammah give a short vowel after the letter.", forms: ["بَ","بِ","بُ"], latin: ["ba","bi","bu"], labels: ["fatḥah · a","kasrah · i","ḍammah · u"] },
    { title: "2. Stretch the vowel", note: "Alif, yāʾ, and wāw can lengthen the matching vowel sound.", forms: ["بَا","بِي","بُو"], latin: ["bā","bī","bū"], labels: ["long ā","long ī","long ū"] },
    { title: "3. Hear the ending", note: "Tanwīn adds a light n-sound at the end of a word. Listen to the three forms.", forms: ["بًا","بٍ","بٌ"], latin: ["ban","bin","bun"], labels: ["fatḥatān","kasratān","ḍammatān"] },
    { title: "4. Stop the vowel", note: "Sukūn means the consonant has no short vowel after it. Join the sounds slowly.", forms: ["أَبْ","بِنْ","بُتْ"], latin: ["ʾab","bin","but"], labels: ["still ending","n ending","t ending"] },
    { title: "5. Double the consonant", note: "Shaddah means the consonant is held/doubled. Listen carefully to the middle sound.", forms: ["رَبُّ","مُدَرِّسٌ","قِطَّةٌ"], latin: ["rabbu","mudarrisun","qiṭṭatun"], labels: ["Lord","teacher","cat"] },
    { title: "6. Blend sounds into words", note: "Read the whole word smoothly, then listen and repeat.", forms: ["بَابٌ","بَيْتٌ","كِتَابٌ"], latin: ["bābun","baytun","kitābun"], labels: ["door","house","book"] }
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
