import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, useReducedMotion } from 'react-native-reanimated';
import { ColorTile } from '../../src/components/ColorTile';
import { ContinueCard } from '../../src/components/ContinueCard';
import { CourtLines } from '../../src/components/CourtLines';
import { Disc } from '../../src/components/Disc';
import { FeaturedCard } from '../../src/components/FeaturedCard';
import { Barbell, Flame, GearSix, Wind } from '../../src/components/Icon';
import { Logo } from '../../src/components/Logo';
import { PressableScale } from '../../src/components/PressableScale';
import { Screen } from '../../src/components/Screen';
import { SectionLabel } from '../../src/components/SectionLabel';
import { Text } from '../../src/components/Text';
import { WeekStrip } from '../../src/components/WeekStrip';
import { coachLineOfTheDay, WHY_PRIME } from '../../src/data/coach';
import { Chip } from '../../src/components/Chip';
import { NextMoveGrid } from '../../src/components/NextMoveGrid';
import { MoveOfTheDay, ProgressCard, RecentWorkouts, WeekChart } from '../../src/components/HomeSections';
import { countFor, FEATURED, KIND_ORDER, KINDS } from '../../src/data/catalog';
import type { Area, Kind } from '../../src/data/types';
import { useAppStore } from '../../src/store/useAppStore';
import { colors, HIT, radius, SCREEN_PADDING } from '../../src/theme';

const DAYS: { label: string; area: Area }[] = [
  { label: 'Leg day', area: 'legs' },
  { label: 'Push day', area: 'chest' },
  { label: 'Pull day', area: 'back' },
  { label: 'Run', area: 'legs' },
  { label: 'Core', area: 'core' },
];

const TILE_ICON: Record<Kind, typeof Flame> = { warmup: Flame, home: Barbell, cooldown: Wind };
const TILE_TITLE: Record<Kind, string> = { warmup: 'Warm\nup', home: 'Home\nworkout', cooldown: 'Cool\ndown' };

export default function Home() {
  const insets = useSafeAreaInsets();
  const reduced = useReducedMotion();
  const recent = useAppStore((s) => s.recent[0]);
  const isPro = useAppStore((s) => s.isPro);
  const sessions = useAppStore((s) => s.sessions);
  const coach = coachLineOfTheDay();

  const enter = (i: number) => (reduced ? undefined : FadeInDown.delay(i * 60).duration(320));

  const openKind = (kind: Kind) => {
    if (KINDS[kind].pro && !isPro) router.push('/paywall');
    else router.push({ pathname: '/area', params: { kind } });
  };

  return (
    <Screen tabBar bleedTop padded={false}>
      {/* HERO */}
      <View
        style={{
          backgroundColor: colors.forest,
          paddingTop: insets.top + 8,
          paddingHorizontal: SCREEN_PADDING,
          paddingBottom: 40,
          borderBottomLeftRadius: radius.sheet,
          borderBottomRightRadius: radius.sheet,
          overflow: 'hidden',
        }}
      >
        <CourtLines />
        <Disc size={236} color={colors.lime} style={{ right: -118, top: insets.top + 96 }} />
        <View style={{ position: 'absolute', right: 14, top: insets.top + 136, alignItems: 'flex-start' }} pointerEvents="none">
          <Text variant="numeral" color={colors.ink} style={{ fontSize: 88, lineHeight: 80 }}>
            3
          </Text>
          <Text variant="label" color={colors.ink} style={{ marginTop: -2 }}>
            Taps
          </Text>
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

        <Animated.View entering={enter(0)} style={{ marginTop: 40 }}>
          <Text variant="hero" color={colors.white} style={{ fontSize: 56, lineHeight: 52 }}>
            Ready to{'\n'}
            <Text variant="hero" color={colors.lime} style={{ fontSize: 56, lineHeight: 52 }}>
              Move
            </Text>
            ?
          </Text>
          <Text variant="bodyL" color={colors.onDarkMuted} style={{ marginTop: 16, maxWidth: 220 }}>
            Pick it. Prime it. Then lift.
          </Text>
        </Animated.View>
      </View>

      <View style={{ paddingHorizontal: SCREEN_PADDING }}>
        {/* COACH */}
        <Animated.View entering={enter(1)} style={{ marginTop: 16, backgroundColor: colors.cobalt, borderRadius: radius.card, padding: 20, overflow: 'hidden' }}>
          <Disc size={120} color={colors.coral} style={{ right: -40, bottom: -40 }} />
          <Text variant="label" color={colors.lime}>Coach says</Text>
          <Text variant="h1" color={colors.white} style={{ fontSize: 30, lineHeight: 30, marginTop: 8, paddingRight: 72 }}>
            {coach}
          </Text>
        </Animated.View>

        {/* CONTINUE */}
        <Animated.View entering={enter(1)} style={{ marginTop: 16 }}>
          <SectionLabel title="Continue" action="View all" onAction={() => router.navigate('/saved')} />
          {recent ? (
            <ContinueCard
              kind={recent.kind}
              area={recent.area}
              onPress={() => router.push({ pathname: '/routine', params: { kind: recent.kind, area: recent.area } })}
            />
          ) : (
            <PressableScale
              onPress={() => openKind('warmup')}
              style={{ borderRadius: radius.card, borderWidth: 1, borderColor: colors.hairline, backgroundColor: colors.card, padding: 16, gap: 4 }}
            >
              <Text variant="h2">Nothing yet</Text>
              <Text variant="body" color={colors.mutedText}>
                Your last routine shows up here.
              </Text>
            </PressableScale>
          )}
        </Animated.View>

        {/* TILES */}
        <Animated.View entering={enter(2)} style={{ marginTop: 16 }}>
          <SectionLabel title="Start here" />
          <View style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-start' }}>
            {KIND_ORDER.map((k, i) => {
              const Icon = TILE_ICON[k];
              return (
                <ColorTile
                  key={k}
                  title={TILE_TITLE[k]}
                  meta={`${countFor(k)} moves`}
                  color={KINDS[k].color}
                  onColor={KINDS[k].onColor}
                  icon={<Icon size={26} color={KINDS[k].onColor} weight="fill" />}
                  locked={KINDS[k].pro && !isPro}
                  height={i === 1 ? 152 : 136}
                  onPress={() => openKind(k)}
                />
              );
            })}
          </View>
        </Animated.View>

        {/* TRAINING TODAY */}
        <Animated.View entering={enter(3)} style={{ marginTop: 16 }}>
          <SectionLabel title="Training today?" />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingRight: SCREEN_PADDING }} style={{ marginHorizontal: -SCREEN_PADDING, paddingLeft: SCREEN_PADDING }}>
            {DAYS.map((d) => (
              <Chip key={d.label} label={d.label} active={false} onPress={() => router.push({ pathname: '/routine', params: { kind: 'warmup', area: d.area } })} />
            ))}
          </ScrollView>
        </Animated.View>

        {/* FIND YOUR NEXT MOVE */}
        <View style={{ marginTop: 16 }}>
          <SectionLabel title="Find your next move" action="View all" onAction={() => router.navigate('/train')} />
          <NextMoveGrid isPro={isPro} />
        </View>

        {/* FEATURED */}
        <Animated.View entering={enter(3)} style={{ marginTop: 16 }}>
          <SectionLabel title="Featured" action="View all" onAction={() => router.navigate('/train')} />
          <FeaturedCard
            kind={FEATURED.kind}
            area={FEATURED.area}
            title={FEATURED.title}
            onPress={() => router.push({ pathname: '/routine', params: { kind: FEATURED.kind, area: FEATURED.area } })}
          />
        </Animated.View>

        {/* PROGRESS */}
        <View style={{ marginTop: 16 }}>
          <SectionLabel title="Today's progress" action="Stats" onAction={() => router.navigate('/profile')} />
          <ProgressCard sessions={sessions} />
        </View>
        <View style={{ marginTop: 8 }}>
          <WeekStrip sessions={sessions} />
        </View>

        {/* LAST 7 DAYS */}
        <View style={{ marginTop: 16 }}>
          <SectionLabel title="Last 7 days" />
          <WeekChart sessions={sessions} />
        </View>

        {/* MOVE OF THE DAY */}
        <View style={{ marginTop: 16 }}>
          <SectionLabel title="Move of the day" />
          <MoveOfTheDay />
        </View>

        {/* RECENT */}
        <View style={{ marginTop: 16 }}>
          <SectionLabel title="Recent workouts" action="View all" onAction={() => router.navigate('/saved')} />
          <RecentWorkouts sessions={sessions} />
        </View>

        {/* WHY PRIME */}
        <View style={{ marginTop: 16 }}>
          <SectionLabel title="Why prime first" />
          <View style={{ gap: 0 }}>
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
      </View>
    </Screen>
  );
}
