import { View } from 'react-native';
import { APP_NAME } from '../constants';
import { colors } from '../theme';
import { Text } from './Text';

export function Logo({ color = colors.white }: { color?: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }} accessibilityRole="header">
      <View style={{ width: 10, height: 22, backgroundColor: colors.lime, transform: [{ skewX: '-14deg' }] }} />
      <Text variant="h2" color={color} style={{ fontSize: 26, lineHeight: 26 }}>
        {APP_NAME}
      </Text>
    </View>
  );
}
