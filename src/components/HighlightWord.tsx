import { View } from 'react-native';
import { colors } from '../theme';
import { Text } from './Text';

interface Props {
  children: string;
  variant?: 'hero' | 'h1' | 'h2';
}

/** Headline word on a lime marker block. The cream-background version of "one lime word". */
export function HighlightWord({ children, variant = 'hero' }: Props) {
  return (
    <View style={{ alignSelf: 'flex-start', backgroundColor: colors.lime, paddingHorizontal: 8, paddingTop: 2, marginTop: 2, transform: [{ skewX: '-6deg' }] }}>
      <Text variant={variant} color={colors.ink}>
        {children}
      </Text>
    </View>
  );
}
