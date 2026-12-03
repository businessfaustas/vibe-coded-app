import * as Speech from 'expo-speech';
import { useAppStore } from '../store/useAppStore';

/** Speak a coaching line. Interrupts whatever is playing so cues never queue up. */
export function say(text: string) {
  if (!useAppStore.getState().coachVoice) return;
  try {
    Speech.stop();
    Speech.speak(text, { language: 'en-US', rate: 1.0, pitch: 1.0 });
  } catch {
    // Speech is best-effort. The visual UI carries everything.
  }
}

export function stopSpeaking() {
  try {
    Speech.stop();
  } catch {
    // ignore
  }
}

export const MOTIVATION = [
  'Keep good form and stay focused.',
  'Breathe. You have got this.',
  'Every second counts.',
  'Strong and steady.',
  'Nobody ever regretted a workout.',
  'Stay with it. You are doing great.',
  'Smooth is fast. Keep it controlled.',
  'This is the part that makes the difference.',
];

export const pick = <T,>(list: T[], seed: number) => list[Math.abs(seed) % list.length];
