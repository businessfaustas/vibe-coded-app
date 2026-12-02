import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { BackButton } from '../src/components/BackButton';
import { HighlightWord } from '../src/components/HighlightWord';
import { PressableScale } from '../src/components/PressableScale';
import { Screen } from '../src/components/Screen';
import { Text } from '../src/components/Text';
import { AREAS, countFor, KINDS } from '../src/data/catalog';
import { parseKind } from '../src/lib/params';
import { colors, radius } from '../src/theme';

const TILE = [
  { bg: colors.forest, fg: colors.white, num: colors.lime },
  { bg: colors.lime, fg: colors.ink, num: colors.forest },
  { bg: colors.cobalt, fg: colors.white, num: colors.lime },
  { bg: colors.coral, fg: colors.white, num: colors.ink },
  { bg: colors.card, fg: colors.ink, num: colors.coralText },
  { bg: colors.forest, fg: colors.white, num: colors.lime },
];
// Left column starts high, right column starts lower: a deliberate stagger.
const HEIGHTS = [184, 152, 168, 152, 184, 168];

export default function AreaScreen() {
  const params = useLocalSearchParams<{ kind?: string }>();
  const kind = parseKind(params.kind);
  if (!kind) return <Redirect href="/train" />;
  const info = KINDS[kind];

  const column = (parity: 0 | 1) =>
    AREAS.map((a, i) => ({ a, i }))
      .filter(({ i }) => i % 2 === parity)
      .map(({ a, i }) => {
        const n = countFor(kind, a.id);
        const c = TILE[i];
        return (
          <PressableScale
            key={a.id}
            disabled={n === 0}
            accessibilityLabel={`${a.title}, ${n} exercises`}
            onPress={() => router.push({ pathname: '/routine', params: { kind, area: a.id } })}
            style={{
              height: HEIGHTS[i],
              borderRadius: radius.tile,
              backgroundColor: c.bg,
              padding: 14,
              justifyContent: 'space-between',
              borderWidth: c.bg === colors.card ? 1 : 0,
              borderColor: colors.hairline,
            }}
          >
            <Text variant="hero" color={c.num} style={{ fontSize: 64, lineHeight: 60 }}>
              {n}
            </Text>
            <View>
              <Text variant="h1" color={c.fg} style={{ fontSize: 34, lineHeight: 32 }}>
                {a.title}
              </Text>
              <Text variant="caption" color={c.fg} style={{ opacity: 0.8 }}>
                {n === 1 ? '1 exercise' : `${n} exercises`}
              </Text>
            </View>
          </PressableScale>
        );
      });

  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <BackButton />
        <Text variant="label" color={colors.mutedText}>Tap 2 of 3</Text>
      </View>
      <View style={{ marginTop: 24, marginBottom: 24, gap: 4 }}>
        <Text variant="label" color={colors.mutedText}>{info.title}</Text>
        <Text variant="hero">Where</Text>
        <HighlightWord>Today?</HighlightWord>
      </View>
      <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
        <View style={{ flex: 1, gap: 12 }}>{column(0)}</View>
        <View style={{ flex: 1, gap: 12, marginTop: 28 }}>{column(1)}</View>
      </View>
    </Screen>
  );
}
