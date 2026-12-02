import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '../src/components/Button';
import { CourtLines } from '../src/components/CourtLines';
import { Disc } from '../src/components/Disc';
import { ArrowCounterClockwise, House } from '../src/components/Icon';
import { Text } from '../src/components/Text';
import { success } from '../src/lib/haptics';
import { parseArea, parseKind, parseString } from '../src/lib/params';
import { useAppStore } from '../src/store/useAppStore';
import { colors, radius, SCREEN_PADDING } from '../src/theme';

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export default function Done() {
  const p = useLocalSearchParams<Record<string, string>>();
  const insets = useSafeAreaInsets();
  const addSession = useAppStore((s) => s.addSession);
  const seconds = Number(parseString(p.seconds) ?? 0) || 0;
  const done = Number(parseString(p.done) ?? 0) || 0;
  const total = Number(parseString(p.total) ?? 0) || 0;
  const kind = parseKind(p.kind) ?? 'warmup';
  const area = parseArea(p.area) ?? 'legs';
  const logged = useRef(false);

  useEffect(() => {
    if (logged.current) return;
    logged.current = true;
    success();
    if (done > 0) addSession({ at: Date.now(), seconds, completed: done, kind, area });
  }, [addSession, area, done, kind, seconds]);

  const goHome = () => {
    if (router.canDismiss()) router.dismissAll();
    router.replace('/');
  };

  const repeat = () => {
    const ids = parseString(p.ids);
    const diff = parseString(p.diff);
    router.replace({ pathname: '/player', params: ids ? { ids } : { kind, area, diff: diff ?? '' } });
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.forest, paddingTop: insets.top + 24, paddingBottom: insets.bottom + 16, paddingHorizontal: SCREEN_PADDING, overflow: 'hidden' }}>
      <CourtLines />
      <Disc size={260} color={colors.lime} style={{ right: -130, top: 40 }} />

      <View style={{ marginTop: 48 }}>
        <Text variant="hero" color={colors.white} style={{ fontSize: 64, lineHeight: 60 }}>
          Primed.
        </Text>
        <Text variant="hero" color={colors.lime} style={{ fontSize: 64, lineHeight: 60 }}>
          Go lift.
        </Text>
      </View>

      <View style={{ flexDirection: 'row', gap: 12, marginTop: 40 }}>
        <View style={{ flex: 3, backgroundColor: colors.card, borderRadius: radius.card, padding: 16 }}>
          <Text variant="label" color={colors.mutedText}>Time</Text>
          <Text variant="hero" style={{ fontSize: 56, lineHeight: 54, marginTop: 8 }}>{mmss(seconds)}</Text>
        </View>
        <View style={{ flex: 2, backgroundColor: colors.cobalt, borderRadius: radius.card, padding: 16 }}>
          <Text variant="label" color={colors.onDarkMuted}>Moves</Text>
          <Text variant="hero" color={colors.white} style={{ fontSize: 56, lineHeight: 54, marginTop: 8 }}>
            {done}<Text variant="h2" color={colors.onDarkMuted}>/{total}</Text>
          </Text>
        </View>
      </View>
      {done === 0 ? (
        <Text variant="body" color={colors.onDarkMuted} style={{ marginTop: 16 }}>
          You skipped everything, so this one isn&apos;t saved. Run it again when you&apos;re ready.
        </Text>
      ) : null}

      <View style={{ flex: 1 }} />
      <View style={{ gap: 12 }}>
        <Button label="Repeat" onPress={repeat} icon={<ArrowCounterClockwise size={24} color={colors.ink} weight="bold" />} />
        <Button label="Home" variant="ghost" onPress={goHome} icon={<House size={24} color={colors.white} />} />
      </View>
    </View>
  );
}
