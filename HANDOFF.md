# Current handoff — 6 December 2026

**Repository:** [mahashemi/SarfMastery](https://github.com/mahashemi/SarfMastery)  
**Live app:** https://mahashemi.github.io/SarfMastery/  
**Governing curriculum:** [docs/LANGUAGE_FIRST_CURRICULUM.md](docs/LANGUAGE_FIRST_CURRICULUM.md)  
**Absolute-beginner design:** [docs/ABSOLUTE_BEGINNER_PATHWAY.md](docs/ABSOLUTE_BEGINNER_PATHWAY.md)

## Main branch checkpoint
- PR #28 language-first entry and Week 1 is merged.
- PR #29 Arabic typography and conversation chat is merged.
- PR #30 Person 1/Person 2 chat, clearer Week 1 stages, and Weeks 2–4 is merged.
- Weeks 5–6 were added after those PRs.
- Latest main validation and GitHub Pages deployment passed on 4 December 2026. Earlier overlapping deploy attempts failed, but the latest deployment succeeded.
- No open PRs were present when the next implementation started.

## Current implementation branch
`feat/absolute-beginner-arabic-pathway` — linked to issue #31.

Scope:
1. Picture-led vocabulary and short chunks such as هٰذَا كِتَابٌ and نَحْنُ طُلَّابٌ, without grammar terminology.
2. All 28 letters with sound cues, connected shapes, and example words.
3. Original Qaida-inspired progression: short vowels, long vowels, tanwīn, sukūn, shaddah, and blending.
4. Picture-based Person 1 / Person 2 chat.
5. Device/browser Arabic speech using an installed system voice where available.
6. Calm, numbered, card-based sections with mobile/tablet/desktop styling.

## Important boundaries
- Script literacy remains optional for learners who already read Arabic.
- Use fully vowelled Arabic and keep transliteration as temporary support.
- Browser speech is computer-generated, not verified human audio.
- Do not copy a commercial Noorani Qaida edition or claim formal completion/certification.
- Do not introduce formal Sarf/Nahw in the absolute-beginner path.
- Progress labels must say activities explored, not proficiency mastered.
- Qualified Arabic review and real-device QA are still required.

## Next steps
1. Finish code review and run the fresh PR validation workflow.
2. Fix any TypeScript/build issues.
3. Review the Arabic letter forms, vocabulary, tashkīl, and sound examples.
4. Check the picture chat, speech fallback, RTL/LTR, and responsive layouts.
5. Squash-merge only after checks pass, then confirm the live Pages deployment.
