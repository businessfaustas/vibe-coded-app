import { View, type StyleProp, type ViewStyle } from 'react-native';

interface Props {
  size: number;
  color: string;
  style?: StyleProp<ViewStyle>;
}

/** A circle. Position it partly outside a parent with overflow:hidden to get a cropped half-circle. */
export function Disc({ size, color, style }: Props) {
  return (
    <View
      pointerEvents="none"
      style={[{ position: 'absolute', width: size, height: size, borderRadius: size / 2, backgroundColor: color }, style]}
    />
  );
}
