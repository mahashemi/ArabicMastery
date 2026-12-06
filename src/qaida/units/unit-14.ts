export const lesson = {
  title: "Blend words with sukūn",
  goal: "Decode connected words with closed syllables.",
  note: "Read from right to left. Keep the consonant closure clear, then connect it to the following vowel sound.",
  examples: [
    { arabic: "مِنْ", transliteration: "min", meaning: "from" },
    { arabic: "عَنْ", transliteration: "ʿan", meaning: "about" },
    { arabic: "يَكْتُبُ", transliteration: "yaktubu", meaning: "he writes" },
    { arabic: "مَكْتَبٌ", transliteration: "maktabun", meaning: "a desk / office" },
    { arabic: "يَدْخُلُ", transliteration: "yadkhulu", meaning: "he enters" }
  ],
  prompt: "Which word contains a clear sukūn after kāf?",
  options: ["مَكْتَبٌ","كَتَبَ","كِتَابٌ"],
  answer: "مَكْتَبٌ"
}
