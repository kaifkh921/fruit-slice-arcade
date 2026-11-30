export type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

export type FruitKind =
  | 'watermelon'
  | 'orange'
  | 'apple'
  | 'strawberry'
  | 'kiwi'
  | 'pineapple'
  | 'dragonfruit'
  | 'coconut'
  | 'starfruit'
  | 'bomb';

export interface FruitMetadata {
  kind: FruitKind;
  label: string;
  points: number;
  juiceColor: string;
  secondaryColor: string;
  radiusScale: number;
}

export const FRUIT_CATALOG: Record<FruitKind, FruitMetadata> = {
  watermelon: {
    kind: 'watermelon',
    label: 'Watermelon',
    points: 1,
    juiceColor: '#ff3b5c',
    secondaryColor: '#2ecc71',
    radiusScale: 1.18,
  },
  orange: {
    kind: 'orange',
    label: 'Blood Orange',
    points: 1,
    juiceColor: '#ff8c1a',
    secondaryColor: '#ffd24d',
    radiusScale: 0.94,
  },
  apple: {
    kind: 'apple',
    label: 'Green Apple',
    points: 1,
    juiceColor: '#b7f34d',
    secondaryColor: '#48b830',
    radiusScale: 0.92,
  },
  strawberry: {
    kind: 'strawberry',
    label: 'Strawberry',
    points: 2,
    juiceColor: '#ff2e4c',
    secondaryColor: '#ff96a8',
    radiusScale: 0.84,
  },
  kiwi: {
    kind: 'kiwi',
    label: 'Kiwi',
    points: 2,
    juiceColor: '#7be02d',
    secondaryColor: '#d9f99d',
    radiusScale: 0.86,
  },
  pineapple: {
    kind: 'pineapple',
    label: 'Pineapple',
    points: 2,
    juiceColor: '#ffd633',
    secondaryColor: '#ff9f1c',
    radiusScale: 1.14,
  },
  dragonfruit: {
    kind: 'dragonfruit',
    label: 'Dragonfruit',
    points: 3,
    juiceColor: '#ff3ea5',
    secondaryColor: '#ffffff',
    radiusScale: 1.0,
  },
  coconut: {
    kind: 'coconut',
    label: 'Coconut',
    points: 2,
    juiceColor: '#f8fafc',
    secondaryColor: '#cbd5e1',
    radiusScale: 0.96,
  },
  starfruit: {
    kind: 'starfruit',
    label: 'Golden Starfruit',
    points: 5,
    juiceColor: '#ffe047',
    secondaryColor: '#fff7b2',
    radiusScale: 0.98,
  },
  bomb: {
    kind: 'bomb',
    label: 'Bomb',
    points: -10,
    juiceColor: '#ff5722',
    secondaryColor: '#fde047',
    radiusScale: 0.96,
  },
};

export interface FruitEntity {
  id: number;
  kind: FruitKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  rotation: number;
  angularVelocity: number;
  sliced: boolean;
  spawnTime: number;
}

export interface SlicedHalf {
  id: number;
  kind: FruitKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  rotation: number;
  angularVelocity: number;
  sliceAngle: number;
  side: 'top' | 'bottom';
  alpha: number;
}

export interface JuiceParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  decay: number;
  gravityScale: number;
}

export interface SplashDecal {
  x: number;
  y: number;
  radius: number;
  color: string;
  alpha: number;
  rotation: number;
  blobs: Array<{ dx: number; dy: number; r: number }>;
}

export interface FloatingScore {
  id: number;
  x: number;
  y: number;
  vy: number;
  text: string;
  subText?: string;
  color: string;
  alpha: number;
  scale: number;
}

export interface BladePoint {
  x: number;
  y: number;
  time: number;
}

export interface GameSummary {
  score: number;
  bestScore: number;
  isNewBest: boolean;
  fruitsSliced: number;
  totalSpawned: number;
  maxCombo: number;
  bombsHit: number;
  starfruitsSliced: number;
  accuracyPercent: number;
}
