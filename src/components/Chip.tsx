import { colors, HIT, radius } from '../theme';
import { select } from '../lib/haptics';
import { PressableScale } from './PressableScale';
import { Text } from './Text';

interface Props {
  label: string;
  active: boolean;
  onPress: () => void;
  compact?: boolean;
}

export function Chip({ label, active, onPress, compact }: Props) {
  return (
    <PressableScale
      haptic={false}
      onPress={() => {
        select();
        onPress();
      }}
      accessibilityState={{ selected: active }}
      hitSlop={compact ? 6 : 0}
      style={{
        minHeight: compact ? 32 : HIT - 4,
        paddingHorizontal: compact ? 10 : 16,
        borderRadius: radius.chip,
        justifyContent: 'center',
        backgroundColor: active ? colors.forest : colors.card,
        borderWidth: 1,
        borderColor: active ? colors.forest : colors.hairline,
      }}
    >
      <Text variant="label" color={active ? colors.lime : colors.ink} style={compact ? { fontSize: 11 } : undefined}>
        {label}
      </Text>
    </PressableScale>
  );
}
