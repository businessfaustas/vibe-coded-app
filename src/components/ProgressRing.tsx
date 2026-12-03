import { View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { colors } from '../theme';
import { Text } from './Text';

interface Props {
  value: number;
  goal: number;
  size?: number;
}

export function ProgressRing({ value, goal, size = 124 }: Props) {
  const stroke = 12;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.min(1, goal > 0 ? value / goal : 0);
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }} accessibilityLabel={`${value} of ${goal} sessions this week`}>
      <Svg width={size} height={size} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={colors.onDarkLine} strokeWidth={stroke} fill="none" />
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={colors.lime} strokeWidth={stroke} fill="none" strokeLinecap="round" strokeDasharray={`${c * pct} ${c}`} />
      </Svg>
      <Text variant="hero" color={colors.white} style={{ fontSize: 44, lineHeight: 42 }}>
        {value}
        <Text variant="h3" color={colors.onDarkMuted}>/{goal}</Text>
      </Text>
    </View>
  );
}
