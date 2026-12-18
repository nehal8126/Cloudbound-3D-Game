import test from 'node:test';
import assert from 'node:assert/strict';
import { canPlayLevel, getLevelDefinition, LEVEL_COUNT, LEVELS_PER_WORLD, unlockAfterCompletion, WORLDS } from '../src/level-data.js';

test('defines exactly twenty levels across five named worlds', () => {
  assert.equal(LEVEL_COUNT, 20);
  assert.equal(WORLDS.length, 5);
  assert.deepEqual(WORLDS.map(w => w.name), ['Meadow Islands', 'Snow Mountains', 'Desert Kingdom', 'Enchanted Forest', 'Volcano World']);
  const levels = Array.from({ length: LEVEL_COUNT }, (_, i) => getLevelDefinition(i));
  assert.equal(levels.length, 20);
  for (let w = 0; w < 5; w++) assert.equal(levels.filter(l => l.worldIndex === w).length, LEVELS_PER_WORLD);
  assert.equal(new Set(levels.map(l => l.title)).size, 20);
});

test('future levels stay locked and unlock one at a time after completion', () => {
  let unlocked = 1;
  assert.equal(canPlayLevel(0, unlocked), true);
  assert.equal(canPlayLevel(1, unlocked), false);
  for (let completed = 0; completed < LEVEL_COUNT; completed++) {
    unlocked = unlockAfterCompletion(unlocked, completed);
    assert.equal(unlocked, Math.min(completed + 2, LEVEL_COUNT));
    assert.equal(canPlayLevel(Math.min(completed + 1, LEVEL_COUNT - 1), unlocked), true);
    if (completed + 2 < LEVEL_COUNT) assert.equal(canPlayLevel(completed + 2, unlocked), false);
  }
  assert.equal(unlockAfterCompletion(LEVEL_COUNT, LEVEL_COUNT), LEVEL_COUNT);
});

test('each level has its own seeded course layout definition', () => {
  const definitions = Array.from({ length: LEVEL_COUNT }, (_, i) => getLevelDefinition(i));
  assert.equal(new Set(definitions.map(d => d.seed)).size, LEVEL_COUNT);
  assert.deepEqual(definitions.slice(0, 4).map(d => d.layout), ['meandering', 'bridge-run', 'stepping-stones', 'switchback']);
  assert.equal(getLevelDefinition(-1), null);
  assert.equal(getLevelDefinition(20), null);
});
