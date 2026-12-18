export const WORLD_COUNT = 5;
export const LEVELS_PER_WORLD = 4;
export const LEVEL_COUNT = WORLD_COUNT * LEVELS_PER_WORLD;

export const WORLDS = [
  { name: 'Meadow Islands', sky: '#a4e4f3', fog: '#a4e4f3', grass: '#75c56b', edge: '#a87450', accent: '#3e9e6f', mount: '#83c6c6', stone: '#94adb0', cloud: '#ffffff' },
  { name: 'Snow Mountains', sky: '#b9d8f3', fog: '#b9d8f3', grass: '#a8d3d5', edge: '#718da5', accent: '#83c7d4', mount: '#8daac8', stone: '#d8e5e8', cloud: '#f7fcff' },
  { name: 'Desert Kingdom', sky: '#f4d09a', fog: '#f4d09a', grass: '#d7b66b', edge: '#9a694f', accent: '#da8a42', mount: '#c68c66', stone: '#c7a478', cloud: '#fff4dc' },
  { name: 'Enchanted Forest', sky: '#a4cbb4', fog: '#a4cbb4', grass: '#68ad70', edge: '#5b6553', accent: '#a4d773', mount: '#648d75', stone: '#9ab69c', cloud: '#e8ffe6' },
  { name: 'Volcano World', sky: '#ef997c', fog: '#ef997c', grass: '#b96551', edge: '#664450', accent: '#ffb342', mount: '#a94f57', stone: '#95767b', cloud: '#ffd4bd' },
];

const LEVEL_NAMES = [
  'Breezy Beginnings', 'Willow Bridge Run', 'Cloudstep Crossing', 'Windward Lookout',
  'First Snowfall', 'Ice Crystal Pass', 'Glacier Switchback', 'Summit in Sight',
  'Golden Dune Road', 'Pyramid Skywalk', 'Sandstorm Steps', 'Sultan’s Spire',
  'Whispering Canopy', 'Mushroom Moonwalk', 'Vinebound Bridges', 'Heartwood Heights',
  'Cinder Trail', 'Lavafall Leap', 'Emberstone Gauntlet', 'The Molten Crown',
];
const LAYOUTS = ['meandering', 'bridge-run', 'stepping-stones', 'switchback'];

export function getLevelDefinition(index) {
  if (!Number.isInteger(index) || index < 0 || index >= LEVEL_COUNT) return null;
  const worldIndex = Math.floor(index / LEVELS_PER_WORLD);
  const localLevel = index % LEVELS_PER_WORLD;
  return {
    index,
    worldIndex,
    world: WORLDS[worldIndex],
    worldName: WORLDS[worldIndex].name,
    worldLevel: localLevel + 1,
    title: LEVEL_NAMES[index],
    layout: LAYOUTS[localLevel],
    difficulty: index,
    seed: (index + 1) * 1.137,
  };
}

export function canPlayLevel(index, unlockedLevels) {
  return Number.isInteger(index) && index >= 0 && index < LEVEL_COUNT && index < unlockedLevels;
}

export function unlockAfterCompletion(unlockedLevels, completedIndex) {
  if (!Number.isInteger(completedIndex) || completedIndex < 0 || completedIndex >= LEVEL_COUNT) return unlockedLevels;
  return Math.min(LEVEL_COUNT, Math.max(unlockedLevels, completedIndex + 2));
}
