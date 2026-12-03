import { DEFAULT_CONFIG, FOCUS_ROWS, isFocus, isKind, isLevel, isMinutes } from '../data/catalog';
import type { Kind, WorkoutConfig } from '../data/types';
import { DEFAULT_PREF, prefKey, useAppStore } from '../store/useAppStore';

type P = string | string[] | undefined;
const one = (v: P) => (Array.isArray(v) ? v[0] : v);

export const parseString = one;

export const parseKind = (v: P): Kind | undefined => {
  const s = one(v);
  return isKind(s) ? s : undefined;
};

/** Build a full config from route params, falling back to saved preferences, then defaults. */
export function parseConfig(p: { kind?: P; focus?: P; level?: P; min?: P }): WorkoutConfig {
  const kind = parseKind(p.kind) ?? DEFAULT_CONFIG.kind;
  const focusRaw = one(p.focus);
  const focus = isFocus(kind, focusRaw) ? focusRaw : FOCUS_ROWS[kind][0].id;
  const pref = useAppStore.getState().prefs[prefKey(kind, focus)] ?? DEFAULT_PREF;
  const lv = one(p.level);
  const mn = Number(one(p.min));
  return {
    kind,
    focus,
    level: isLevel(lv) ? lv : pref.level,
    minutes: isMinutes(mn) ? mn : pref.minutes,
  };
}

export const configParams = (c: WorkoutConfig) => ({ kind: c.kind, focus: c.focus, level: c.level, min: String(c.minutes) });
