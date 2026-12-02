import { router } from 'expo-router';
import { View } from 'react-native';
import { ExerciseCard } from '../../src/components/ExerciseCard';
import { HighlightWord } from '../../src/components/HighlightWord';
import { ArrowRight } from '../../src/components/Icon';
import { PressableScale } from '../../src/components/PressableScale';
import { Screen } from '../../src/components/Screen';
import { SectionLabel } from '../../src/components/SectionLabel';
import { Text } from '../../src/components/Text';
import { areaTitle, getExercise, getRoutine, KINDS, totalMinutes } from '../../src/data/catalog';
import type { Exercise } from '../../src/data/types';
import { useAppStore } from '../../src/store/useAppStore';
import { colors, radius } from '../../src/theme';

function Empty({ title, body }: { title: string; body: string }) {
  return (
    <View style={{ padding: 16, borderRadius: radius.card, borderWidth: 1, borderStyle: 'dashed', borderColor: colors.hairline, gap: 4 }}>
      <Text variant="h2">{title}</Text>
      <Text variant="body" color={colors.mutedText}>{body}</Text>
    </View>
  );
}

export default function Saved() {
  const favorites = useAppStore((s) => s.favorites);
  const recent = useAppStore((s) => s.recent);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);
  const favs = favorites.map(getExercise).filter((e): e is Exercise => !!e);

  return (
    <Screen tabBar>
      <View style={{ marginBottom: 16 }}>
        <Text variant="hero">Your</Text>
        <HighlightWord>Stuff</HighlightWord>
      </View>

      <SectionLabel title="Recent" />
      {recent.length === 0 ? (
        <Empty title="No routines yet" body="Finish a warm-up and it lands here." />
      ) : (
        <View style={{ gap: 8 }}>
          {recent.map((r) => {
            const list = getRoutine(r.kind, r.area);
            const k = KINDS[r.kind];
            return (
              <PressableScale
                key={`${r.kind}-${r.area}`}
                onPress={() => router.push({ pathname: '/routine', params: { kind: r.kind, area: r.area } })}
                accessibilityLabel={`${k.title} ${areaTitle(r.area)}`}
                style={{ flexDirection: 'row', alignItems: 'center', minHeight: 64, borderRadius: radius.card, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.hairline, overflow: 'hidden' }}
              >
                <View style={{ width: 8, alignSelf: 'stretch', backgroundColor: k.color }} />
                <View style={{ flex: 1, padding: 12 }}>
                  <Text variant="h2" style={{ fontSize: 24, lineHeight: 24 }}>{areaTitle(r.area)}</Text>
                  <Text variant="caption" color={colors.mutedText}>{k.title} · {list.length} moves · {totalMinutes(list)} min</Text>
                </View>
                <ArrowRight size={20} color={colors.ink} style={{ marginRight: 16 }} />
              </PressableScale>
            );
          })}
        </View>
      )}

      <View style={{ marginTop: 16 }}>
        <SectionLabel title="Favorites" />
        {favs.length === 0 ? (
          <Empty title="No favorites" body="Tap the heart on any exercise to keep it here." />
        ) : (
          <View style={{ gap: 12 }}>
            {favs.map((e, i) => (
              <ExerciseCard
                key={e.id}
                exercise={e}
                index={i}
                favorite
                onToggleFavorite={() => toggleFavorite(e.id)}
                onPress={() => router.push({ pathname: '/player', params: { ids: e.id } })}
              />
            ))}
          </View>
        )}
      </View>
    </Screen>
  );
}
