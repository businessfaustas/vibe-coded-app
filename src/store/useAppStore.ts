import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { Area, Kind } from '../data/types';

export interface RecentRoutine {
  kind: Kind;
  area: Area;
  at: number;
}

export interface SessionLog {
  at: number;
  seconds: number;
  completed: number;
  kind: Kind;
  area: Area;
}

interface AppState {
  hydrated: boolean;
  favorites: string[];
  recent: RecentRoutine[];
  sessions: SessionLog[];
  isPro: boolean;
  hapticsOn: boolean;
  toggleFavorite: (id: string) => void;
  pushRecent: (kind: Kind, area: Area) => void;
  addSession: (s: SessionLog) => void;
  setPro: (v: boolean) => void;
  setHaptics: (v: boolean) => void;
  clearHistory: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      hydrated: false,
      favorites: [],
      recent: [],
      sessions: [],
      isPro: false,
      hapticsOn: true,
      toggleFavorite: (id) =>
        set((s) => ({
          favorites: s.favorites.includes(id) ? s.favorites.filter((f) => f !== id) : [id, ...s.favorites],
        })),
      pushRecent: (kind, area) =>
        set((s) => ({
          recent: [{ kind, area, at: Date.now() }, ...s.recent.filter((r) => !(r.kind === kind && r.area === area))].slice(0, 12),
        })),
      addSession: (log) => set((s) => ({ sessions: [log, ...s.sessions].slice(0, 200) })),
      setPro: (isPro) => set({ isPro }),
      setHaptics: (hapticsOn) => set({ hapticsOn }),
      clearHistory: () => set({ recent: [], sessions: [] }),
    }),
    {
      name: 'primer-store-v1',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({
        favorites: s.favorites,
        recent: s.recent,
        sessions: s.sessions,
        isPro: s.isPro,
        hapticsOn: s.hapticsOn,
      }),
      onRehydrateStorage: () => () => {
        useAppStore.setState({ hydrated: true });
      },
    },
  ),
);
