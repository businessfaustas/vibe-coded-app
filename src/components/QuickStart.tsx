import { View } from 'react-native';
import { configMeta, configTitle, KINDS } from '../data/catalog';
import type { WorkoutConfig } from '../data/types';
import { colors, radius } from '../theme';
import { CourtLines } from './CourtLines';
import { Play } from './Icon';
import { PressableScale } from './PressableScale';
import { Text } from './Text';

/** The ten-second path: one tap, straight into the countdown. */
export function QuickStart({ config, onPress, label }: { config: WorkoutConfig; onPress: () => void; label: string }) {
  return (
    <PressableScale
      onPress={onPress}
      accessibilityLabel={`${label}: ${configTitle(config)}, ${configMeta(config)}`}
      style={{ borderRadius: radius.card, backgroundColor: colors.lime, overflow: 'hidden', padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 104 }}
    >
      <CourtLines stroke="rgba(20,32,26,0.12)" court={false} />
      <View style={{ flex: 1, gap: 2 }}>
        <Text variant="label" color={colors.ink}>{label}</Text>
        <Text variant="h1" style={{ fontSize: 34, lineHeight: 32 }} numberOfLines={2}>{configTitle(config)}</Text>
        <Text variant="bodyStrong">{KINDS[config.kind].short} · {configMeta(config)}</Text>
      </View>
      <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' }}>
        <Play size={28} color={colors.lime} weight="fill" />
      </View>
    </PressableScale>
  );
}
