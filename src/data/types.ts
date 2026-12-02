export type Kind = 'warmup' | 'home' | 'cooldown';
export type Area = 'legs' | 'back' | 'chest' | 'shoulders' | 'arms' | 'core';
export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type Mode = 'time' | 'reps';

export interface Exercise {
  id: string;
  name: string;
  kind: Kind;
  areas: Area[];
  mode: Mode;
  /** Seconds when mode is "time", repetitions when mode is "reps". */
  amount: number;
  /** "each side" style note shown next to the amount. */
  perSide?: boolean;
  difficulty: Difficulty;
  /** One short coaching cue. */
  cue: string;
  /** The most common mistake, shown in the player. */
  mistake: string;
}
