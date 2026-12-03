import * as Speech from 'expo-speech';
import { useAppStore } from '../store/useAppStore';

let bestVoice: string | undefined;
let voiceLookup: Promise<void> | undefined;

// Higher = more natural. Neural/online and "enhanced" voices sound far less robotic than the default.
const PREFERRED: [RegExp, number][] = [
  [/natural|neural|online/i, 50],
  [/premium|enhanced/i, 40],
  [/google us english/i, 35],
  [/aria|jenny|guy|ava|allison|evan|samantha|nicky|zoe|serena/i, 25],
  [/daniel|alex|karen/i, 12],
];
const AVOID = /compact|espeak|fred|junior|albert|bad news|bells|boing|bubbles|cellos|deranged|good news|hysterical|organ|trinoids|whisper|zarvox|superstar/i;

function findBestVoice(): Promise<void> {
  voiceLookup ??= (async () => {
    try {
      // Browsers fill the voice list lazily, so retry briefly.
      for (let i = 0; i < 5; i++) {
        const voices = (await Speech.getAvailableVoicesAsync()).filter((v) => /^en[-_]US/i.test(v.language));
        if (voices.length) {
          let best = -1;
          for (const v of voices) {
            if (AVOID.test(v.name)) continue;
            let score = v.quality === 'Enhanced' ? 40 : 0;
            for (const [re, pts] of PREFERRED) if (re.test(v.name)) score += pts;
            if (score > best) {
              best = score;
              bestVoice = v.identifier;
            }
          }
          return;
        }
        await new Promise((r) => setTimeout(r, 400));
      }
    } catch {
      // keep the system default
    }
  })();
  return voiceLookup;
}

/** Call once at startup so the first cue already uses the best voice. */
export function warmVoice() {
  void findBestVoice();
}

/** Speak a coaching line. Interrupts whatever is playing so cues never queue up. */
export function say(text: string) {
  if (!useAppStore.getState().coachVoice) return;
  try {
    Speech.stop();
    Speech.speak(text, { language: 'en-US', voice: bestVoice, rate: 0.96, pitch: 1.0 });
    if (!bestVoice) void findBestVoice();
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
