import { useMemo } from 'react';
import { getExercise, getRoutine } from '../data/catalog';
import type { Area, Difficulty, Exercise, Kind } from '../data/types';

interface Input {
  kind?: Kind;
  area?: Area;
  diff?: Difficulty;
  ids?: string;
}

export function usePlaylist({ kind, area, diff, ids }: Input): Exercise[] {
  return useMemo(() => {
    if (ids) {
      return ids.split(',').map(getExercise).filter((e): e is Exercise => !!e);
    }
    if (!kind || !area) return [];
    const all = getRoutine(kind, area);
    return diff ? all.filter((e) => e.difficulty === diff) : all;
  }, [kind, area, diff, ids]);
}
