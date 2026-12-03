import type { Area, Kind } from './types';

export interface Plan {
  id: string;
  title: string;
  kind: Kind;
  area: Area;
  /** Handwritten sticker note. */
  note: string;
}

export const PLANS: Plan[] = [
  { id: 'leg', title: 'Leg day primer', kind: 'warmup', area: 'legs', note: 'Hips first.' },
  { id: 'push', title: 'Push day primer', kind: 'warmup', area: 'chest', note: 'Wake the shoulders.' },
  { id: 'pull', title: 'Pull day primer', kind: 'warmup', area: 'back', note: 'Open up the back.' },
  { id: 'core', title: 'Core switch-on', kind: 'warmup', area: 'core', note: 'Brace first.' },
  { id: 'hback', title: 'Table and floor pull', kind: 'home', area: 'back', note: 'No gym needed.' },
  { id: 'hpress', title: 'Press at home', kind: 'home', area: 'chest', note: 'Slow reps count.' },
  { id: 'chip', title: 'Hip reset', kind: 'cooldown', area: 'legs', note: 'Breathe into it.' },
  { id: 'cshoulder', title: 'Shoulder release', kind: 'cooldown', area: 'shoulders', note: 'Let it go.' },
];
