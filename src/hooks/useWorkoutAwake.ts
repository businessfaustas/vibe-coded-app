import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { useEffect } from 'react';
import { Platform } from 'react-native';

const TAG = 'workout';

/** Keeps the screen on during a workout. Native only: the web wake-lock API throws if released early. */
export function useWorkoutAwake() {
  useEffect(() => {
    if (Platform.OS === 'web') return;
    void activateKeepAwakeAsync(TAG).catch(() => {});
    return () => {
      try {
        void deactivateKeepAwake(TAG);
      } catch {
        // ignore
      }
    };
  }, []);
}
