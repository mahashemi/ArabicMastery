import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import ts from 'typescript'

async function loadTypeScriptModule(path) {
  const source = await readFile(new URL(path, import.meta.url), 'utf8')
  const js = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ES2020 } }).outputText
  return import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`)
}
const migration = await loadTypeScriptModule('../src/arabic-survival-migration.ts')
const profile = await loadTypeScriptModule('../src/arabic-survival-profile.ts')
const assets = await loadTypeScriptModule('../src/arabic-survival-asset-progression.ts')
const engine = await loadTypeScriptModule('../src/arabic-survival-engine.ts')

// Regression fixture: a legacy save has 17 correct answers but no uniqueCorrectChallengeIds array.
const validIds = Array.from({ length: 20 }, (_, i) => `fixture:${i}`)
const legacyRecords = Object.fromEntries(validIds.map((id, i) => [id, { correct: i < 17 ? 1 : 0 }]))
const recovered = migration.recoverUniqueCorrectIds(undefined, legacyRecords, validIds)
assert.equal(recovered.length, 17, 'legacy correct-answer totals should restore 17 unlock credits')
assert.equal(migration.recoverUniqueCorrectIds([...recovered, validIds[0], 'unknown'], legacyRecords, validIds).length, 17, 'credits must be valid and deduplicated')

let player = profile.emptySurvivalProfile()
player = profile.awardSurvivalXp(player, 100, 80, 10)
assert.equal(player.playerLevel, 2, '100 player XP should grant level 2')
assert.equal(player.soldierLevel, 2, '80 squad XP should grant squad level 2')
assert.equal(player.upgradePoints, 1, 'each player level should grant one upgrade point')
assert.equal(player.totalKills, 10, 'combat kills should persist')
player = profile.awardSurvivalXp(player, 200, 160, 20)
assert.equal(player.playerLevel, 3, 'XP thresholds should scale by current level')
assert.equal(player.soldierLevel, 3, 'squad XP thresholds should scale by rank')
assert.equal(player.upgradePoints, 2, 'multi-level XP awards should grant every earned point')
let assetState = assets.emptyAssetProgress()
assetState = assets.awardAssetCredits(assetState, 1000)
assetState = assets.upgradeAsset(assetState, 'ranger')
assert.equal(assets.assetRank(assetState, 'ranger').stars, 1, 'heroes should advance through five stars')
let legacyCredits = assets.reconcileAssetCredits(assets.emptyAssetProgress(), ['q1', 'q2', 'q3'])
assert.equal(legacyCredits.credits, 6, 'legacy distinct correct questions should backfill two credits each')
assert.equal(assets.reconcileAssetCredits(legacyCredits, ['q1', 'q2', 'q3']), legacyCredits, 'credit migration must not award the same legacy questions twice')
const existingBalance = { ...assets.emptyAssetProgress(), credits: 7 }
assert.equal(assets.reconcileAssetCredits(existingBalance, ['q1', 'q2', 'q3']).credits, 7, 'migration must not duplicate credits already saved in older asset profiles')
legacyCredits = assets.awardAssetCredits(legacyCredits, 2, 'q4')
assert.equal(assets.reconcileAssetCredits(legacyCredits, ['q1', 'q2', 'q3', 'q4']), legacyCredits, 'newly credited questions must not be double-counted by migration')
for (let i = 0; i < 4; i++) assetState = assets.upgradeAsset(assetState, 'ranger')
assert.equal(assets.assetRank(assetState, 'ranger').stars, 5, 'five star cap should be enforced')
assetState = assets.upgradeAsset(assetState, 'ranger')
assert.equal(assets.assetRank(assetState, 'ranger').level, 1, 'five-star assets should unlock rank levels')
for (let i = 0; i < 9; i++) assetState = assets.upgradeAsset(assetState, 'ranger')
assert.equal(assets.assetRank(assetState, 'ranger').level, 10, 'rank levels should cap at ten')
assetState = assets.upgradeAsset(assetState, 'ranger')
assert.equal(assets.assetRank(assetState, 'ranger').rank, 2, 'fully upgraded ranks should promote to the next rank')
assert.equal(engine.squadBaseDamage(1, 1, 0, 1, 1), 3, 'one soldier should contribute two damage')
assert.equal(engine.squadBaseDamage(1, 5, 0, 1, 1), 11, 'five soldiers should contribute ten damage')
assert.equal(engine.squadVolleySize(1, 1), 1, 'one soldier should fire one shot')
assert.equal(engine.squadVolleySize(4, 1), 2, 'four soldiers should add a second firing shot')
assert.equal(engine.squadVolleySize(30, 5), 6, 'squad volleys should cap at six lanes')
assert.ok(engine.enemySpeedPercentPerSecond('boss', 1) < engine.enemySpeedPercentPerSecond('walker', 1), 'bosses should advance more slowly')
assert.equal(engine.shouldRenderEnemy({ hp: 0, dying: 2 }), true, 'dead enemy remains only for its death animation')
assert.equal(engine.shouldRenderEnemy({ hp: 0, dying: 0 }), false, 'zero-HP enemy must be removed after the death animation')
assert.equal(engine.shouldRenderEnemy({ hp: 0 }), false, 'zero-HP boss must never remain active without a death animation')
const day = 24 * 60 * 60 * 1000
assert.equal(engine.isSpacedReviewMastered({ lastCorrectAt: 1000, nextReviewAt: 1000 + day }, 1000 + day - 1), false, 'an early repeat before the due review must not count as mastery')
assert.equal(engine.isSpacedReviewMastered({ lastCorrectAt: 1000, nextReviewAt: 1000 + day }, 1000 + day), true, 'a correct answer after the scheduled spaced review counts as mastery')
console.log('Survival tests passed: migration, XP, asset ranks, squad damage/volleys and boss physics.')
