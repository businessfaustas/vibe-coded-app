import { Text as RNText, type TextProps } from 'react-native';
import { colors, fonts } from '../theme';

/** Handwritten note. Use sparingly, as an annotation next to something. */
export function Hand({ style, color = colors.ink, ...rest }: TextProps & { color?: string }) {
  return <RNText maxFontSizeMultiplier={1.2} style={[{ fontFamily: fonts.hand, fontSize: 20, lineHeight: 20, color }, style]} {...rest} />;
}
