export type Kind = 'home' | 'gym' | 'warmup' | 'yoga';
export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type Minutes = 10 | 15 | 30;
/** Focus ids are shared across categories where it makes sense (full, upper, lower, core...). */
export type Focus =
  | 'full' | 'upper' | 'lower' | 'core' | 'recovery'
  | 'race' | 'game' | 'lift'
  | 'flow' | 'hips' | 'back' | 'wind';

export interface Exercise {
  id: string;
  name: string;
  /** Categories this exercise appears in. */
  cats: Kind[];
  /** Focus rows it belongs to. */
  tags: Focus[];
  difficulty: Difficulty;
  /** One short coaching cue, also spoken by the coach. */
  cue: string;
  /** The most common mistake, shown in the player. */
  mistake: string;
  /** Done on both sides: the coach calls the switch at the halfway point. */
  perSide?: boolean;
}

export interface WorkoutConfig {
  kind: Kind;
  focus: Focus;
  level: Difficulty;
  minutes: Minutes;
}
