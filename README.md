# Sarf Mastery — صَرْف

A responsive Arabic-learning environment designed to build usable Arabic first, then teach formal grammar primarily in Arabic, and ultimately prepare learners for traditional Hawza study.

## Learning pathway

**Arabic language first → Arabic-medium grammar → Hawza mastery**

1. **Pre-Level 1 — Noorani Qaida:** complete original script-literacy pathway for learners starting from zero; experienced readers may skip it.
2. **Muqaddama — Everyday Arabic:** picture-led scene vocabulary, tiny spoken sentences, and picture chat without grammar terminology.
3. Functional beginner Arabic: listening, speaking, reading, and writing.
4. Connected Arabic: short narratives, descriptions, and explanations.
5. Arabic as the language of learning: understand classroom instructions and simple explanations.
6. Formal النَّحْوُ and الصَّرْفُ taught primarily in Arabic.
7. Traditional Hawza texts and careful analysis of authentic material.

The governing plan is [Language-First Arabic Curriculum](docs/LANGUAGE_FIRST_CURRICULUM.md). The previous 60-day Sarf-first plan is superseded as the learner entry sequence. The existing 19 Sarf lesson drafts are retained as source material for the later grammar stage; they are not the starting path.

## Four-term course architecture

The Muqaddama foundation strand is woven through the opening weeks. Term 1, Term 2, and Term 3 each contain a 20-lecture language-acquisition plan. Term 4 is reserved for formal Sarf and Nahw after learners can follow simple Arabic explanations. English and Urdu are available as explanation languages; Arabic remains the target language. See [the full four-term curriculum](docs/FOUR_TERM_CURRICULUM.md).

The currently available weekly lessons are linked from the course map; future lectures are marked as planned rather than presented as completed content.

## Pedagogy

Learn through meaningful language and pattern discovery before formalising grammar. During the language stages, learners use Arabic in context and notice patterns without being forced to memorise advanced terminology or paradigms prematurely. Once they can understand simple Arabic explanations, grammar instruction progressively switches to Arabic. English, Persian, and Urdu remain optional scaffolds.

## Project status

The React/TypeScript/Vite app opens on a language-first pathway with a self-check, an absolute-beginner picture/sound pathway (merged in PR #33, with follow-up sentence frames), optional Alif Bā and Qaida-inspired literacy support, and six connected beginner weeks. Week 1 introduces greetings and classroom language; Weeks 2–6 use person-to-person chat, practical vocabulary, and real-life speaking/writing missions for home and routines, shopping, directions, weather, and classroom communication. Arabic typography prioritises UthmanicHafs and the requested Naskh font fallbacks. The 19 Sarf lesson drafts are retained for the later grammar stage. The remaining language foundation, verified human audio, formal grammar readiness assessment, spaced vocabulary review, and expert Arabic review remain in progress.

See:
- [Language-First Curriculum](docs/LANGUAGE_FIRST_CURRICULUM.md)
- [Absolute-Beginner Pathway](docs/ABSOLUTE_BEGINNER_PATHWAY.md)
- [Four-Term Curriculum](docs/FOUR_TERM_CURRICULUM.md)
- [Image Attributions](docs/IMAGE_ATTRIBUTIONS.md)
- [Project Status](PROJECT_STATUS.md)
- [Product Specification](docs/PRODUCT_SPEC.md)
- [Hybrid Learning Plan](docs/HYBRID_LEARNING_PLAN.md)
- [Handoff](HANDOFF.md)

## Live app

[Open Sarf Mastery](https://mahashemi.github.io/SarfMastery/)

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Product principles

- Start from the learner's actual Arabic literacy and language ability.
- Teach clear الفصحى, then progressively bridge to classical and Qur'anic Arabic.
- All four skills matter: listening, speaking, reading, and writing.
- Fully vowel early materials; fade transliteration as decoding improves.
- Teach formal grammar in Arabic only after demonstrated readiness.
- Keep the app responsive across desktop, tablet, and mobile.
- No personal-name branding.
- Verify Arabic content, audio, Qur'an/Hadith citations, and textbook references.
- Write original explanations and exercises; do not reproduce copyrighted textbook chapters.
