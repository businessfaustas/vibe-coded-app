import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';
import { useAppStore } from '../store/useAppStore';

const enabled = () => Platform.OS !== 'web' && useAppStore.getState().hapticsOn;

export const tap = () => {
  if (enabled()) void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
};
export const select = () => {
  if (enabled()) void Haptics.selectionAsync();
};
export const success = () => {
  if (enabled()) void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
};
export const heavy = () => {
  if (enabled()) void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
};
