# Muqaddama — scene-based vocabulary architecture

Muqaddama should feel like exploring familiar places, not studying a giant dictionary. The current draft contains 120 starter items (eight per scene) across 15 settings. The target is 150–200 carefully selected high-frequency items, added in reviewed batches.

## Scene map

1. Classroom
2. Home and living room
3. Kitchen
4. Bedroom and bathroom
5. Family and people
6. Masjid and learning circle
7. Market and shop
8. Food and dining
9. Fruit and vegetables
10. Animals and farm
11. Garden, park, and nature
12. Body and health
13. Clothes and personal belongings
14. Street and transport
15. Clinic and public places

Each scene can contain objects, people, actions, and descriptions. Aim for 10–20 useful items per scene, but prefer natural, high-frequency Arabic over exhaustive translation of every object in a room.

## A vocabulary card

Each item should have Arabic with full tashkīl, transliteration, English and Urdu meaning, natural short sentence, on-demand system voice, image/illustration with alt text and verified credits, and attested singular/dual/plural forms where appropriate. Masculine/feminine pairs are included only when meaningful. Do not invent forms or force grammatical paradigms onto learners before they need them.

## Scene lesson flow

- Choose a scene card.
- Preview a small set of words.
- Explore the picture and tap individual objects.
- Listen and repeat.
- Use one sentence frame, such as هٰذَا... / هٰذِهِ... / هٰؤُلَاءِ... / أَيْنَ...؟ / هُنَا...
- Complete a matching or picture-count challenge.
- Use the words in a short two-person chat.
- Revisit selected words from earlier scenes.

Use separate scene modules and a small scene manifest. A learner opening Classroom should not download Kitchen, Garden, or all other scene content. Images load only when visible; audio is requested only when the learner taps.

## Performance and visual design

- Mobile-first, touch-friendly scene gallery with calm illustrated cards.
- 320px+ mobile layouts, tablet two-column layouts, desktop reading canvas with restrained maximum width.
- Consistent spacing, type, card radii, soft neutral palette, clear section transitions, and one obvious next action.
- Arabic RTL, Urdu RTL, transliteration LTR, and mixed-script line isolation.
- Image dimensions/responsive thumbnails to prevent layout shift; lazy loading and graceful fallbacks.
- No heavy animation or UI dependency without measured benefit.
- Track route chunk sizes and test cold-cache loads on throttled mobile connections.
