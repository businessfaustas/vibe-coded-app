import { router } from 'expo-router';
import { View } from 'react-native';
import Animated, { FadeInDown, useReducedMotion } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ColorTile } from '../../src/components/ColorTile';
import { CourtLines } from '../../src/components/CourtLines';
import { Disc } from '../../src/components/Disc';
import { MoveOfTheDay, ProgressCard, RecentWorkouts, WeekChart } from '../../src/components/HomeSections';
import { Barbell, FlowerLotus, GearSix, House, PersonSimpleRun } from '../../src/components/Icon';
import { Logo } from '../../src/components/Logo';
import { NextMoveGrid } from '../../src/components/NextMoveGrid';
import { PressableScale } from '../../src/components/PressableScale';
import { QuickStart } from '../../src/components/QuickStart';
import { Screen } from '../../src/components/Screen';
import { SectionLabel } from '../../src/components/SectionLabel';
import { Text } from '../../src/components/Text';
import { WeekStrip } from '../../src/components/WeekStrip';
import { APP_NAME, TAGLINE } from '../../src/constants';
import { countFor, DEFAULT_CONFIG, KIND_ORDER, KINDS } from '../../src/data/catalog';
import { coachLineOfTheDay, WHY_PRIME } from '../../src/data/coach';
import type { Kind } from '../../src/data/types';
import { openCategory, startNow } from '../../src/lib/nav';
import { useAppStore } from '../../src/store/useAppStore';
import { colors, HIT, radius, SCREEN_PADDING } from '../../src/theme';

const ICON: Record<Kind, typeof House> = { home: House, gym: Barbell, warmup: PersonSimpleRun, yoga: FlowerLotus };

export default function Home() {
  const insets = useSafeAreaInsets();
  const reduced = useReducedMotion();
  const last = useAppStore((s) => s.last);
  const isPro = useAppStore((s) => s.isPro);
  const sessions = useAppStore((s) => s.sessions);
  const coach = coachLineOfTheDay();
  const enter = (i: number) => (reduced ? undefined : FadeInDown.delay(i * 60).duration(320));

  const tile = (k: Kind, height: number) => {
    const Icon = ICON[k];
    return (
      <ColorTile
        key={k}
        title={KINDS[k].tile}
        meta={`${countFor(k)} exercises`}
        color={KINDS[k].color}
        onColor={KINDS[k].onColor}
        icon={<Icon size={28} color={KINDS[k].onColor} weight="fill" />}
        locked={KINDS[k].pro && !isPro}
        height={height}
        onPress={() => openCategory(k)}
      />
    );
  };

  return (
    <Screen tabBar bleedTop padded={false}>
      {/* HERO */}
      <View
        style={{
          backgroundColor: colors.forest,
          paddingTop: insets.top + 8,
          paddingHorizontal: SCREEN_PADDING,
          paddingBottom: 36,
          borderBottomLeftRadius: radius.sheet,
          borderBottomRightRadius: radius.sheet,
          overflow: 'hidden',
        }}
      >
        <CourtLines />
        <Disc size={236} color={colors.lime} style={{ right: -118, top: insets.top + 96 }} />
        <View style={{ position: 'absolute', right: 14, top: insets.top + 136, alignItems: 'flex-start' }} pointerEvents="none">
          <Text variant="numeral" color={colors.ink} style={{ fontSize: 88, lineHeight: 80 }}>3</Text>
          <Text variant="label" color={colors.ink} style={{ marginTop: -2 }}>Taps</Text>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Logo />
          <PressableScale
            accessibilityLabel="Settings"
            onPress={() => router.navigate('/profile')}
            style={{ width: HIT, height: HIT, borderRadius: HIT / 2, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.1)' }}
          >
            <GearSix size={22} color={colors.white} />
          </PressableScale>
        </View>

        <Animated.View entering={enter(0)} style={{ marginTop: 36 }}>
          <Text variant="hero" color={colors.white} style={{ fontSize: 56, lineHeight: 52 }}>
            Ready to{'\n'}
            <Text variant="hero" color={colors.lime} style={{ fontSize: 56, lineHeight: 52 }}>Move</Text>?
          </Text>
          <Text variant="bodyL" color={colors.onDarkMuted} style={{ marginTop: 16, maxWidth: 220 }}>{TAGLINE}</Text>
        </Animated.View>
      </View>

      <View style={{ paddingHorizontal: SCREEN_PADDING }}>
        {/* QUICK START */}
        <Animated.View entering={enter(1)} style={{ marginTop: 16 }}>
          <SectionLabel title={last ? 'Pick up where you left off' : 'Start in 10 seconds'} />
          <QuickStart config={last ?? DEFAULT_CONFIG} label={last ? 'Continue' : 'Quick start'} onPress={() => startNow(last ?? DEFAULT_CONFIG)} />
        </Animated.View>

        {/* FOUR CHOICES */}
        <Animated.View entering={enter(2)} style={{ marginTop: 16 }}>
          <SectionLabel title="Or pick your move" />
          <View style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-start' }}>
            <View style={{ flex: 1, gap: 8 }}>
              {tile(KIND_ORDER[0], 168)}
              {tile(KIND_ORDER[2], 148)}
            </View>
            <View style={{ flex: 1, gap: 8, marginTop: 20 }}>
              {tile(KIND_ORDER[1], 148)}
              {tile(KIND_ORDER[3], 168)}
            </View>
          </View>
        </Animated.View>

        {/* COACH */}
        <Animated.View entering={enter(3)} style={{ marginTop: 16, backgroundColor: colors.cobalt, borderRadius: radius.card, padding: 20, overflow: 'hidden' }}>
          <Disc size={120} color={colors.coral} style={{ right: -40, bottom: -40 }} />
          <Text variant="label" color={colors.lime}>Coach says</Text>
          <Text variant="h1" color={colors.white} style={{ fontSize: 30, lineHeight: 30, marginTop: 8, paddingRight: 72 }}>{coach}</Text>
        </Animated.View>

        {/* READY-MADE */}
        <View style={{ marginTop: 16 }}>
          <SectionLabel title="Find your next move" action="View all" onAction={() => router.navigate('/train')} />
          <NextMoveGrid isPro={isPro} />
        </View>

        {/* PROGRESS */}
        <View style={{ marginTop: 16 }}>
          <SectionLabel title="Today's progress" action="Stats" onAction={() => router.navigate('/profile')} />
          <ProgressCard sessions={sessions} />
        </View>
        <View style={{ marginTop: 8 }}>
          <WeekStrip sessions={sessions} />
        </View>

        <View style={{ marginTop: 16 }}>
          <SectionLabel title="Last 7 days" />
          <WeekChart sessions={sessions} />
        </View>

        <View style={{ marginTop: 16 }}>
          <SectionLabel title="Move of the day" />
          <MoveOfTheDay />
        </View>

        <View style={{ marginTop: 16 }}>
          <SectionLabel title="Recent workouts" action="View all" onAction={() => router.navigate('/saved')} />
          <RecentWorkouts sessions={sessions} />
        </View>

        <View style={{ marginTop: 16 }}>
          <SectionLabel title={`How ${APP_NAME} works`} />
          {WHY_PRIME.map((w, i) => (
            <View key={w.title} style={{ flexDirection: 'row', gap: 16, paddingVertical: 16, borderTopWidth: 1, borderTopColor: colors.hairline }}>
              <Text variant="hero" color={colors.coralText} style={{ fontSize: 40, lineHeight: 38, width: 44 }}>{i + 1}</Text>
              <View style={{ flex: 1 }}>
                <Text variant="h2" style={{ fontSize: 24, lineHeight: 24 }}>{w.title}</Text>
                <Text variant="body" color={colors.mutedText} style={{ marginTop: 4 }}>{w.body}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </Screen>
  );
}
