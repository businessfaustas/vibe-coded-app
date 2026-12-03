import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { ArrowRight, Lock } from '../../src/components/Icon';
import { CourtLines } from '../../src/components/CourtLines';
import { Disc } from '../../src/components/Disc';
import { HighlightWord } from '../../src/components/HighlightWord';
import { PressableScale } from '../../src/components/PressableScale';
import { Screen } from '../../src/components/Screen';
import { Text } from '../../src/components/Text';
import { Chip } from '../../src/components/Chip';
import { SectionLabel } from '../../src/components/SectionLabel';
import { amountLabel, areaTitle, AREAS, countFor, KIND_ORDER, KINDS } from '../../src/data/catalog';
import { EXERCISES } from '../../src/data/exercises';
import { openExercise } from '../../src/lib/nav';
import type { Area } from '../../src/data/types';
import type { Kind } from '../../src/data/types';
import { useAppStore } from '../../src/store/useAppStore';
import { colors, radius } from '../../src/theme';

const HEIGHT: Record<Kind, number> = { warmup: 232, home: 168, cooldown: 136 };
const DISC: Record<Kind, string> = { warmup: colors.forest, home: colors.lime, cooldown: colors.forest };
const DISC_TEXT: Record<Kind, string> = { warmup: colors.lime, home: colors.ink, cooldown: colors.lime };
const DAYS = ['Leg', 'Push', 'Pull', 'Run'];

export default function Train() {
  const isPro = useAppStore((s) => s.isPro);
  const [area, setArea] = useState<Area | 'all'>('all');
  const list = EXERCISES.filter((e) => area === 'all' || e.areas.includes(area));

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

      <View style={{ marginTop: 24 }}>
        <SectionLabel title={`All exercises · ${list.length}`} />
        <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
          <Chip label="All" active={area === 'all'} onPress={() => setArea('all')} />
          {AREAS.map((a) => (
            <Chip key={a.id} label={a.title} active={area === a.id} onPress={() => setArea(a.id)} />
          ))}
        </View>
        <View>
          {list.map((e) => (
            <PressableScale
              key={e.id}
              onPress={() => openExercise(e.id, e.kind)}
              accessibilityLabel={`${e.name}, ${amountLabel(e)}`}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 64, borderTopWidth: 1, borderTopColor: colors.hairline }}
            >
              <View style={{ width: 8, height: 32, borderRadius: 4, backgroundColor: KINDS[e.kind].color }} />
              <View style={{ flex: 1 }}>
                <Text variant="h3" style={{ fontSize: 22, lineHeight: 22 }}>{e.name}</Text>
                <Text variant="caption" color={colors.mutedText}>{KINDS[e.kind].title} · {e.areas.map(areaTitle).join(', ')}</Text>
              </View>
              <Text variant="bodyStrong">{amountLabel(e)}</Text>
            </PressableScale>
          ))}
        </View>
      </View>
    </Screen>
  );
}
