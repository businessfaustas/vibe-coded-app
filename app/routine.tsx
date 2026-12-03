import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BackButton } from '../src/components/BackButton';
import { Button } from '../src/components/Button';
import { Chip } from '../src/components/Chip';
import { ExerciseCard } from '../src/components/ExerciseCard';
import { HighlightWord } from '../src/components/HighlightWord';
import { Play } from '../src/components/Icon';
import { Screen } from '../src/components/Screen';
import { Text } from '../src/components/Text';
import { areaTitle, getRoutine, KINDS, totalMinutes } from '../src/data/catalog';
import type { Difficulty } from '../src/data/types';
import { DISCLAIMER } from '../src/constants';
import { parseArea, parseKind } from '../src/lib/params';
import { useAppStore } from '../src/store/useAppStore';
import { colors, radius, SCREEN_PADDING } from '../src/theme';

const FILTERS: ('All' | Difficulty)[] = ['All', 'Easy', 'Medium', 'Hard'];

export default function RoutineScreen() {
  const params = useLocalSearchParams<{ kind?: string; area?: string }>();
  const kind = parseKind(params.kind);
  const area = parseArea(params.area);
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState<'All' | Difficulty>('All');
  const favorites = useAppStore((s) => s.favorites);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);
  const pushRecent = useAppStore((s) => s.pushRecent);
  const isPro = useAppStore((s) => s.isPro);

  const all = useMemo(() => (kind && area ? getRoutine(kind, area) : []), [kind, area]);
  const list = useMemo(() => (filter === 'All' ? all : all.filter((e) => e.difficulty === filter)), [all, filter]);

  const level = useMemo(() => {
    if (all.length === 0) return '-';
    const avg = all.reduce((n, e) => n + (e.difficulty === 'Easy' ? 1 : e.difficulty === 'Medium' ? 2 : 3), 0) / all.length;
    return avg < 1.67 ? 'Easy' : avg < 2.34 ? 'Medium' : 'Hard';
  }, [all]);

  useEffect(() => {
    if (kind && !isPro && KINDS[kind].pro) router.replace('/paywall');
  }, [kind, isPro]);

  if (!kind || !area) return <Redirect href="/train" />;

  const start = () => {
    pushRecent(kind, area);
    router.push({ pathname: '/player', params: { kind, area, diff: filter } });
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <Screen contentStyle={{ paddingBottom: 140 + insets.bottom }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <BackButton />
          <Text variant="label" color={colors.mutedText}>Tap 3 of 3</Text>
        </View>
        <View style={{ marginTop: 24, gap: 4 }}>
          <Text variant="label" color={colors.mutedText}>{KINDS[kind].title}</Text>
          <HighlightWord>{areaTitle(area)}</HighlightWord>
          <Text variant="bodyL" color={colors.mutedText} style={{ marginTop: 12 }}>
            {list.length} {list.length === 1 ? 'move' : 'moves'} · about {list.length ? totalMinutes(list) : 0} min
          </Text>
        </View>

        <View style={{ flexDirection: 'row', marginTop: 20, borderRadius: radius.card, borderWidth: 1, borderColor: colors.hairline, backgroundColor: colors.card }}>
          {[
            { l: 'Moves', v: String(all.length) },
            { l: 'Level', v: level },
            { l: 'Time', v: `${all.length ? totalMinutes(all) : 0} min` },
          ].map((c, i) => (
            <View key={c.l} style={{ flex: 1, padding: 12, gap: 2, borderLeftWidth: i === 0 ? 0 : 1, borderLeftColor: colors.hairline }}>
              <Text variant="label" color={colors.mutedText} style={{ fontSize: 11 }}>{c.l}</Text>
              <Text variant="h2" style={{ fontSize: 26, lineHeight: 25 }}>{c.v}</Text>
            </View>
          ))}
        </View>

        <View style={{ flexDirection: 'row', gap: 8, marginVertical: 20, flexWrap: 'wrap' }}>
          {FILTERS.map((f) => (
            <Chip key={f} label={f} active={filter === f} onPress={() => setFilter(f)} />
          ))}
        </View>

        {list.length === 0 ? (
          <View style={{ padding: 20, borderRadius: radius.card, borderWidth: 1, borderColor: colors.hairline, backgroundColor: colors.card, gap: 4 }}>
            <Text variant="h2">Nothing here</Text>
            <Text variant="body" color={colors.mutedText}>No {filter.toLowerCase()} moves for this one. Try All.</Text>
          </View>
        ) : (
          <View style={{ gap: 12 }}>
            {list.map((e, i) => (
              <ExerciseCard
                key={e.id}
                exercise={e}
                index={i}
                favorite={favorites.includes(e.id)}
                onToggleFavorite={() => toggleFavorite(e.id)}
                onPress={() => router.push({ pathname: '/player', params: { ids: e.id } })}
              />
            ))}
          </View>
        )}
        <Text variant="caption" color={colors.mutedText} style={{ marginTop: 24 }}>
          {DISCLAIMER}
        </Text>
      </Screen>

      <View
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: colors.forest,
          borderTopLeftRadius: radius.sheet,
          borderTopRightRadius: radius.sheet,
          paddingHorizontal: SCREEN_PADDING,
          paddingTop: 16,
          paddingBottom: insets.bottom + 16,
        }}
      >
        <Button
          label="Start"
          onPress={start}
          disabled={list.length === 0}
          icon={<Play size={24} color={colors.ink} weight="fill" />}
        />
      </View>
    </View>
  );
}
