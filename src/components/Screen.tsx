import { ScrollView, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, SCREEN_PADDING, TAB_BAR_HEIGHT } from '../theme';

interface Props {
  children: React.ReactNode;
  scroll?: boolean;
  bg?: string;
  /** Pad the bottom so content clears the tab bar. */
  tabBar?: boolean;
  /** Skip the top safe-area padding (when a hero bleeds under the status bar). */
  bleedTop?: boolean;
  padded?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
}

export function Screen({ children, scroll = true, bg = colors.cream, tabBar, bleedTop, padded = true, contentStyle }: Props) {
  const insets = useSafeAreaInsets();
  const pad: ViewStyle = {
    paddingTop: bleedTop ? 0 : insets.top + 8,
    paddingHorizontal: padded ? SCREEN_PADDING : 0,
    paddingBottom: (tabBar ? TAB_BAR_HEIGHT + insets.bottom : insets.bottom) + 24,
  };
  if (!scroll) {
    return <View style={[{ flex: 1, backgroundColor: bg }, pad, contentStyle]}>{children}</View>;
  }
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: bg }}
      contentContainerStyle={[pad, contentStyle]}
      showsVerticalScrollIndicator={false}
      contentInsetAdjustmentBehavior="never"
    >
      {children}
    </ScrollView>
  );
}
