import { View } from 'react-native';
import { colors, HIT } from '../theme';
import { PressableScale } from './PressableScale';
import { Text } from './Text';

interface Props {
  title: string;
  action?: string;
  onAction?: () => void;
  color?: string;
}

export function SectionLabel({ title, action, onAction, color = colors.ink }: Props) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: HIT }}>
      <Text variant="label" color={color} accessibilityRole="header">
        {title}
      </Text>
      {action && onAction ? (
        <PressableScale onPress={onAction} hitSlop={8} style={{ minHeight: HIT, justifyContent: 'center' }}>
          <Text variant="label" color={colors.coralText} style={{ fontSize: 11 }}>
            {action}
          </Text>
        </PressableScale>
      ) : null}
    </View>
  );
}
