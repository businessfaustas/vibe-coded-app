import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { Difficulty, Focus, Kind, Minutes, WorkoutConfig } from '../data/types';

export interface RecentWorkout extends WorkoutConfig {
  at: number;
}

export interface SessionLog {
  at: number;
  seconds: number;
  completed: number;
  kind: Kind;
  focus: Focus;
  level: Difficulty;
  minutes: Minutes;
}

export interface Pref {
  level: Difficulty;
  minutes: Minutes;
}

export const prefKey = (kind: Kind, focus: Focus) => `${kind}:${focus}`;
export const DEFAULT_PREF: Pref = { level: 'Medium', minutes: 10 };

interface AppState {
  hydrated: boolean;
  favorites: string[];
  recent: RecentWorkout[];
  sessions: SessionLog[];
  prefs: Record<string, Pref>;
  last: WorkoutConfig | null;
  isPro: boolean;
  hapticsOn: boolean;
  coachVoice: boolean;
  musicOn: boolean;
  toggleFavorite: (id: string) => void;
  setPref: (kind: Kind, focus: Focus, patch: Partial<Pref>) => void;
  pushRecent: (c: WorkoutConfig) => void;
  addSession: (s: SessionLog) => void;
  setPro: (v: boolean) => void;
  setHaptics: (v: boolean) => void;
  setCoachVoice: (v: boolean) => void;
  setMusic: (v: boolean) => void;
  clearHistory: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      hydrated: false,
      favorites: [],
      recent: [],
      sessions: [],
      prefs: {},
      last: null,
      isPro: false,
      hapticsOn: true,
      coachVoice: true,
      musicOn: true,
      toggleFavorite: (id) =>
        set((s) => ({ favorites: s.favorites.includes(id) ? s.favorites.filter((f) => f !== id) : [id, ...s.favorites] })),
      setPref: (kind, focus, patch) =>
        set((s) => {
          const k = prefKey(kind, focus);
          return { prefs: { ...s.prefs, [k]: { ...(s.prefs[k] ?? DEFAULT_PREF), ...patch } } };
        }),
      pushRecent: (c) =>
        set((s) => ({
          last: c,
          recent: [{ ...c, at: Date.now() }, ...s.recent.filter((r) => !(r.kind === c.kind && r.focus === c.focus))].slice(0, 12),
        })),
      addSession: (log) => set((s) => ({ sessions: [log, ...s.sessions].slice(0, 200) })),
      setPro: (isPro) => set({ isPro }),
      setHaptics: (hapticsOn) => set({ hapticsOn }),
      setCoachVoice: (coachVoice) => set({ coachVoice }),
      setMusic: (musicOn) => set({ musicOn }),
      clearHistory: () => set({ recent: [], sessions: [], last: null }),
    }),
    {
      name: 'simply-move-store-v2',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({
        favorites: s.favorites,
        recent: s.recent,
        sessions: s.sessions,
        prefs: s.prefs,
        last: s.last,
        isPro: s.isPro,
        hapticsOn: s.hapticsOn,
        coachVoice: s.coachVoice,
        musicOn: s.musicOn,
      }),
      onRehydrateStorage: () => () => {
        useAppStore.setState({ hydrated: true });
      },
    },
  ),
);
