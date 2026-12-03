import { EXERCISES } from './exercises';
import type { Difficulty, Exercise, Kind, WorkoutConfig } from './types';

export interface Slot {
  exercise: Exercise;
  /** Seconds of work. */
  work: number;
  /** Seconds of rest after this slot (0 for the last one). */
  rest: number;
}

export interface Session {
  config: WorkoutConfig;
  slots: Slot[];
  /** Distinct exercises in one round. */
  unique: number;
  rounds: number;
  work: number;
  rest: number;
  totalSeconds: number;
}

type Timing = Record<Difficulty, [work: number, rest: number]>;

const TIMING: Record<Kind, Timing> = {
  home: { Easy: [30, 20], Medium: [40, 15], Hard: [45, 10] },
  gym: { Easy: [40, 25], Medium: [45, 20], Hard: [50, 15] },
  warmup: { Easy: [30, 10], Medium: [40, 10], Hard: [45, 10] },
  yoga: { Easy: [40, 8], Medium: [50, 8], Hard: [60, 8] },
};

/** Round-robin across lists so "full body" alternates lower, upper and core. */
const interleave = (lists: Exercise[][]) => {
  const out: Exercise[] = [];
  const seen = new Set<string>();
  const longest = Math.max(0, ...lists.map((l) => l.length));
  for (let i = 0; i < longest; i++) {
    for (const l of lists) {
      const e = l[i];
      if (e && !seen.has(e.id)) {
        seen.add(e.id);
        out.push(e);
      }
    }
  }
  return out;
};

export function poolFor(kind: Kind, focus: WorkoutConfig['focus']): Exercise[] {
  const inKind = EXERCISES.filter((e) => e.cats.includes(kind));
  if (focus === 'full') {
    const by = (t: 'lower' | 'upper' | 'core') => inKind.filter((e) => e.tags.includes(t));
    const fullOnly = inKind.filter((e) => e.tags.includes('full'));
    return interleave([by('lower'), by('upper'), by('core'), fullOnly]);
  }
  return inKind.filter((e) => e.tags.includes(focus));
}

const ALLOWED: Record<Difficulty, Difficulty[]> = {
  Easy: ['Easy', 'Medium'],
  Medium: ['Easy', 'Medium', 'Hard'],
  Hard: ['Medium', 'Hard'],
};

export function buildSession(config: WorkoutConfig): Session {
  const pool = poolFor(config.kind, config.focus);
  let list = pool.filter((e) => ALLOWED[config.level].includes(e.difficulty));
  if (list.length < 4) list = pool;

  const [work, rest] = TIMING[config.kind][config.level];
  const cycle = work + rest;
  const n = Math.max(3, Math.round((config.minutes * 60 + rest) / cycle));
  const unique = Math.max(1, Math.min(list.length, n));
  const slots: Slot[] = Array.from({ length: n }, (_, i) => ({
    exercise: list[i % unique],
    work,
    rest: i === n - 1 ? 0 : rest,
  }));
  return { config, slots, unique, rounds: Math.ceil(n / unique), work, rest, totalSeconds: n * cycle - rest };
}

/** A single exercise on its own, for previews from favorites or the library. */
export function singleSession(exercise: Exercise): Session {
  const kind = exercise.cats[0];
  const work = kind === 'yoga' ? 60 : 45;
  return {
    config: { kind, focus: exercise.tags[0], level: exercise.difficulty, minutes: 10 },
    slots: [{ exercise, work, rest: 0 }],
    unique: 1,
    rounds: 1,
    work,
    rest: 0,
    totalSeconds: work,
  };
}

export const fmtClock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
