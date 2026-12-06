# Current handoff — 6 December 2026

**Repository:** [mahashemi/SarfMastery](https://github.com/mahashemi/SarfMastery)  
**Live app:** https://mahashemi.github.io/SarfMastery/  
**Governing curriculum:** [docs/LANGUAGE_FIRST_CURRICULUM.md](docs/LANGUAGE_FIRST_CURRICULUM.md)  
**Absolute-beginner design:** [docs/ABSOLUTE_BEGINNER_PATHWAY.md](docs/ABSOLUTE_BEGINNER_PATHWAY.md)

## Current release — four-term bilingual curriculum (PR #42 merged)

### New work in progress — PR #47: Pre-Level 1 and scene-based Muqaddama
- PR #47 adds `#/pre-level-1` and direct unit routes. The Pre-Level 1 stage contains a 20-unit original Noorani Qaida learning sequence; each unit is a separate dynamic-import chunk.
- The Muqaddama scene library is available at `#/muqaddama/scenes`, with 15 independently loaded scene packs and 120 starter vocabulary items (eight per scene). Seven scene cards reuse existing credited Commons photos; remaining scene covers currently use lightweight emoji artwork and need licensed photo/illustration upgrades.
- Production build passed on the latest PR commit. Initial JS entry is 147.74 kB (47.99 kB gzip); LanguageFirst 114.01 kB (31.18 kB gzip); Muqaddama scene shell 11.95 kB (4.68 kB gzip); Qaida shell 18.26 kB (6.43 kB gzip). Each of the 20 Qaida units and 15 scene packs is emitted as its own small chunk (about 0.3–0.65 kB gzip per module).
- PR remains draft pending visual/device QA and qualified Arabic/Qur'an-reading teacher review.
- Dedicated Pre-Level 1 Noorani Qaida stage is being added before Muqaddama; the original 20-unit reading syllabus is documented in `docs/PRE_LEVEL_NOORANI_QAIDA.md`.
- Muqaddama is being expanded from a flat 16-word starter set into 15 independently loaded everyday scenes, with a staged target of 150–200 reviewed vocabulary items; see `docs/MUQADDAMA_SCENE_ARCHITECTURE.md`.
- Preserve cold-start performance: stage and scene code/data load only when opened; images are lazy and speech is on demand.
- Mobile-first UX is a release requirement; validate 320px+ mobile, tablet, desktop, RTL/LTR, and accessibility.
- PR #42 was squash-merged on 6 December 2026; merge commit `53ac23de7532cb699afb3487c9ca4b9311668a7e`.
- TypeScript/Vite validation, GitHub Pages build/deployment, and the repository deploy workflow all succeeded on the merged commit.
- New epic issue #39 tracks the four-term curriculum, bilingual explanations, photo vocabulary, and lesson UX.
- The current implementation branch defines a Muqaddama strand, three language levels with 20 lectures each, and a proposed Term 4 Sarf/Nahw sequence.
- Home now has a term/lecture map. Existing Weeks 1–6 are linked as the currently available first six Term 1 lectures; the rest are marked planned.
- The Muqaddama beginner path now has English/Urdu explanation choice, a 16 photo-backed vocabulary cards, category filters, singular/dual/plural and masculine/feminine discovery cards, and picture chat rounds.
- Six Muqaddama foundation capsules are embedded in Weeks 1–6 to revisit sounds, people/gender, number, demonstratives, descriptions, and blending.
- Epic issue #39 remains open. Follow-ups: #43 expands Muqaddama to 50–100 words; #44 implements Term 1 lectures 7–20. Arabic review and manual device/accessibility QA remain outstanding.
- Photos are lazy-loaded Commons thumbnails with source/license credits in docs/IMAGE_ATTRIBUTIONS.md; the learner UI links to those credits.
- English/Urdu explanations are implemented on Home, Muqaddama, Weeks 1–6, chat, self-check, and the grammar preview. Remaining small UI strings and expanded vocabulary are follow-up work.

## Main branch checkpoint
- PR #28 — language-first entry and Week 1 — merged.
- PR #29 — Arabic typography and interactive conversation chat — merged.
- PR #30 — clearer Person 1/Person 2 chat, numbered Week 1 stages, and Weeks 2–4 — merged.
- Weeks 5–6 were added after those PRs.
- PR #33 — absolute-beginner Arabic pathway — squash-merged on 6 December 2026.
- Merged commit: `65b4063d9d8e7568fb61708323bf87ede27bf2ac`.
- Follow-up content commit added the explicit “those are” chunk أُولَٰئِكَ طُلَّابٌ.
- Latest TypeScript/Vite validation and both GitHub Pages deployment workflows succeeded on 6 December 2026.

## Newly merged absolute-beginner pathway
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
1. Perform visual QA on desktop, tablet, and 320–390px mobile widths.
2. Test Arabic system speech on Android and desktop browsers, including missing/late-loaded voices.
3. Review Arabic letter forms, vocabulary, tashkīl, and sound examples with a qualified Arabic speaker.
4. Expand picture vocabulary, more natural scene-based chats, and short sentence-building practice.
5. Continue the connected beginner course beyond Week 6.
