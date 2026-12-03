import { router } from 'expo-router';
import { KINDS } from '../data/catalog';
import type { Kind, WorkoutConfig } from '../data/types';
import { useAppStore } from '../store/useAppStore';
import { configParams } from './params';

const locked = (kind: Kind) => KINDS[kind].pro && !useAppStore.getState().isPro;

export function openCategory(kind: Kind) {
  if (locked(kind)) router.push('/paywall');
  else router.push({ pathname: '/category', params: { kind } });
}

/** Open the coach screen to review a workout before starting. */
export function openCoach(c: WorkoutConfig) {
  if (locked(c.kind)) router.push('/paywall');
  else router.push({ pathname: '/coach', params: configParams(c) });
}

/** Skip the coach screen and go straight into the countdown. The 10-second path. */
export function startNow(c: WorkoutConfig) {
  if (locked(c.kind)) {
    router.push('/paywall');
    return;
  }
  useAppStore.getState().pushRecent(c);
  router.push({ pathname: '/player', params: configParams(c) });
}

export function openExercise(id: string, kind: Kind) {
  if (locked(kind)) router.push('/paywall');
  else router.push({ pathname: '/player', params: { ids: id } });
}
