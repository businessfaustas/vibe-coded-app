import { colors, HIT, radius } from '../theme';
import { select } from '../lib/haptics';
import { PressableScale } from './PressableScale';
import { Text } from './Text';

interface Props {
  label: string;
  active: boolean;
  onPress: () => void;
}

export function Chip({ label, active, onPress }: Props) {
  return (
    <PressableScale
      haptic={false}
      onPress={() => {
        select();
        onPress();
      }}
      accessibilityState={{ selected: active }}
      style={{
        minHeight: HIT - 4,
        paddingHorizontal: 16,
        borderRadius: radius.chip,
        justifyContent: 'center',
        backgroundColor: active ? colors.forest : colors.card,
        borderWidth: 1,
        borderColor: active ? colors.forest : colors.hairline,
      }}
    >
      <Text variant="label" color={active ? colors.lime : colors.ink}>
        {label}
      </Text>
    </PressableScale>
  );
}
