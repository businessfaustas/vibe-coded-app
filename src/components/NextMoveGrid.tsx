import { useState } from 'react';
import { View } from 'react-native';
import { configMeta, KINDS, KIND_ORDER } from '../data/catalog';
import { PRESETS, type Preset } from '../data/plans';
import type { Kind } from '../data/types';
import { openCoach } from '../lib/nav';
import { colors, radius } from '../theme';
import { Chip } from './Chip';
import { CourtLines } from './CourtLines';
import { Hand } from './Hand';
import { ArrowRight, Lock } from './Icon';
import { PressableScale } from './PressableScale';
import { Scribble } from './Scribble';
import { Text } from './Text';

type Filter = 'all' | Kind;

function PresetCard({ preset, height, locked }: { preset: Preset; height: number; locked: boolean }) {
  const k = KINDS[preset.config.kind];
  const swoosh = k.color === colors.lime ? colors.forest : colors.lime;
  return (
    <PressableScale
      onPress={() => openCoach(preset.config)}
      accessibilityLabel={`${preset.title}. ${configMeta(preset.config)}${locked ? '. Pro' : ''}`}
      style={{ height, borderRadius: radius.card, backgroundColor: k.color, overflow: 'hidden', padding: 12, justifyContent: 'space-between' }}
    >
      <CourtLines stroke={k.onColor === colors.ink ? 'rgba(20,32,26,0.12)' : colors.onDarkLine} court={false} />
      <Scribble color={swoosh} style={{ opacity: 0.35 }} />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Hand color={k.onColor} style={{ transform: [{ rotate: '-4deg' }], maxWidth: 96 }}>{preset.note}</Hand>
        {locked ? <Lock size={16} color={k.onColor} weight="bold" /> : null}
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: 8 }}>
        <View style={{ flex: 1 }}>
          <Text variant="h2" color={k.onColor} style={{ fontSize: 24, lineHeight: 23 }} numberOfLines={2}>{preset.title}</Text>
          <Text variant="caption" color={k.onColor} style={{ opacity: 0.85, marginTop: 4 }}>{configMeta(preset.config)}</Text>
        </View>
        <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' }}>
          <ArrowRight size={18} color={colors.lime} weight="bold" />
        </View>
      </View>
    </PressableScale>
  );
}

/** Category chips over two staggered columns of ready-made workouts. */
export function NextMoveGrid({ isPro }: { isPro: boolean }) {
  const [filter, setFilter] = useState<Filter>('all');
  const presets = PRESETS.filter((p) => filter === 'all' || p.config.kind === filter);
  const heights = [208, 172];
  const col = (parity: 0 | 1) =>
    presets
      .map((p, i) => ({ p, i }))
      .filter(({ i }) => i % 2 === parity)
      .map(({ p }, n) => <PresetCard key={p.id} preset={p} height={heights[(n + parity) % 2]} locked={KINDS[p.config.kind].pro && !isPro} />);
  return (
    <View style={{ gap: 12 }}>
      <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
        <Chip label="All" active={filter === 'all'} onPress={() => setFilter('all')} />
        {KIND_ORDER.map((k) => (
          <Chip key={k} label={KINDS[k].short} active={filter === k} onPress={() => setFilter(k)} />
        ))}
      </View>
      <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
        <View style={{ flex: 1, gap: 12 }}>{col(0)}</View>
        <View style={{ flex: 1, gap: 12 }}>{col(1)}</View>
      </View>
    </View>
  );
}
