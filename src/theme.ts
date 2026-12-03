import { Platform } from 'react-native';

export const colors = {
  forest: '#0F3D2A',
  lime: '#CBE53A',
  cobalt: '#0B3FA8',
  coral: '#F2466F',
  cream: '#F3EFE6',
  card: '#FBF9F4',
  ink: '#14201A',
  muted: '#6F756F',
  hairline: '#E2DDD0',
  white: '#FFFFFF',
  // Contrast-safe variants for small text on cream/card (WCAG AA 4.5:1).
  mutedText: '#5A605A',
  coralText: '#D12B55',
  // Translucent whites for lines and secondary copy on dark colour blocks.
  onDarkMuted: 'rgba(255,255,255,0.72)',
  onDarkLine: 'rgba(255,255,255,0.22)',
  scrim: 'rgba(15,61,42,0.92)',
} as const;

/** 8pt grid. */
export const space = { 0: 0, 0.5: 4, 1: 8, 2: 16, 3: 24, 4: 32, 5: 40, 6: 48, 8: 64 } as const;
export const SCREEN_PADDING = 20;
export const HIT = 44;

export const radius = { card: 14, chip: 8, tile: 14, pill: 999, sheet: 28 } as const;

export const border = { hairline: 1 } as const;

export const fonts = {
  display: 'BarlowCondensed_800ExtraBold_Italic',
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodySemi: 'Inter_600SemiBold',
  bodyBold: 'Inter_700Bold',
  hand: 'Caveat_700Bold',
} as const;

export const type = {
  hero: { fontFamily: fonts.display, fontSize: 52, lineHeight: 50, textTransform: 'uppercase', letterSpacing: -0.5 },
  h1: { fontFamily: fonts.display, fontSize: 40, lineHeight: 38, textTransform: 'uppercase', letterSpacing: -0.3 },
  h2: { fontFamily: fonts.display, fontSize: 30, lineHeight: 29, textTransform: 'uppercase', letterSpacing: -0.2 },
  h3: { fontFamily: fonts.display, fontSize: 22, lineHeight: 22, textTransform: 'uppercase', letterSpacing: 0 },
  numeral: { fontFamily: fonts.display, fontSize: 128, lineHeight: 120, letterSpacing: -2 },
  bodyL: { fontFamily: fonts.body, fontSize: 16, lineHeight: 24 },
  body: { fontFamily: fonts.body, fontSize: 14, lineHeight: 20 },
  bodyStrong: { fontFamily: fonts.bodySemi, fontSize: 14, lineHeight: 20 },
  caption: { fontFamily: fonts.bodyMedium, fontSize: 12, lineHeight: 16 },
  label: { fontFamily: fonts.bodyBold, fontSize: 12, lineHeight: 16, textTransform: 'uppercase', letterSpacing: 1.4 },
  button: { fontFamily: fonts.display, fontSize: 24, lineHeight: 26, textTransform: 'uppercase', letterSpacing: 0.5 },
} as const;

export type TypeVariant = keyof typeof type;

export const motion = { press: 0.97, pressMs: 90, enterMs: 280 } as const;

/** Only used by the active tab circle and floating bars. Almost no shadows. */
export const shadow = Platform.select({
  ios: { shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 12, shadowOffset: { width: 0, height: 4 } },
  android: { elevation: 3 },
  default: {},
});

export const TAB_BAR_HEIGHT = 72;
