import { isArea, isKind } from '../data/catalog';
import type { Area, Difficulty, Kind } from '../data/types';

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export const parseKind = (v: string | string[] | undefined): Kind | undefined => {
  const s = one(v);
  return isKind(s) ? s : undefined;
};
export const parseArea = (v: string | string[] | undefined): Area | undefined => {
  const s = one(v);
  return isArea(s) ? s : undefined;
};
export const parseDifficulty = (v: string | string[] | undefined): Difficulty | undefined => {
  const s = one(v);
  return s === 'Easy' || s === 'Medium' || s === 'Hard' ? s : undefined;
};
export const parseString = one;
