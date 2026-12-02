import { useKeepAwake } from 'expo-keep-awake';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useWindowDimensions, View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BackButton } from '../src/components/BackButton';
import { ExerciseMedia } from '../src/components/ExerciseMedia';
import { Pause, Play, SkipBack, SkipForward } from '../src/components/Icon';
import { PressableScale } from '../src/components/PressableScale';
import { Text } from '../src/components/Text';
import { KINDS } from '../src/data/catalog';
import { usePlaylist } from '../src/hooks/usePlaylist';
import { heavy, success, tap } from '../src/lib/haptics';
import { parseDifficulty, parseKind, parseArea, parseString } from '../src/lib/params';
import { colors, HIT, radius, SCREEN_PADDING } from '../src/theme';

function Segment({ progress, active }: { progress: number; active: boolean }) {
  const reduced = useReducedMotion();
  const w = useSharedValue(progress);
  useEffect(() => {
    w.value = reduced ? progress : withTiming(progress, { duration: 300 });
  }, [progress, reduced, w]);
  const fill = useAnimatedStyle(() => ({ width: `${w.value * 100}%` }));
  return (
    <View style={{ flex: 1, height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.3)', overflow: 'hidden', opacity: active || progress > 0 ? 1 : 0.7 }}>
      <Animated.View style={[{ height: 4, backgroundColor: colors.lime }, fill]} />
    </View>
  );
}

export default function Player() {
  useKeepAwake();
  const p = useLocalSearchParams<{ kind?: string; area?: string; diff?: string; ids?: string }>();
  const kindParam = parseKind(p.kind);
  const areaParam = parseArea(p.area);
  const list = usePlaylist({ kind: kindParam, area: areaParam, diff: parseDifficulty(p.diff), ids: parseString(p.ids) });
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const compact = height < 720;

  const [idx, setIdx] = useState(0);
  const [left, setLeft] = useState(list[0]?.mode === 'time' ? list[0].amount : 0);
  const [reps, setReps] = useState(0);
  const [paused, setPaused] = useState(false);
  const elapsed = useRef(0);
  const completed = useRef<Set<number>>(new Set());
  const finished = useRef(false);

  const ex = list[idx];

  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    const first = list[0];
    router.replace({
      pathname: '/done',
      params: {
        seconds: String(elapsed.current),
        done: String(completed.current.size),
        total: String(list.length),
        kind: first?.kind ?? 'warmup',
        area: kindParam && areaParam ? areaParam : first?.areas[0] ?? 'legs',
        ids: parseString(p.ids) ?? '',
        diff: parseString(p.diff) ?? '',
      },
    });
  }, [list, kindParam, areaParam, p.ids, p.diff]);

  const goTo = useCallback(
    (next: number, markDone: boolean) => {
      if (markDone) completed.current.add(idx);
      if (next >= list.length) {
        success();
        finish();
        return;
      }
      if (next < 0) return;
      const n = list[next];
      setIdx(next);
      setReps(0);
      setLeft(n.mode === 'time' ? n.amount : 0);
    },
    [idx, list, finish],
  );

  // One-second tick while a timed exercise is running. Total time only counts unpaused seconds.
  useEffect(() => {
    if (!ex || paused) return;
    const t = setInterval(() => {
      elapsed.current += 1;
      if (ex.mode === 'time') {
        setLeft((l) => (l > 1 ? l - 1 : 0));
      }
    }, 1000);
    return () => clearInterval(t);
  }, [ex, paused]);

  useEffect(() => {
    if (ex?.mode === 'time' && left === 0 && !paused) {
      success();
      goTo(idx + 1, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left]);

  useEffect(() => {
    if (ex?.mode === 'reps' && reps >= ex.amount) {
      success();
      const t = setTimeout(() => goTo(idx + 1, true), 450);
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reps]);

  if (!ex) return <Redirect href="/train" />;

  const progressOf = (i: number) => {
    if (i < idx) return 1;
    if (i > idx) return 0;
    return ex.mode === 'time' ? 1 - left / ex.amount : reps / ex.amount;
  };

  const big = ex.mode === 'time' ? String(left) : `${reps}`;
  const unit = ex.mode === 'time' ? 'sec left' : `of ${ex.amount} reps${ex.perSide ? ', each side' : ''}`;
  const k = KINDS[ex.kind];

  return (
    <View style={{ flex: 1, backgroundColor: colors.forest }}>
      <ExerciseMedia exercise={ex} playing={!paused} style={{ flex: 1 }} />

      {/* top overlay */}
      <View style={{ position: 'absolute', top: 0, left: 0, right: 0, paddingTop: insets.top + 8, paddingHorizontal: SCREEN_PADDING, gap: 12 }}>
        <View style={{ flexDirection: 'row', gap: 4, backgroundColor: colors.forest, padding: 6, borderRadius: 8 }}>
          {list.map((e, i) => (
            <Segment key={e.id} progress={progressOf(i)} active={i === idx} />
          ))}
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <BackButton close bg={colors.card} onPress={() => router.back()} />
          <View style={{ backgroundColor: colors.forest, paddingHorizontal: 12, height: 32, justifyContent: 'center', borderRadius: radius.chip }}>
            <Text variant="label" color={colors.lime}>{idx + 1} / {list.length}</Text>
          </View>
        </View>
      </View>

      {/* bottom sheet */}
      <View
        style={{
          backgroundColor: colors.cream,
          borderTopLeftRadius: radius.sheet,
          borderTopRightRadius: radius.sheet,
          paddingHorizontal: SCREEN_PADDING,
          paddingTop: compact ? 16 : 24,
          paddingBottom: insets.bottom + 16,
          gap: compact ? 8 : 12,
        }}
      >
        <View>
          <Text variant="label" color={colors.mutedText} style={{ fontSize: 11 }}>{k.title}</Text>
          <Text variant="h1" style={{ fontSize: compact ? 32 : 40, lineHeight: compact ? 31 : 38 }} numberOfLines={2}>{ex.name}</Text>
          <Text variant="body" color={colors.mutedText} numberOfLines={3} style={{ marginTop: 4 }}>{ex.cue}</Text>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <PressableScale
            disabled={ex.mode !== 'reps'}
            haptic={false}
            onPress={() => {
              heavy();
              setReps((r) => Math.min(ex.amount, r + 1));
            }}
            accessibilityLabel={ex.mode === 'reps' ? `Count a rep. ${reps} of ${ex.amount}` : `${left} seconds left`}
            style={{ flexShrink: 1 }}
          >
            <Text variant="numeral" style={{ fontSize: compact ? 88 : 120, lineHeight: compact ? 82 : 112 }}>
              {big}
            </Text>
            <Text variant="label" color={colors.mutedText}>
              {unit}
            </Text>
            {ex.mode === 'reps' ? (
              <Text variant="caption" color={colors.coralText} style={{ marginTop: 2 }}>Tap the number for each rep</Text>
            ) : null}
          </PressableScale>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <PressableScale
              accessibilityLabel="Previous exercise"
              disabled={idx === 0}
              onPress={() => goTo(idx - 1, false)}
              style={{ width: HIT + 4, height: HIT + 4, borderRadius: 26, borderWidth: 1, borderColor: colors.hairline, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' }}
            >
              <SkipBack size={22} color={colors.ink} weight="fill" />
            </PressableScale>
            <PressableScale
              accessibilityLabel={paused ? 'Resume' : 'Pause'}
              onPress={() => setPaused((v) => !v)}
              style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: colors.lime, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: colors.ink }}
            >
              {paused ? <Play size={32} color={colors.ink} weight="fill" /> : <Pause size={32} color={colors.ink} weight="fill" />}
            </PressableScale>
            <PressableScale
              accessibilityLabel="Skip exercise"
              onPress={() => {
                tap();
                goTo(idx + 1, false);
              }}
              style={{ width: HIT + 4, height: HIT + 4, borderRadius: 26, borderWidth: 1, borderColor: colors.hairline, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' }}
            >
              <SkipForward size={22} color={colors.ink} weight="fill" />
            </PressableScale>
          </View>
        </View>

        <View style={{ backgroundColor: colors.card, borderRadius: radius.card, borderWidth: 1, borderColor: colors.hairline, borderLeftWidth: 4, borderLeftColor: colors.coral, padding: 12, gap: 2 }}>
          <Text variant="label" color={colors.coralText} style={{ fontSize: 11 }}>Common mistake</Text>
          <Text variant="body">{ex.mistake}</Text>
        </View>
      </View>
    </View>
  );
}
