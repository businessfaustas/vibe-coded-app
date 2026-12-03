import { colors } from '../theme';
import { EXERCISES } from './exercises';
import type { Difficulty, Exercise, Focus, Kind, Minutes, WorkoutConfig } from './types';

export interface KindInfo {
  id: Kind;
  title: string;
  /** Short name for chips and labels. */
  short: string;
  /** Two-line name for tiles. */
  tile: string;
  blurb: string;
  color: string;
  onColor: string;
  pro: boolean;
}

export const KINDS: Record<Kind, KindInfo> = {
  home: { id: 'home', title: 'Workout at Home', short: 'Home', tile: 'Home\nworkout', blurb: 'No gym. Floor, chair, table.', color: colors.cobalt, onColor: colors.white, pro: false },
  gym: { id: 'gym', title: 'Workout at Gym', short: 'Gym', tile: 'Gym\nworkout', blurb: 'Dumbbells, cables and machines.', color: colors.forest, onColor: colors.white, pro: true },
  warmup: { id: 'warmup', title: 'Warm-Up Before a Game / Race', short: 'Warm-up', tile: 'Warm-up\ngame / race', blurb: 'Get loose before you compete.', color: colors.lime, onColor: colors.ink, pro: false },
  yoga: { id: 'yoga', title: 'Yoga', short: 'Yoga', tile: 'Yoga', blurb: 'Flow, stretch, breathe.', color: colors.coral, onColor: colors.white, pro: false },
};

export const KIND_ORDER: Kind[] = ['home', 'gym', 'warmup', 'yoga'];

export interface FocusRow {
  id: Focus;
  title: string;
  blurb: string;
  /** Only Easy is offered (gentle recovery). */
  easyOnly?: boolean;
}

export const FOCUS_ROWS: Record<Kind, FocusRow[]> = {
  home: [
    { id: 'full', title: 'Full Body', blurb: 'Everything, in one go.' },
    { id: 'upper', title: 'Upper Body', blurb: 'Chest, back, shoulders, arms.' },
    { id: 'lower', title: 'Lower Body', blurb: 'Legs and glutes.' },
    { id: 'core', title: 'Core / Abs', blurb: 'Abs, obliques, lower back.' },
    { id: 'recovery', title: 'Gentle Recovery', blurb: 'Easy stretch. Mobility. No sweat.', easyOnly: true },
  ],
  gym: [
    { id: 'full', title: 'Full Body', blurb: 'Big lifts, whole body.' },
    { id: 'upper', title: 'Upper Body', blurb: 'Presses, rows and pulls.' },
    { id: 'lower', title: 'Lower Body', blurb: 'Squats, hinges and lunges.' },
    { id: 'core', title: 'Core / Abs', blurb: 'Cables, carries and holds.' },
  ],
  warmup: [
    { id: 'race', title: 'Race Day', blurb: 'Running prep. Ankles, hips, rhythm.' },
    { id: 'game', title: 'Game Day', blurb: 'Court and field. Quick feet, loose hips.' },
    { id: 'lift', title: 'Lift Day', blurb: 'Joints and patterns before heavy sets.' },
  ],
  yoga: [
    { id: 'flow', title: 'Full Flow', blurb: 'Move through the whole body.' },
    { id: 'hips', title: 'Hips & Legs', blurb: 'Open tight hips.' },
    { id: 'back', title: 'Back & Shoulders', blurb: 'Undo the desk.' },
    { id: 'wind', title: 'Wind Down', blurb: 'Slow it down for the evening.' },
  ],
};

export const focusRow = (kind: Kind, focus: Focus) => FOCUS_ROWS[kind].find((r) => r.id === focus);
export const focusTitle = (kind: Kind, focus: Focus) => focusRow(kind, focus)?.title ?? focus;

export const isKind = (v: unknown): v is Kind => typeof v === 'string' && v in KINDS;
export const isFocus = (kind: Kind, v: unknown): v is Focus => FOCUS_ROWS[kind].some((r) => r.id === v);
export const isLevel = (v: unknown): v is Difficulty => v === 'Easy' || v === 'Medium' || v === 'Hard';
export const isMinutes = (v: unknown): v is Minutes => v === 10 || v === 15 || v === 30;

export const LEVELS: Difficulty[] = ['Easy', 'Medium', 'Hard'];
export const DURATIONS: Minutes[] = [10, 15, 30];

export const getExercise = (id: string): Exercise | undefined => EXERCISES.find((e) => e.id === id);

export const exercisesOf = (kind: Kind) => EXERCISES.filter((e) => e.cats.includes(kind));
export const countFor = (kind: Kind) => exercisesOf(kind).length;

export const configTitle = (c: WorkoutConfig) => `${focusTitle(c.kind, c.focus)}`;
export const configMeta = (c: WorkoutConfig) => `${c.level} · ${c.minutes} min`;

export const DEFAULT_CONFIG: WorkoutConfig = { kind: 'home', focus: 'full', level: 'Medium', minutes: 10 };
