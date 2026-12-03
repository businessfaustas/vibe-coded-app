import { useState } from 'react';
import { View } from 'react-native';
import { Chip } from '../../src/components/Chip';
import { CourtLines } from '../../src/components/CourtLines';
import { Disc } from '../../src/components/Disc';
import { HighlightWord } from '../../src/components/HighlightWord';
import { ArrowRight, Barbell, FlowerLotus, House, Lock, PersonSimpleRun } from '../../src/components/Icon';
import { PressableScale } from '../../src/components/PressableScale';
import { Screen } from '../../src/components/Screen';
import { SectionLabel } from '../../src/components/SectionLabel';
import { Text } from '../../src/components/Text';
import { countFor, KIND_ORDER, KINDS } from '../../src/data/catalog';
import { EXERCISES } from '../../src/data/exercises';
import type { Kind } from '../../src/data/types';
import { openCategory, openExercise } from '../../src/lib/nav';
import { useAppStore } from '../../src/store/useAppStore';
import { colors, radius } from '../../src/theme';

const ICON: Record<Kind, typeof House> = { home: House, gym: Barbell, warmup: PersonSimpleRun, yoga: FlowerLotus };
const HEIGHT: Record<Kind, number> = { home: 168, gym: 148, warmup: 176, yoga: 132 };
const DISC: Record<Kind, string> = { home: colors.lime, gym: colors.lime, warmup: colors.forest, yoga: colors.forest };
const DISC_TEXT: Record<Kind, string> = { home: colors.ink, gym: colors.ink, warmup: colors.lime, yoga: colors.lime };

export default function Train() {
  const isPro = useAppStore((s) => s.isPro);
  const [filter, setFilter] = useState<'all' | Kind>('all');
  const list = EXERCISES.filter((e) => filter === 'all' || e.cats.includes(filter));

  return (
    <Screen tabBar>
      <Text variant="label" color={colors.mutedText}>Step 1 of 3</Text>
      <View style={{ marginTop: 8, marginBottom: 24 }}>
        <Text variant="hero">What&apos;s</Text>
        <HighlightWord>Next?</HighlightWord>
      </View>

      <View style={{ gap: 12 }}>
        {KIND_ORDER.map((k, i) => {
          const info = KINDS[k];
          const Icon = ICON[k];
          const locked = info.pro && !isPro;
          return (
            <PressableScale
              key={k}
              accessibilityLabel={`${info.title}. ${info.blurb}${locked ? ' Pro.' : ''}`}
              onPress={() => openCategory(k)}
              style={{
                height: HEIGHT[k],
                borderRadius: radius.card,
                backgroundColor: info.color,
                overflow: 'hidden',
                padding: 16,
                justifyContent: 'space-between',
                marginLeft: i % 2 === 1 ? 32 : 0,
                marginRight: i % 2 === 0 ? 32 : 0,
              }}
            >
              {k === 'warmup' ? <CourtLines stroke="rgba(20,32,26,0.12)" /> : null}
              <Disc size={150} color={DISC[k]} style={{ right: -52, bottom: -52 }} />
              <Text variant="h2" color={DISC_TEXT[k]} style={{ position: 'absolute', right: 14, bottom: 10, fontSize: 40, lineHeight: 38 }}>{countFor(k)}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Icon size={26} color={info.onColor} weight="fill" />
                {locked ? <Lock size={14} color={info.onColor} weight="bold" /> : null}
              </View>
              <View style={{ gap: 6, paddingRight: 84 }}>
                <Text variant="h1" color={info.onColor} style={{ fontSize: 32, lineHeight: 31 }}>{info.title}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Text variant="bodyStrong" color={info.onColor} style={{ flexShrink: 1 }}>{info.blurb}</Text>
                  <ArrowRight size={16} color={info.onColor} weight="bold" />
                </View>
              </View>
            </PressableScale>
          );
        })}
      </View>

      <View style={{ marginTop: 24 }}>
        <SectionLabel title={`All exercises · ${list.length}`} />
        <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
          <Chip label="All" active={filter === 'all'} onPress={() => setFilter('all')} />
          {KIND_ORDER.map((k) => (
            <Chip key={k} label={KINDS[k].short} active={filter === k} onPress={() => setFilter(k)} />
          ))}
        </View>
        {list.map((e) => (
          <PressableScale
            key={e.id}
            onPress={() => openExercise(e.id, e.cats[0])}
            accessibilityLabel={`${e.name}, ${e.difficulty}`}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 60, borderTopWidth: 1, borderTopColor: colors.hairline }}
          >
            <View style={{ width: 8, height: 32, borderRadius: 4, backgroundColor: KINDS[e.cats[0]].color }} />
            <View style={{ flex: 1 }}>
              <Text variant="h3" style={{ fontSize: 22, lineHeight: 22 }}>{e.name}</Text>
              <Text variant="caption" color={colors.mutedText}>{e.cats.map((c) => KINDS[c].short).join(' · ')}</Text>
            </View>
            <Text variant="caption" color={colors.mutedText}>{e.difficulty}</Text>
          </PressableScale>
        ))}
      </View>
    </Screen>
  );
}
