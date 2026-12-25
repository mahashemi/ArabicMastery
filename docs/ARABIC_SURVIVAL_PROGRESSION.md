# Arabic Survival: Learning-Powered Progression Design

**Status:** Product and systems design baseline  
**Scope:** The portrait, continuous survival-shooter mode inside ArabicMastery. This is not a strategy-game layer and does not change the main ArabicMastery learning path.

## 1. Core experience

The battlefield is the primary screen. It uses the full available page width, with a large portrait combat arena, readable HUD, direct movement controls, and a compact squad formation area. There is no permanent right-hand information panel.

Combat remains continuous and understandable without answering questions. Arabic learning is the progression system that unlocks better choices, not a gate that interrupts or blocks survival.

The loop is:

1. Enter a level and survive the continuous battle.
2. Collect ordinary field supplies and defeat enemies.
3. Reach the level break.
4. Visit unlocked rooms, claim learning rewards, equip gear, and choose up to five support heroes.
5. Enter the next level, whose enemies and threats require increasingly thoughtful equipment and squad choices.

## 2. Five support-hero slots

The squad has at most five support slots. Each slot is a visible, selectable block in the main game layout—not a sidebar. A hero is a persistent companion with a distinct passive or automatic combat role.

Initial role concepts:

| Hero | Role | Example contribution | Learning path |
|---|---|---|---|
| Guardian | Defender | Absorbs or redirects a limited amount of incoming damage | Early survival milestone |
| Ranger | Ranged support | Adds accurate automatic shots | Vocabulary mastery |
| Medic | Recovery | Restores a small amount of health between waves or at intervals | Communication mastery |
| Scholar | Tactician | Improves learning rewards and reveals useful combat information | Nahw mastery |
| Warden | Protector | Periodically creates a short-lived shield | Sarf mastery |

These are roles, not final character names or artwork. Heroes should have distinct silhouettes, readable effects, upgrade paths, and clear descriptions. The player may own more than five, but can deploy no more than five at once. Choosing a different hero should be a meaningful tactical choice.

## 3. Intermission rooms

A level break opens a full-screen or large central **Intermission Hub**. It is the place to prepare, not another permanent panel beside the battlefield.

| Room | Purpose | Example unlock path |
|---|---|---|
| Training Hall | Review, mastery milestones, learning record | Available from the beginning |
| Armory | Primary weapons and weapon upgrades | Vocabulary mastery |
| Ammunition Workshop | Special ammunition types and limited-use rounds | Sarf and vocabulary mastery |
| Armor Hall | Health, resistance, and damage-reduction equipment | Nahw mastery |
| Cloak Chamber | Evasion, concealment, and temporary protection | Communication and Sarf mastery |
| Hero Hall | Recruit, inspect, and select support heroes | Multi-skill mastery |
| Powers Sanctum | Active or passive special abilities | Higher combined mastery milestones |

Rooms unlock permanently. Items inside them may have additional learning requirements. A room should reveal its future inventory while locked, so learners can see what their progress is working toward.

## 4. Equipment and combat progression

Equipment should solve increasingly difficult combat problems rather than only increase a single damage number.

- **Weapons:** balanced rifle, burst weapon, spread weapon, piercing weapon, heavy cannon, precision weapon.
- **Special ammunition:** piercing rounds for armored enemies, explosive rounds for groups, cryo rounds to slow threats, and limited high-impact ammunition.
- **Armor:** additional health, projectile resistance, or protection against contact damage.
- **Cloaks:** temporary concealment, evasion windows, or reduced enemy targeting.
- **Powers:** guardian call, emergency shield, squad rally, healing pulse, or temporary fire-rate boost.

Each item needs a stable ID, category, room, rarity, effect, unlock requirement, and balance limits. Items should have trade-offs: a powerful weapon may fire more slowly or consume scarce special ammunition.

Enemy progression should introduce readable threat types—fast, armored, ranged, shielded, or swarm enemies—so equipment choices matter. Levels should scale through a threat budget and enemy combinations, not just inflated health.

## 5. Arabic mastery as the unlock system

Correct answers should reward learning, but repeated guessing must not become a farming exploit.

The progression model distinguishes:

- **Exposure:** a question has been shown. It is recorded so it is not immediately repeated.
- **First correct retrieval:** grants a small learning reward once for that stable question ID.
- **Spaced mastery:** a later correct retrieval after a meaningful interval grants mastery credit.
- **Review:** missed or due questions return through a spaced-review queue, not as constant repeats during combat.

Unlocks should depend on distinct mastered concepts in a skill, not raw answer count. Re-answering the same easy question, refreshing the page, or repeatedly guessing must not unlock rooms or heroes.

The question bank should be curriculum-led and reviewable. The first generated bank draws on the existing Muqaddama vocabulary scenes and produces different question forms from each word: Arabic-to-meaning, meaning-to-Arabic, sentence comprehension, grammatical gender, dual, and plural where the source provides those forms. Sarf and Nahw questions should also grow from the actual course sequence. New content should be added in reviewed batches rather than fabricated endlessly at runtime.

A question ID remains stable across sessions. The learner should encounter unseen questions first; once the bank has been explored, due reviews take priority. Question wording and answer-option order can vary, but changing option order must never be mistaken for a genuinely new learning item.

## 6. Anti-cheating and learning integrity

- Award first-correct credit once per stable question ID.
- Require spaced, correct retrieval for mastery credit.
- Track exposure, attempts, correctness, and review scheduling separately.
- Avoid rewarding repeated guesses or answer-button tapping.
- Use plausible distractors and multiple question formats.
- Keep explanations visible after answering, so the learner learns even after a wrong answer.
- Do not use punitive health loss, forced pauses, or lost levels for wrong answers.
- Do not make a learner's ability to survive depend on answering a question in the middle of combat.

This cannot prevent someone from looking up an answer, and it should not try to surveil them. The goal is to make genuine learning the most rewarding and sustainable route to progression.

## 7. Progression and balance rules

- The player can always continue the core game, even with no learning progress.
- Learning unlocks optional power and strategic variety; it does not make the game impossible for a beginner.
- Early levels teach the combat loop and introduce the first companion and basic equipment.
- Mid-levels introduce enemies that reward armor, special ammunition, and complementary heroes.
- Later levels expect a thoughtfully equipped squad, but never require one exact build.
- Every unlock has a clear preview, requirement, and explanation.
- The player can experiment with owned equipment and change their loadout during breaks.
- The five deployed hero slots are a cap on active support, not a cap on heroes collected.

## 8. Interface principles

- Full-width page layout; no permanent right-hand learning sidebar.
- Portrait battlefield remains visually dominant and scales up on desktop.
- Larger desktop typography for questions, answers, controls, and status text.
- Arabic text uses the established Arabic font stack and generous line height.
- Optional learning appears in a deliberate modal or intermission activity.
- Five hero slots and equipped-item summaries belong in the main flow below or around the battlefield.
- Intermission rooms use clear visual navigation and show locked rooms as discoverable goals.
- Mobile controls remain reachable without covering the player or combat feedback.

## 9. Physics and simulation rules

The combat simulation uses a fixed 50 ms step. Positions are normalized to the arena's vertical percentage and movement values are expressed per second, so actor speed does not depend on CSS animation duration. Projectile and target movement are tested as swept segments; a fast projectile can no longer pass through an enemy between rendered frames. Enemy contact damage is applied once when crossing the player line, not repeatedly on every frame after crossing it.

- Walkers advance at the base speed; runners move faster; armored enemies move more slowly and absorb more ordinary damage; rangers fire from range.
- Player and enemy projectiles have separate velocities and visible team-specific effects.
- Enemy health bars, hit flashes, death animation, armor/ranger/runner silhouettes and player damage feedback communicate the simulation state.
- Pickups are collected when their moving hitbox crosses the player's lane and collection line.
- The Guardian blocks an incoming projectile on a cooldown; Ranger fires support shots; Medic restores health on a timed cadence; Warden and Aegis create periodic protection; Scholar rewards spaced mastery.

## 10. Current playable progression slice

The intermission hub now has seven previewable rooms. Room and item availability is derived from mastered Arabic concepts by skill. The loadout persists independently of the question history and supports separate weapon, ammunition, armor, cloak and power slots. Five hero slots are visible in the main game layout, and deployed companions are also shown beside the player in the battlefield. The first equipment effects are wired into combat rather than being purely decorative.

Special ammunition is selected in the Ammunition Workshop and provides a limited supply per run: piercing rounds bypass part of armored enemies' resistance, while burst rounds damage nearby enemies. Standard ammunition pickups restore 24 rounds, balancing the automatic firing cadence. The hub and loadout are a first vertical slice; the catalogue can grow through data definitions without changing the combat loop.

## 11. Delivery sequence

1. **Learning-bank and readability foundation:** curriculum-derived question bank, persistent no-repeat tracking, spaced mastery credit, larger type, and full-width battlefield.
2. **Intermission hub:** level-break phase, room navigation, persistent inventory, and equipment loadouts.
3. **Five-hero roster:** unlock conditions, hero selection slots, distinct automatic abilities, and squad persistence.
4. **Combat equipment:** special ammunition, weapons, armor, cloaks, and powers with visible effects and balanced trade-offs.
5. **Content expansion and validation:** more reviewed Sarf, Nahw, vocabulary, and communication challenges; playtesting across desktop and mobile; progression balance testing.

The sequence keeps each release testable while preserving the larger design. The architecture should be data-driven so new rooms, items, heroes, enemies, and reviewed Arabic content can be added without rewriting the core combat loop.


## 12. Clarified unlock accounting and battlefield HUD (December 2026)

Unlock credits are separate from spaced mastery. The first correct answer to a stable question ID counts once toward room, hero, and equipment unlock requirements; repeating the same question does not add credit. A later successful spaced review is tracked separately as mastery and contributes to the mastery record and learning points, but it does not delay an advertised room unlock. Each room, hero, and item displays its exact requirement and current progress. The Training Hall shows distinct correct credits and spaced mastery separately by skill.

Current room thresholds: Armory—1 Vocabulary; Ammunition Workshop—1 Sarf; Armor Hall—1 Nahw; Cloak Chamber—1 Communication; Hero Hall—1 distinct correct question across any skill; Powers Sanctum—3 distinct correct questions across any skill. Gear and hero cards show their own requirements.

The battlefield HUD (health, allies, ammunition, weapon power) and all five support slots are rendered inside the arena. Empty slots are explicitly labelled EMPTY. Future gear upgrade tiers must use a named skill, distinct-correct threshold, current/required counter, and persisted tier record; no hidden upgrade thresholds.


## 13. Persistent player, squad, and command-console progression

The command console is reachable by pausing a live run or quitting from the console. Pausing stops simulation ticks and keyboard movement; the player can inspect and equip inventory without combat continuing. The inventory landing page lists all equipment, including locked previews. Opening an item enters its detail view; Back or Close Item returns to the inventory landing page. Closing the console resumes a paused run, while Quit ends the current run and leaves the console available.

Player and squad progression is persistent on the same device. Each enemy kill grants player and squad XP. Player thresholds are 100 XP multiplied by current level; squad thresholds are 80 XP multiplied by current squad level. Player level-ups award one upgrade point. Power increases damage, Vitality adds 10 maximum health, and Command adds one recruit to each soldier pickup. Squad level contributes to combat damage. Correct Arabic retrieval grants an additional player XP reward.

Legacy unlock-credit migration is deliberate: old saves that have per-question correct counts but lack the newer unique-ID list rebuild their distinct credits from stable challenge IDs. Existing answer history is retained; no reset is required. The regression fixture in scripts/test-survival.mjs verifies a 17-correct-answer legacy save, deduplication, player/squad level-ups, and upgrade-point awards.
