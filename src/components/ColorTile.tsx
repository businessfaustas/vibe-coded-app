import { View } from 'react-native';
import { colors, radius } from '../theme';
import { Lock } from './Icon';
import { PressableScale } from './PressableScale';
import { Text } from './Text';

interface Props {
  title: string;
  meta: string;
  color: string;
  onColor: string;
  icon: React.ReactNode;
  locked?: boolean;
  height?: number;
  onPress: () => void;
}

/** Solid colour-block tile: icon top-left, big condensed label bottom-left. */
export function ColorTile({ title, meta, color, onColor, icon, locked, height = 136, onPress }: Props) {
  return (
    <PressableScale
      onPress={onPress}
      accessibilityLabel={`${title}. ${meta}${locked ? '. Pro' : ''}`}
      style={{ flex: 1, height, borderRadius: radius.tile, backgroundColor: color, padding: 12, justifyContent: 'space-between' }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        {icon}
        {locked ? <Lock size={16} color={onColor} weight="bold" /> : null}
      </View>
      <View style={{ gap: 4 }}>
        <Text variant="h2" color={onColor} style={{ fontSize: 24, lineHeight: 23 }} numberOfLines={2}>
          {title}
        </Text>
        <Text variant="caption" color={onColor} style={{ opacity: 0.8 }}>
          {meta}
        </Text>
      </View>
    </PressableScale>
  );
}
