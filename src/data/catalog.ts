import { colors } from '../theme';
import { EXERCISES } from './exercises';
import type { Area, Exercise, Kind } from './types';

export interface KindInfo {
  id: Kind;
  title: string;
  /** Headline form. */
  short: string;
  blurb: string;
  color: string;
  onColor: string;
  pro: boolean;
}

export const KINDS: Record<Kind, KindInfo> = {
  warmup: {
    id: 'warmup',
    title: 'Warm-up',
    short: 'Warm up',
    blurb: 'Right before leg day, push, pull or a run.',
    color: colors.lime,
    onColor: colors.ink,
    pro: false,
  },
  home: {
    id: 'home',
    title: 'Home workout',
    short: 'Home workout',
    blurb: 'No gym. Floor, chair, table.',
    color: colors.cobalt,
    onColor: colors.white,
    pro: true,
  },
  cooldown: {
    id: 'cooldown',
    title: 'Cool-down',
    short: 'Cool down',
    blurb: 'Bring it back down and loosen up.',
    color: colors.coral,
    onColor: colors.white,
    pro: false,
  },
};

export const KIND_ORDER: Kind[] = ['warmup', 'home', 'cooldown'];

export const AREAS: { id: Area; title: string }[] = [
  { id: 'legs', title: 'Legs' },
  { id: 'back', title: 'Back' },
  { id: 'chest', title: 'Chest' },
  { id: 'shoulders', title: 'Shoulders' },
  { id: 'arms', title: 'Arms' },
  { id: 'core', title: 'Core' },
];

export const areaTitle = (a: Area) => AREAS.find((x) => x.id === a)?.title ?? a;

export const isKind = (v: unknown): v is Kind => v === 'warmup' || v === 'home' || v === 'cooldown';
export const isArea = (v: unknown): v is Area => AREAS.some((a) => a.id === v);

export const getExercise = (id: string): Exercise | undefined => EXERCISES.find((e) => e.id === id);

export const getRoutine = (kind: Kind, area: Area): Exercise[] =>
  EXERCISES.filter((e) => e.kind === kind && e.areas.includes(area));

export const countFor = (kind: Kind, area?: Area) =>
  area ? getRoutine(kind, area).length : EXERCISES.filter((e) => e.kind === kind).length;

/** Rough seconds for one exercise, including a few seconds to get into position. */
export const estimateSeconds = (e: Exercise) => {
  const work = e.mode === 'time' ? e.amount : e.amount * 3 * (e.perSide ? 2 : 1);
  return work + 8;
};

export const totalMinutes = (list: Exercise[]) =>
  Math.max(1, Math.round(list.reduce((s, e) => s + estimateSeconds(e), 0) / 60));

export const amountLabel = (e: Exercise) =>
  e.mode === 'time' ? `${e.amount} sec` : `${e.amount} reps`;

export const routineTitle = (kind: Kind, area: Area) => `${KINDS[kind].title} · ${areaTitle(area)}`;

export const FEATURED = { kind: 'warmup' as Kind, area: 'legs' as Area, title: 'Leg day primer' };
