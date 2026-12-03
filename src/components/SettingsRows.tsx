import { View } from 'react-native';
import { DURATIONS, LEVELS } from '../data/catalog';
import type { Difficulty, Minutes } from '../data/types';
import { colors } from '../theme';
import { Chip } from './Chip';
import { Text } from './Text';

interface Props {
  level: Difficulty;
  minutes: Minutes;
  easyOnly?: boolean;
  onLevel: (l: Difficulty) => void;
  onMinutes: (m: Minutes) => void;
}

/** Intensity and duration as two labeled chip rows. */
export function SettingsRows({ level, minutes, easyOnly, onLevel, onMinutes }: Props) {
  return (
    <View style={{ gap: 10 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Text variant="label" color={colors.mutedText} style={{ width: 76, fontSize: 10 }}>Intensity</Text>
        <View style={{ flexDirection: 'row', gap: 6 }}>
          {(easyOnly ? (['Easy'] as const) : LEVELS).map((l) => (
            <Chip key={l} compact label={l} active={level === l} onPress={() => onLevel(l)} />
          ))}
        </View>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Text variant="label" color={colors.mutedText} style={{ width: 76, fontSize: 10 }}>Duration</Text>
        <View style={{ flexDirection: 'row', gap: 6 }}>
          {DURATIONS.map((m) => (
            <Chip key={m} compact label={`${m} min`} active={minutes === m} onPress={() => onMinutes(m)} />
          ))}
        </View>
      </View>
    </View>
  );
}
