import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Linking, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BackButton } from '../src/components/BackButton';
import { Button } from '../src/components/Button';
import { CourtLines } from '../src/components/CourtLines';
import { Disc } from '../src/components/Disc';
import { Check } from '../src/components/Icon';
import { PressableScale } from '../src/components/PressableScale';
import { Screen } from '../src/components/Screen';
import { Text } from '../src/components/Text';
import { PRICES, PRIVACY_URL, TERMS_URL } from '../src/constants';
import { select, success } from '../src/lib/haptics';
import { purchases, type PlanId } from '../src/services/purchases';
import { colors, radius } from '../src/theme';

const PERKS = ['All home workouts', 'Every future routine', 'Support the app'];

export default function Paywall() {
  const insets = useSafeAreaInsets();
  const [plan, setPlan] = useState<PlanId>(PRICES.yearly.id);
  const [busy, setBusy] = useState(false);

  const buy = async () => {
    setBusy(true);
    const r = await purchases.purchase(plan);
    setBusy(false);
    if (r.ok) {
      success();
      router.back();
    } else if (!r.cancelled) Alert.alert('Purchase failed', r.error ?? 'Try again.');
  };
  const restore = async () => {
    setBusy(true);
    const r = await purchases.restore();
    setBusy(false);
    if (r.ok) router.back();
    else Alert.alert('Nothing to restore', r.error);
  };

  const Plan = ({ id, title, price, sub, badge }: { id: PlanId; title: string; price: string; sub: string; badge?: string }) => {
    const on = plan === id;
    return (
      <PressableScale
        haptic={false}
        onPress={() => {
          select();
          setPlan(id);
        }}
        accessibilityState={{ selected: on }}
        accessibilityLabel={`${title}, ${price} ${sub}`}
        style={{ borderRadius: radius.card, padding: 16, borderWidth: 2, borderColor: on ? colors.lime : colors.onDarkLine, backgroundColor: on ? 'rgba(203,229,58,0.1)' : 'transparent', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 72 }}
      >
        <View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Text variant="h2" color={colors.white}>{title}</Text>
            {badge ? (
              <View style={{ backgroundColor: colors.lime, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 }}>
                <Text variant="label" color={colors.ink} style={{ fontSize: 10 }}>{badge}</Text>
              </View>
            ) : null}
          </View>
          <Text variant="caption" color={colors.onDarkMuted}>{sub}</Text>
        </View>
        <Text variant="h1" color={on ? colors.lime : colors.white} style={{ fontSize: 32, lineHeight: 30 }}>{price}</Text>
      </PressableScale>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.forest, overflow: 'hidden' }}>
      <CourtLines />
      <Disc size={220} color={colors.lime} style={{ right: -110, top: 60 }} />
      <Screen bg="transparent" contentStyle={{ paddingTop: 16 }}>
        <BackButton close />
        <View style={{ marginTop: 32 }}>
          <Text variant="hero" color={colors.white} style={{ fontSize: 56, lineHeight: 52 }}>Go</Text>
          <Text variant="hero" color={colors.lime} style={{ fontSize: 56, lineHeight: 52 }}>Pro.</Text>
        </View>

        <View style={{ marginTop: 24, gap: 12 }}>
          {PERKS.map((p) => (
            <View key={p} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Check size={20} color={colors.lime} weight="bold" />
              <Text variant="bodyL" color={colors.white}>{p}</Text>
            </View>
          ))}
        </View>

        <View style={{ marginTop: 32, gap: 12 }}>
          <Plan id={PRICES.yearly.id} title="Yearly" price={PRICES.yearly.price} sub={`${PRICES.yearly.perMonth} a month`} badge={`SAVE ${PRICES.yearly.savings}`} />
          <Plan id={PRICES.monthly.id} title="Monthly" price={PRICES.monthly.price} sub="Cancel anytime" />
        </View>

        <View style={{ marginTop: 24 }}>
          <Button label={busy ? 'Working…' : 'Continue'} onPress={buy} loading={busy} />
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
          <PressableScale onPress={restore} style={{ minHeight: 44, justifyContent: 'center' }}>
            <Text variant="bodyStrong" color={colors.white}>Restore purchases</Text>
          </PressableScale>
          <View style={{ flexDirection: 'row', gap: 16 }}>
            <PressableScale onPress={() => void Linking.openURL(TERMS_URL)} style={{ minHeight: 44, justifyContent: 'center' }}>
              <Text variant="caption" color={colors.onDarkMuted}>Terms</Text>
            </PressableScale>
            <PressableScale onPress={() => void Linking.openURL(PRIVACY_URL)} style={{ minHeight: 44, justifyContent: 'center' }}>
              <Text variant="caption" color={colors.onDarkMuted}>Privacy</Text>
            </PressableScale>
          </View>
        </View>
        <Text variant="caption" color={colors.onDarkMuted} style={{ marginTop: 8, paddingBottom: insets.bottom }}>
          Billed through your store account. Renews automatically until cancelled. Purchases are simulated in this build.
        </Text>
      </Screen>
    </View>
  );
}
