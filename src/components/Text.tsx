import { Text as RNText, type TextProps, type TextStyle } from 'react-native';
import { colors, type, type TypeVariant } from '../theme';

interface Props extends TextProps {
  variant?: TypeVariant;
  color?: string;
}

const DISPLAY: TypeVariant[] = ['hero', 'h1', 'h2', 'h3', 'numeral', 'button'];

export function Text({ variant = 'body', color = colors.ink, style, ...rest }: Props) {
  const isDisplay = DISPLAY.includes(variant);
  return (
    <RNText
      maxFontSizeMultiplier={isDisplay ? 1.1 : 1.3}
      style={[type[variant] as TextStyle, { color }, style]}
      {...rest}
    />
  );
}
