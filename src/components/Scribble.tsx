import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';

/** Hand-drawn swoosh used as a sticker-style accent on cards. Decorative. */
export function Scribble({ color, style }: { color: string; style?: StyleProp<ViewStyle> }) {
  return (
    <Svg style={[StyleSheet.absoluteFill, style]} viewBox="0 0 200 240" preserveAspectRatio="xMidYMid slice" pointerEvents="none">
      <Path d="M-10 190 C 30 120, 90 230, 120 140 S 170 40, 215 70" stroke={color} strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.9} />
    </Svg>
  );
}
