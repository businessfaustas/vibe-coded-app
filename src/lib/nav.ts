import { router } from 'expo-router';
import { KINDS } from '../data/catalog';
import type { Area, Kind } from '../data/types';
import { useAppStore } from '../store/useAppStore';

/** Open a routine, or the paywall when the kind is Pro-only and not unlocked. */
export function openRoutine(kind: Kind, area: Area) {
  if (KINDS[kind].pro && !useAppStore.getState().isPro) router.push('/paywall');
  else router.push({ pathname: '/routine', params: { kind, area } });
}

export function openExercise(id: string, kind: Kind) {
  if (KINDS[kind].pro && !useAppStore.getState().isPro) router.push('/paywall');
  else router.push({ pathname: '/player', params: { ids: id } });
}
