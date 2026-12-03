import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useWorkoutAwake } from '../src/hooks/useWorkoutAwake';
import { BackButton } from '../src/components/BackButton';
import { ExerciseMedia } from '../src/components/ExerciseMedia';
import { Pause, Play, SkipBack, SkipForward, SpeakerHigh, SpeakerSlash } from '../src/components/Icon';
import { MusicPlayer } from '../src/components/MusicPlayer';
import { PressableScale } from '../src/components/PressableScale';
import { Text } from '../src/components/Text';
import { getExercise } from '../src/data/catalog';
import { buildSession, singleSession, type Session } from '../src/data/session';
import { heavy, success, tap } from '../src/lib/haptics';
import { parseConfig, parseString } from '../src/lib/params';
import { MOTIVATION, pick, say, stopSpeaking, warmVoice } from '../src/lib/voice';
import { useAppStore } from '../src/store/useAppStore';
import { colors, HIT, radius, SCREEN_PADDING } from '../src/theme';

type Phase = 'ready' | 'work' | 'rest';
const READY_SECONDS = 5;

export default function Player() {
  useWorkoutAwake();
  const p = useLocalSearchParams<{ kind?: string; focus?: string; level?: string; min?: string; ids?: string }>();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const compact = height < 720;
  const coachVoice = useAppStore((s) => s.coachVoice);
  const setCoachVoice = useAppStore((s) => s.setCoachVoice);

  const session: Session | null = useMemo(() => {
    const id = parseString(p.ids);
    if (id) {
      const e = getExercise(id);
      return e ? singleSession(e) : null;
    }
    return buildSession(parseConfig(p));
  }, [p.ids, p.kind, p.focus, p.level, p.min]); // eslint-disable-line react-hooks/exhaustive-deps

  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>('ready');
  const [left, setLeft] = useState(READY_SECONDS);
  const [paused, setPaused] = useState(false);
  const elapsed = useRef(0);
  const completed = useRef(new Set<number>());
  const finished = useRef(false);

  const slots = session?.slots ?? [];
  const n = slots.length;
  const slot = slots[idx];

  const finish = useCallback(() => {
    if (finished.current || !session) return;
    finished.current = true;
    success();
    say('Workout complete. Great work.');
    const c = session.config;
    router.replace({
      pathname: '/done',
      params: {
        seconds: String(elapsed.current),
        done: String(completed.current.size),
        total: String(n),
        kind: c.kind,
        focus: c.focus,
        level: c.level,
        min: String(c.minutes),
        ids: parseString(p.ids) ?? '',
      },
    });
  }, [session, n, p.ids]);

  const enterWork = useCallback(
    (i: number) => {
      if (i >= n) return finish();
      heavy();
      setIdx(i);
      setPhase('work');
      setLeft(slots[i].work);
    },
    [n, slots, finish],
  );

  const advance = useCallback(() => {
    if (phase === 'ready') return enterWork(0);
    if (phase === 'work') {
      completed.current.add(idx);
      if (idx >= n - 1) return finish();
      if (slot.rest > 0) {
        tap();
        setPhase('rest');
        setLeft(slot.rest);
        return;
      }
      return enterWork(idx + 1);
    }
    return enterWork(idx + 1);
  }, [phase, idx, n, slot, enterWork, finish]);

  // One-second tick. Elapsed time only counts work and rest, and only while unpaused.
  useEffect(() => {
    warmVoice();
  }, []);

  useEffect(() => {
    if (!session || paused) return;
    const t = setInterval(() => {
      if (phase !== 'ready') elapsed.current += 1;
      setLeft((l) => (l > 0 ? l - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, [session, paused, phase]);

  useEffect(() => {
    if (left === 0 && !paused) advance();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left]);

  // Coach cues on phase changes.
  useEffect(() => {
    if (!slot || paused) return;
    if (phase === 'ready') {
      say(`Get ready. First up, ${slot.exercise.name}.`);
    } else if (phase === 'work') {
      const e = slot.exercise;
      const prefix = idx === 0 ? 'Go. ' : n > 1 && idx === n - 1 ? 'Last one. Give it everything. ' : n >= 6 && idx === Math.floor(n / 2) ? `Halfway there. ${pick(MOTIVATION, idx)} ` : '';
      say(`${prefix}${e.name}. ${e.cue}`);
    } else {
      const next = slots[idx + 1];
      if (next) say(`Rest. Next up, ${next.exercise.name}.`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, idx]);

  // Mid-exercise callouts.
  useEffect(() => {
    if (!slot || phase !== 'work' || paused) return;
    if (slot.exercise.perSide && left === Math.floor(slot.work / 2)) say('Switch sides.');
    else if (left === 10 && slot.work >= 30) say('Ten seconds.');
  }, [left]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => stopSpeaking(), []);

  if (!session || !slot) return <Redirect href="/train" />;

  const jump = (i: number) => {
    if (i < 0) return;
    if (i >= n) return finish();
    enterWork(i);
  };

  const overall = (idx + (phase === 'work' ? 1 - left / slot.work : phase === 'rest' ? 1 : 0)) / n;
  const next = slots[idx + 1];
  const e = slot.exercise;
  const label = phase === 'ready' ? 'Get ready' : phase === 'work' ? 'Work' : 'Rest';
  const labelColor = phase === 'work' ? colors.forest : phase === 'rest' ? colors.coralText : colors.mutedText;

  return (
    <View style={{ flex: 1, backgroundColor: colors.forest }}>
      <MusicPlayer playing={!paused} />
      <ExerciseMedia exercise={e} playing={!paused && phase === 'work'} style={{ flex: 1 }} />

      <View style={{ position: 'absolute', top: 0, left: 0, right: 0, paddingTop: insets.top + 8, paddingHorizontal: SCREEN_PADDING, gap: 12 }}>
        <View style={{ backgroundColor: colors.forest, padding: 6, borderRadius: 8 }}>
          <View style={{ height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.3)', overflow: 'hidden' }}>
            <View style={{ height: 4, width: `${Math.min(100, overall * 100)}%`, backgroundColor: colors.lime }} />
          </View>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <BackButton close bg={colors.card} onPress={() => router.back()} />
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <PressableScale
              accessibilityLabel={coachVoice ? 'Mute coach voice' : 'Unmute coach voice'}
              onPress={() => {
                if (coachVoice) stopSpeaking();
                setCoachVoice(!coachVoice);
              }}
              style={{ width: HIT, height: HIT, borderRadius: HIT / 2, backgroundColor: colors.forest, alignItems: 'center', justifyContent: 'center' }}
            >
              {coachVoice ? <SpeakerHigh size={20} color={colors.lime} weight="fill" /> : <SpeakerSlash size={20} color={colors.onDarkMuted} weight="fill" />}
            </PressableScale>
            <View style={{ backgroundColor: colors.forest, paddingHorizontal: 12, height: 32, justifyContent: 'center', borderRadius: radius.chip }}>
              <Text variant="label" color={colors.lime}>{idx + 1} / {n}</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={{ backgroundColor: colors.cream, borderTopLeftRadius: radius.sheet, borderTopRightRadius: radius.sheet, paddingHorizontal: SCREEN_PADDING, paddingTop: compact ? 16 : 24, paddingBottom: insets.bottom + 16, gap: compact ? 8 : 12 }}>
        <View>
          <Text variant="label" color={labelColor} style={{ fontSize: 11 }}>{label}</Text>
          <Text variant="h1" style={{ fontSize: compact ? 32 : 40, lineHeight: compact ? 31 : 38 }} numberOfLines={2}>
            {phase === 'rest' && next ? next.exercise.name : e.name}
          </Text>
          <Text variant="body" color={colors.mutedText} numberOfLines={3} style={{ marginTop: 4 }}>
            {phase === 'rest' ? 'Next up. Breathe and shake it out.' : phase === 'ready' ? 'Find your space. We start in a moment.' : e.cue}
          </Text>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ flexShrink: 1 }}>
            <Text variant="numeral" style={{ fontSize: compact ? 88 : 120, lineHeight: compact ? 82 : 112 }}>{left}</Text>
            <Text variant="label" color={colors.mutedText}>sec {phase === 'work' ? 'left' : phase === 'rest' ? 'rest' : 'to start'}</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <PressableScale accessibilityLabel="Previous exercise" disabled={idx === 0} onPress={() => jump(idx - 1)} style={{ width: HIT + 4, height: HIT + 4, borderRadius: 26, borderWidth: 1, borderColor: colors.hairline, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' }}>
              <SkipBack size={22} color={colors.ink} weight="fill" />
            </PressableScale>
            <PressableScale
              accessibilityLabel={paused ? 'Resume' : 'Pause'}
              onPress={() => {
                if (!paused) stopSpeaking();
                setPaused((v) => !v);
              }}
              style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: colors.lime, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: colors.ink }}
            >
              {paused ? <Play size={32} color={colors.ink} weight="fill" /> : <Pause size={32} color={colors.ink} weight="fill" />}
            </PressableScale>
            <PressableScale accessibilityLabel="Skip exercise" onPress={() => { tap(); jump(idx + 1); }} style={{ width: HIT + 4, height: HIT + 4, borderRadius: 26, borderWidth: 1, borderColor: colors.hairline, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' }}>
              <SkipForward size={22} color={colors.ink} weight="fill" />
            </PressableScale>
          </View>
        </View>

        <View style={{ backgroundColor: colors.card, borderRadius: radius.card, borderWidth: 1, borderColor: colors.hairline, borderLeftWidth: 4, borderLeftColor: colors.coral, padding: 12, gap: 2 }}>
          <Text variant="label" color={colors.coralText} style={{ fontSize: 11 }}>Common mistake</Text>
          <Text variant="body">{phase === 'rest' && next ? next.exercise.mistake : e.mistake}</Text>
        </View>
      </View>
    </View>
  );
}
