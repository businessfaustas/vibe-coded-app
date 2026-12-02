import { router } from 'expo-router';
import { View } from 'react-native';
import { ArrowRight, Lock } from '../../src/components/Icon';
import { CourtLines } from '../../src/components/CourtLines';
import { Disc } from '../../src/components/Disc';
import { HighlightWord } from '../../src/components/HighlightWord';
import { PressableScale } from '../../src/components/PressableScale';
import { Screen } from '../../src/components/Screen';
import { Text } from '../../src/components/Text';
import { countFor, KIND_ORDER, KINDS } from '../../src/data/catalog';
import type { Kind } from '../../src/data/types';
import { useAppStore } from '../../src/store/useAppStore';
import { colors, radius } from '../../src/theme';

const HEIGHT: Record<Kind, number> = { warmup: 232, home: 168, cooldown: 136 };
const DISC: Record<Kind, string> = { warmup: colors.forest, home: colors.lime, cooldown: colors.forest };
const DISC_TEXT: Record<Kind, string> = { warmup: colors.lime, home: colors.ink, cooldown: colors.lime };
const DAYS = ['Leg', 'Push', 'Pull', 'Run'];

export default function Train() {
  const isPro = useAppStore((s) => s.isPro);

  return (
    <Screen tabBar>
      <Text variant="label" color={colors.mutedText}>Tap 1 of 3</Text>
      <View style={{ marginTop: 8, marginBottom: 24 }}>
        <Text variant="hero">What&apos;s</Text>
        <HighlightWord>Next?</HighlightWord>
      </View>

      <View style={{ gap: 12 }}>
        {KIND_ORDER.map((k) => {
          const info = KINDS[k];
          const locked = info.pro && !isPro;
          return (
            <PressableScale
              key={k}
              accessibilityLabel={`${info.title}. ${info.blurb}${locked ? ' Pro.' : ''}`}
              onPress={() => (locked ? router.push('/paywall') : router.push({ pathname: '/area', params: { kind: k } }))}
              style={{
                height: HEIGHT[k],
                borderRadius: radius.card,
                backgroundColor: info.color,
                overflow: 'hidden',
                padding: 16,
                justifyContent: 'space-between',
                marginRight: k === 'cooldown' ? 32 : 0,
                marginLeft: k === 'home' ? 32 : 0,
              }}
            >
              {k === 'warmup' ? <CourtLines stroke="rgba(20,32,26,0.12)" /> : null}
              <Disc size={150} color={DISC[k]} style={{ right: -52, bottom: -52 }} />
              <Text
                variant="h2"
                color={DISC_TEXT[k]}
                style={{ position: 'absolute', right: 14, bottom: 10, fontSize: 40, lineHeight: 38 }}
              >
                {countFor(k)}
              </Text>

              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Text variant="label" color={info.onColor} style={{ opacity: 0.8 }}>
                  {k === 'warmup' ? 'Before you lift or run' : k === 'home' ? 'No gym needed' : 'After you finish'}
                </Text>
                {locked ? <Lock size={14} color={info.onColor} weight="bold" /> : null}
              </View>

              <View style={{ gap: 8, paddingRight: 84 }}>
                <Text variant="h1" color={info.onColor} style={{ fontSize: k === 'warmup' ? 52 : 40, lineHeight: k === 'warmup' ? 50 : 38 }}>
                  {info.title}
                </Text>
                {k === 'warmup' ? (
                  <Text variant="body" color={info.onColor}>
                    {DAYS.join(' · ')} days. Pick the body part next.
                  </Text>
                ) : (
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <Text variant="bodyStrong" color={info.onColor}>{info.blurb}</Text>
                    <ArrowRight size={16} color={info.onColor} weight="bold" />
                  </View>
                )}
              </View>
            </PressableScale>
          );
        })}
      </View>
    </Screen>
  );
}
