# Muqaddama export audit — 2026-12-10

Source: user-uploaded `ArabicMastery — Muqaddama Vocabulary Illustrations.zip` (75 PNGs).
All files are 1024×1024 except `Generated Image-21.png` (1280×960). All 75 files have distinct SHA-256 hashes; no byte-identical duplicates were found. A 64-bit difference hash pass found no pair at Hamming distance ≤5, but this does not rule out semantic duplicates: many files visibly depict the same vocabulary subject with regenerated composition/background.

## Visual inventory and mapping

Filename suffix in this table is the number after `Generated Image-`; the unsuffixed `Generated Image.png` is index 0.

| Export index | Visible subject | Proposed manifest key | Audit disposition |
|---:|---|---|---|
| 0 | cow | animals / baqaratun | candidate; first version |
| 1 | sheep | animals / kharūfun | candidate; first version |
| 2 | goat | animals / māʿizun | candidate; first version |
| 3 | camel | animals / jamalun | candidate; first version |
| 4 | horse | animals / ḥiṣānun | candidate; first version |
| 5 | chicken | animals / dajājatun | candidate; first version |
| 6 | yellow duck | animals / baṭṭatun | candidate; first version |
| 7 | rabbit | animals / arnabun | candidate; first version |
| 8 | bed | bedroom / sarīrun | candidate; first version |
| 9 | standing mirror | bedroom / mirʾātun | candidate; first version |
| 10 | soap bar / soap box | bedroom / ṣābūnun | candidate; first version |
| 11 | hairbrush | bedroom / furshātun | candidate; first version |
| 12 | classroom chalkboard | classroom / sabbūratun | alternate/context scene |
| 13 | world map | classroom / kharitatu al-alam | candidate; first version |
| 14 | wall calendar | classroom / taqwimun | candidate; first version |
| 15 | geometric shapes on board | classroom / sabbūratun | contextual variant |
| 16 | child pointing at map | classroom / kharitatu al-alam | contextual scene |
| 17 | calendar in classroom | classroom / taqwimun | contextual variant |
| 18 | male teacher | classroom / muallimun | candidate |
| 19 | female teacher | classroom / muallimatun | candidate |
| 20 | male student | classroom / talibun | candidate |
| 21 | female teacher portrait (wide aspect) | classroom / muallimatun | alternate; 1280×960 |
| 22 | group of children learning | classroom / tullabun | contextual scene |
| 23 | orange cat | no exact entry in 127-item manifest | out-of-scope extra; retain separately pending decision |
| 24 | cow | animals / baqaratun | semantic repeat of 0 |
| 25 | sheep | animals / kharūfun | semantic repeat of 1 |
| 26 | goat | animals / māʿizun | semantic repeat of 2 |
| 27 | camel | animals / jamalun | semantic repeat of 3 |
| 28 | horse | animals / ḥiṣānun | semantic repeat of 4 |
| 29 | cow | animals / baqaratun | semantic repeat of 0/24 |
| 30 | sheep | animals / kharūfun | semantic repeat of 1/25 |
| 31 | goat | animals / māʿizun | semantic repeat of 2/26 |
| 32 | camel | animals / jamalun | semantic repeat of 3/27 |
| 33 | horse | animals / ḥiṣānun | semantic repeat of 4/28 |
| 34 | chicken | animals / dajājatun | semantic repeat of 5 |
| 35 | brown duck | animals / baṭṭatun | semantic repeat of 6; different duck |
| 36 | rabbit | animals / arnabun | semantic repeat of 7 |
| 37 | bed | bedroom / sarīrun | semantic repeat of 8 |
| 38 | standing mirror | bedroom / mirʾātun | semantic repeat of 9 |
| 39 | soap bar | bedroom / ṣābūnun | semantic repeat of 10 |
| 40 | hairbrush | bedroom / furshātun | semantic repeat of 11 |
| 41 | pillow | bedroom / wisādatun | candidate |
| 42 | folded blanket | bedroom / baṭṭāniyyatun | candidate |
| 43 | towel | bedroom / minshafatun | candidate |
| 44 | toothbrush | bedroom / furshātu asnānin | candidate |
| 45 | eye | body / ʿaynun | candidate |
| 46 | ear | body / udhunun | candidate |
| 47 | nose | body / anfun | candidate |
| 48 | open hand | body / yadun | candidate |
| 49 | boy portrait/head | body / raʾsun or wajhun | ambiguous; do not assign yet |
| 50 | boy portrait/head (alternate) | body / raʾsun or wajhun | ambiguous; likely semantic repeat of 49 |
| 51 | mouth | body / fammun | candidate |
| 52 | raised index finger | body / iṣbaʿun | candidate |
| 53 | classroom chalkboard | classroom / sabbūratun | candidate; cleaner object view |
| 54 | chair | classroom / kursiyyun | candidate |
| 55 | notebook | classroom / daftarun | candidate |
| 56 | ruler | classroom / misṭaratun | candidate |
| 57 | eraser | classroom / mimḥātun | candidate |
| 58 | pencil sharpener | classroom / mibrātun | candidate |
| 59 | sheet of paper | classroom / waraqatun | candidate |
| 60 | clock | classroom / sāʿatun | candidate |
| 61 | world map | classroom / kharitatu al-alam | semantic repeat of 13 |
| 62 | desk calendar | classroom / taqwimun | semantic repeat of 14 |
| 63 | male teacher teaching a class | classroom / muallimun | contextual scene |
| 64 | female teacher teaching a class | classroom / muallimatun | contextual scene |
| 65 | male student writing | classroom / talibun | contextual scene |
| 66 | female student writing | classroom / talibatun | candidate/context scene |
| 67 | group of students | classroom / tullabun | candidate/context scene |
| 68 | blue shirt | clothing / qamīṣun | candidate |
| 69 | pink dress | clothing / fustānun | candidate |
| 70 | blue shoe | clothing / ḥidhāʾun | candidate |
| 71 | red scarf | clothing / wishāḥun | candidate |
| 72 | blue trousers | clothing / sirwālun | candidate |
| 73 | brown coat | clothing / miʿṭafun | candidate |
| 74 | blue sock | clothing / jawrabun | candidate |

## Summary

- 75 PNGs received and visually inspected.
- 6 themes are represented: animals, bedroom, body, classroom, clothing, plus one unlisted cat.
- No images for the other 9 manifest themes appear in this export.
- Several subjects have multiple generated versions: animals, bed/mirror/soap/brush, classroom board/map/calendar, and student/teacher scenes.
- Hat (`qubbaʿatun`) is not present in the export.
- The body-part entries for head vs face cannot be reliably distinguished from the two boy portraits; request a more literal head/face illustration rather than guessing.
- A cat is an extra item not present in the current manifest; do not silently add it to the 127-item inventory.

## Import decision

This is a visual audit only. No file in this export has been copied into the app's public asset tree yet. The images are 1024px square (one wide exception), whereas the repository manifest specifies 618×618 artwork. Before integration, choose one canonical image per stable key, crop/resize consistently, and retain scene illustrations separately from reusable vocabulary-card art. The GitHub Contents text-file connector cannot commit raw PNG bytes; binary asset upload needs a Git-capable file transfer or an upload-capable workflow. No placeholder or base64 text file should be committed as if it were an image.

Suggested initial canonical picks from this export: animal set 0–7 (subject-specific and cohesive), bedroom set 37–44 (covers all eight target words), body set 45–48, 51–52 (hold 49–50 for clarification), classroom objects 53–60 plus teacher/student art 18–20 and 66–67 as appropriate, clothing 68–74. Prefer a single chosen version over retaining multiple visually redundant versions.
