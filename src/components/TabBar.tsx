import type { Tabs } from 'expo-router/js-tabs';
import type { ComponentProps } from 'react';
import { View } from 'react-native';
import { colors, HIT, TAB_BAR_HEIGHT } from '../theme';
import { select } from '../lib/haptics';
import { Barbell, Heart, House, User } from './Icon';
import { PressableScale } from './PressableScale';
import { Text } from './Text';

type TabBarProps = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];

const ITEMS: Record<string, { label: string; Icon: typeof House }> = {
  index: { label: 'Home', Icon: House },
  train: { label: 'Train', Icon: Barbell },
  saved: { label: 'Saved', Icon: Heart },
  profile: { label: 'Profile', Icon: User },
};

export function TabBar({ state, navigateToTab, insets }: TabBarProps) {
  return (
    <View
      style={{
        flexDirection: 'row',
        height: TAB_BAR_HEIGHT + insets.bottom,
        paddingBottom: insets.bottom,
        paddingHorizontal: 12,
        backgroundColor: colors.card,
        borderTopWidth: 1,
        borderTopColor: colors.hairline,
      }}
    >
      {state.routes.map((route, i) => {
        const item = ITEMS[route.name];
        if (!item) return null;
        const active = state.index === i;
        const { Icon } = item;
        return (
          <PressableScale
            key={route.key}
            haptic={false}
            accessibilityRole="tab"
            accessibilityLabel={item.label}
            accessibilityState={{ selected: active }}
            onPress={() => {
              select();
              navigateToTab(route.key);
            }}
            style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2 }}
          >
            <View
              style={{
                width: HIT + 4,
                height: HIT + 4,
                borderRadius: (HIT + 4) / 2,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: active ? colors.lime : 'transparent',
              }}
            >
              <Icon size={24} color={active ? colors.ink : colors.mutedText} weight={active ? 'fill' : 'regular'} />
            </View>
            <Text variant="caption" color={active ? colors.ink : colors.mutedText} style={{ fontSize: 11, lineHeight: 12, fontFamily: active ? 'Inter_700Bold' : 'Inter_500Medium' }}>
              {item.label}
            </Text>
          </PressableScale>
        );
      })}
    </View>
  );
}
