import { ActivityIndicator, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radius } from '../theme';
import { PressableScale } from './PressableScale';
import { Text } from './Text';

interface Props {
  label: string;
  onPress: () => void;
  variant?: 'lime' | 'ink' | 'ghost';
  icon?: React.ReactNode;
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

const V = {
  lime: { bg: colors.lime, fg: colors.ink, border: colors.lime },
  ink: { bg: colors.ink, fg: colors.white, border: colors.ink },
  ghost: { bg: 'transparent', fg: colors.white, border: colors.onDarkLine },
} as const;

export function Button({ label, onPress, variant = 'lime', icon, loading, disabled, style }: Props) {
  const v = V[variant];
  return (
    <PressableScale
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityLabel={label}
      style={[
        {
          minHeight: 56,
          borderRadius: radius.card,
          backgroundColor: v.bg,
          borderWidth: 1,
          borderColor: v.border,
          paddingHorizontal: 20,
          alignItems: 'center',
          justifyContent: 'space-between',
          flexDirection: 'row',
        },
        style,
      ]}
    >
      <Text variant="button" color={v.fg}>
        {label}
      </Text>
      <View>{loading ? <ActivityIndicator color={v.fg} /> : icon}</View>
    </PressableScale>
  );
}
