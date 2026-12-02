import { router } from 'expo-router';
import { colors, HIT } from '../theme';
import { CaretLeft, X } from './Icon';
import { PressableScale } from './PressableScale';

interface Props {
  color?: string;
  bg?: string;
  close?: boolean;
  onPress?: () => void;
}

export function BackButton({ color = colors.ink, bg = colors.card, close, onPress }: Props) {
  const Glyph = close ? X : CaretLeft;
  return (
    <PressableScale
      accessibilityLabel={close ? 'Close' : 'Go back'}
      onPress={onPress ?? (() => (router.canGoBack() ? router.back() : router.replace('/')))}
      style={{
        width: HIT,
        height: HIT,
        borderRadius: HIT / 2,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: bg,
        borderWidth: 1,
        borderColor: colors.hairline,
      }}
    >
      <Glyph size={22} color={color} weight="bold" />
    </PressableScale>
  );
}
