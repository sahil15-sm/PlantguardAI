import { Badge, GamificationState } from '../types';

/* ═══════════════════════════════════════════════════════
   Gamification System — 8 Badges, 5 Farmer Levels, XP
   ═══════════════════════════════════════════════════════ */

export const badges: Badge[] = [
  {
    id: 'first_scan',
    name: 'First Leaf',
    description: 'Complete your first plant scan',
    icon: '🌱',
    xpReward: 50,
    condition: (s) => s.totalScans >= 1,
  },
  {
    id: 'detective',
    name: 'Disease Detective',
    description: 'Detect 5 different diseases',
    icon: '🔍',
    xpReward: 150,
    condition: (s) => s.diseasesFound >= 5,
  },
  {
    id: 'crop_master',
    name: 'Crop Master',
    description: 'Analyze 5 different crop types',
    icon: '🌾',
    xpReward: 200,
    condition: (s) => s.uniqueCrops >= 5,
  },
  {
    id: 'streak_3',
    name: 'Consistent Farmer',
    description: '3-day scanning streak',
    icon: '🔥',
    xpReward: 100,
    condition: (s) => s.streak >= 3,
  },
  {
    id: 'streak_7',
    name: 'Weekly Warrior',
    description: '7-day scanning streak',
    icon: '⚡',
    xpReward: 300,
    condition: (s) => s.streak >= 7,
  },
  {
    id: 'healer',
    name: 'Plant Healer',
    description: 'Find 10 diseases and treat them',
    icon: '💚',
    xpReward: 400,
    condition: (s) => s.diseasesFound >= 10,
  },
  {
    id: 'scanner_25',
    name: 'Lab Expert',
    description: 'Complete 25 total scans',
    icon: '🔬',
    xpReward: 500,
    condition: (s) => s.totalScans >= 25,
  },
  {
    id: 'scanner_50',
    name: 'Guardian of Fields',
    description: 'Complete 50 total scans',
    icon: '🛡️',
    xpReward: 1000,
    condition: (s) => s.totalScans >= 50,
  },
];

export const farmerLevels = [
  { level: 1, title: 'Seedling', minXp: 0, icon: '🌱' },
  { level: 2, title: 'Sprout', minXp: 200, icon: '🌿' },
  { level: 3, title: 'Sapling', minXp: 500, icon: '🌳' },
  { level: 4, title: 'Farmer', minXp: 1200, icon: '👨‍🌾' },
  { level: 5, title: 'Agriculture Expert', minXp: 3000, icon: '🏆' },
];

/** Calculate current farmer level from XP */
export const calculateLevel = (xp: number) => {
  let current = farmerLevels[0];
  for (const lvl of farmerLevels) {
    if (xp >= lvl.minXp) current = lvl;
  }
  return current;
};

/** Calculate XP progress to next level (0-100%) */
export const xpProgress = (xp: number): number => {
  const current = calculateLevel(xp);
  const nextIdx = farmerLevels.indexOf(current) + 1;
  if (nextIdx >= farmerLevels.length) return 100;
  const next = farmerLevels[nextIdx];
  return Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100);
};

/** Check and return newly unlocked badges */
export const checkBadges = (state: GamificationState): Badge[] => {
  return badges.filter(
    (b) => !state.unlockedBadges.includes(b.id) && b.condition(state)
  );
};

/** XP earned per scan */
export const XP_PER_SCAN = 25;
export const XP_PER_DISEASE = 50;
export const XP_DAILY_BONUS = 100;

/** Default gamification state */
export const defaultGamification: GamificationState = {
  totalScans: 0,
  diseasesFound: 0,
  uniqueCrops: 0,
  streak: 0,
  level: 1,
  xp: 0,
  unlockedBadges: [],
  farmerTitle: 'Seedling',
};
