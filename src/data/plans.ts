import type { WorkoutConfig } from './types';

export interface Preset {
  id: string;
  title: string;
  config: WorkoutConfig;
  /** Handwritten sticker note. */
  note: string;
}

const c = (kind: WorkoutConfig['kind'], focus: WorkoutConfig['focus'], level: WorkoutConfig['level'], minutes: WorkoutConfig['minutes']): WorkoutConfig => ({ kind, focus, level, minutes });

export const PRESETS: Preset[] = [
  { id: 'quick-full', title: 'Full body in 10', config: c('home', 'full', 'Medium', 10), note: 'No excuses.' },
  { id: 'race', title: 'Race day warm-up', config: c('warmup', 'race', 'Medium', 10), note: 'Wake the ankles.' },
  { id: 'core15', title: 'Core in fifteen', config: c('home', 'core', 'Medium', 15), note: 'Brace first.' },
  { id: 'flow', title: 'Morning yoga flow', config: c('yoga', 'flow', 'Easy', 15), note: 'Slow start.' },
  { id: 'gym-upper', title: 'Gym upper body', config: c('gym', 'upper', 'Medium', 30), note: 'Pick a good weight.' },
  { id: 'game', title: 'Game day warm-up', config: c('warmup', 'game', 'Medium', 10), note: 'Quick feet.' },
  { id: 'legs', title: 'Legs at home', config: c('home', 'lower', 'Hard', 15), note: 'Earn the stairs.' },
  { id: 'wind', title: 'Evening wind down', config: c('yoga', 'wind', 'Easy', 10), note: 'Let it go.' },
];

export const FEATURED: Preset = PRESETS[1];
