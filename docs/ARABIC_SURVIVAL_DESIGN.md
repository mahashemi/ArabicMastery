# Arabic Survival — Game and Learning Design Foundation

**Status:** Approved project direction; implementation not yet started.  
**Repository:** [mahashemi/ArabicMastery](https://github.com/mahashemi/ArabicMastery)  
**Product relationship:** A standalone, lazy-loaded game alongside the existing ArabicMastery curriculum. It is not a replacement for the structured course.

## 1. Product vision

Arabic Survival uses a continuous survival-shooter loop to create frequent, motivating opportunities to retrieve, understand and produce Arabic. Its purpose is to support measurable development in vocabulary, Sarf, Nahw, listening and speaking, while keeping the main curriculum as the source of sequence and instructional depth.

The ambition is comprehensive Arabic proficiency. The product must not promise “100% fluency” or equate game completion with proficiency. It must collect evidence of independent comprehension and production and report progress honestly.

## 2. Canonical gameplay loop — do not change

- The protagonist and army advance automatically and continuously.
- Enemies continuously approach; the protagonist/army keeps attacking.
- The player collects + reinforcements, ammunition and weapon upgrades.
- Giant friendly creatures are encountered inside protective shells.
- The player sustains fire on a shell until it breaks; the creature is released, joins automatically and fights enemies.
- Combat continues in real time. There is no tactical planning, deliberate troop deployment, turn-taking, or obstacle-avoidance runner mechanic.
- A run ends if the player dies or the timer expires. Surviving the timer clears the level and advances to the next level.

This continuous action is the identity of the game. Learning interactions must fit into it rather than replacing it with a sequence of static quizzes.

## 3. Learning-to-game mapping

| Game system | Learning function | Evidence |
|---|---|---|
| + reinforcements | Retrieve and use high-frequency words/phrases | Correct active recall or contextual use |
| Ammunition | Listening recognition and vocabulary recall | Correct response to a short audio/prompt |
| Weapon upgrades | Sarf pattern and conjugation practice | Correct transformation and contextual sentence |
| Breaking creature shells | Repeated practice of one focused grammar/communication skill | Consistent correct responses over varied examples |
| Released allies | Durable skill milestones | Demonstrated retention and transfer, not one lucky answer |
| Timed survival levels | Mixed, cumulative retrieval under manageable time pressure | Accuracy, response latency and retention across sessions |

Do not reward passive exposure as if it were mastery. Distinguish recognition, prompted recall, unprompted production and retained independent use.

## 4. Curriculum progression

1. Everyday vocabulary, listening and short useful utterances.
2. Functional sentence construction and common conversational patterns.
3. Contextual morphology and pattern awareness.
4. Formal Sarf after sufficient language readiness.
5. Contextual syntax and sentence comprehension.
6. Formal Nahw and i'rab after sufficient language readiness.
7. Listening and speaking missions that combine vocabulary, morphology and syntax.
8. Integrated conversations and real-world transfer.

This sequence follows the repository's language-first curriculum: learners should acquire usable Arabic before formal grammar is taught primarily through Arabic. English/Urdu/Persian scaffolds can be available according to learner settings and should fade as Arabic comprehension is demonstrated.

## 5. Speaking and listening are first-class skills

- Include listening prompts with carefully levelled, reviewed audio.
- Include spoken responses and spontaneous sentence production; do not reduce speaking to multiple-choice recognition.
- Start with short, achievable utterances and progressively move toward open responses and dialogue.
- Treat browser speech synthesis as a fallback, not verified human audio.
- Automated speech evaluation must be conservative, explain uncertainty, and avoid claims of native-like pronunciation or perfect fluency without validated assessment.

## 6. Game experience requirements

- Mobile-first, responsive, touch-friendly and playable in short sessions.
- Continuous automatic movement and combat; no strategy layer.
- Learning prompts are brief and integrated into the live run. Avoid modal lesson interruptions as the default.
- Give immediate, useful feedback after mistakes while keeping action readable and fair.
- Offer optional practice/review outside a run for teaching a new concept and explaining errors.
- Respect reduced motion, keyboard navigation where practical, readable contrast, clear audio controls and non-audio alternatives.
- Save progress locally first; design persistence behind an adapter so cloud sync can be added later without rewriting game logic.
- Keep the game code/content lazy-loaded so existing ArabicMastery first-load performance is preserved.

## 7. Technical direction

- Existing stack: React, TypeScript, Vite, GitHub Pages.
- Isolate game code under a dedicated module/directory and expose it through a distinct hash route (proposed: `#/game/survival`).
- Keep rendering/game simulation separate from curriculum content, question selection, scoring and persistence.
- Use data-driven, versioned question/content records with explicit skill tags, level, target answer, accepted variants, feedback, tashkeel, source/reviewer status and optional audio reference.
- Make the simulation deterministic/testable where possible: fixed time-step or equivalent update strategy, pause/resume lifecycle, cleanup of animation/audio resources, and no runaway timers.
- Do not introduce a large game engine/dependency without evidence it is needed; first prove the vertical slice with the lightest maintainable implementation.

## 8. Delivery plan

### Phase 1 — Foundation
- Preserve the canonical loop and create a distinct lazy-loaded route.
- Define the game state model, content schema, learning events and quality gates.

### Phase 2 — Playable vertical slice
- Continuous movement and firing, approaching enemies, health/death, level timer.
- + pickups, ammunition/weapon upgrades.
- One shell-protected friendly creature that can be freed through sustained fire and then fights automatically.
- Level clear and next-level progression.
- A small reviewed vocabulary recall set integrated into play.
- Touch controls and responsive layout.

### Phase 3 — Learning engine
- Curriculum-aligned content schema and retrieval scheduler.
- Error-aware review and spaced repetition.
- Separate metrics for exposure, recognition, recall, productive use and retention.

### Phase 4 — Sarf and Nahw
- Context-rich morphology and syntax challenges.
- Accurate explanations and worked feedback.
- Prerequisite/readiness gates consistent with the language-first curriculum.

### Phase 5 — Listening and speaking
- Reviewed audio content and comprehension tasks.
- Spoken response capture and conservative assessment.
- Dialogue missions and integrated language production.

### Phase 6 — Release quality
- Unit/integration/e2e tests, real mobile QA, accessibility and performance checks.
- Qualified Arabic review of language, grammar, tashkeel and audio.
- GitHub Pages deployment and live smoke test.

## 9. Definition of done

A release is complete only when its advertised features work, tests pass, content has appropriate review status, mobile and accessibility requirements are checked, and deployment is verified. Long-term proficiency claims must be grounded in independent assessment across listening, speaking, vocabulary, Sarf and Nahw. Clearing levels alone is never a proficiency certificate.

## 10. Explicit non-goals

- No tactical strategy, troop management, formation planning or turn-based combat.
- No obstacle-dodging runner as the central mechanic.
- No stopping combat for long grammar lectures.
- No passive word collection presented as learning mastery.
- No unsupported claim that the game alone guarantees 100% Arabic proficiency.
