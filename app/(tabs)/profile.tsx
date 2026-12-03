import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Linking, Switch, View } from 'react-native';
import { Chip } from '../../src/components/Chip';
import { MonthCalendar } from '../../src/components/MonthCalendar';
import { monthStart, sessionsSince, totals, mondayOf } from '../../src/lib/stats';
import { Button } from '../../src/components/Button';
import { Crown } from '../../src/components/Icon';
import { PressableScale } from '../../src/components/PressableScale';
import { Screen } from '../../src/components/Screen';
import { SectionLabel } from '../../src/components/SectionLabel';
import { Text } from '../../src/components/Text';
import { HighlightWord } from '../../src/components/HighlightWord';
import { APP_NAME, DISCLAIMER, PRIVACY_URL, TERMS_URL } from '../../src/constants';
import { purchases } from '../../src/services/purchases';
import { useAppStore } from '../../src/store/useAppStore';
import { colors, HIT, radius } from '../../src/theme';

function Row({ label, onPress, right }: { label: string; onPress?: () => void; right?: React.ReactNode }) {
  return (
    <PressableScale
      onPress={onPress}
      disabled={!onPress}
      style={{ minHeight: HIT + 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: colors.hairline }}
    >
      <Text variant="bodyStrong">{label}</Text>
      {right}
    </PressableScale>
  );
}

export default function Profile() {
  const sessions = useAppStore((s) => s.sessions);
  const isPro = useAppStore((s) => s.isPro);
  const hapticsOn = useAppStore((s) => s.hapticsOn);
  const setHaptics = useAppStore((s) => s.setHaptics);
  const clearHistory = useAppStore((s) => s.clearHistory);
  const [restoring, setRestoring] = useState(false);
  const [period, setPeriod] = useState<'week' | 'month' | 'all'>('week');

  const scoped = period === 'all' ? sessions : sessionsSince(sessions, period === 'week' ? mondayOf() : monthStart());
  const { sessions: nSessions, minutes, moves } = totals(scoped);

  const restore = async () => {
    setRestoring(true);
    const r = await purchases.restore();
    setRestoring(false);
    Alert.alert(r.ok ? 'Restored' : 'Nothing to restore', r.ok ? 'PRIMER Pro is active.' : r.error);
  };

  return (
    <Screen tabBar>
      <View style={{ marginBottom: 24 }}>
        <Text variant="hero">Your</Text>
        <HighlightWord>Stats</HighlightWord>
      </View>

      <View style={{ flexDirection: 'row', gap: 8, marginBottom: 12 }}>
        <Chip label="Week" active={period === 'week'} onPress={() => setPeriod('week')} />
        <Chip label="Month" active={period === 'month'} onPress={() => setPeriod('month')} />
        <Chip label="All time" active={period === 'all'} onPress={() => setPeriod('all')} />
      </View>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {[
          { n: nSessions, l: 'Sessions', bg: colors.forest, fg: colors.lime },
          { n: minutes, l: 'Minutes', bg: colors.cobalt, fg: colors.white },
          { n: moves, l: 'Moves', bg: colors.coral, fg: colors.white },
        ].map((s) => (
          <View key={s.l} style={{ flex: 1, backgroundColor: s.bg, borderRadius: radius.card, padding: 12, height: 96, justifyContent: 'space-between' }}>
            <Text variant="hero" color={s.fg} style={{ fontSize: 44, lineHeight: 42 }}>{s.n}</Text>
            <Text variant="label" color={s.fg} style={{ fontSize: 11 }}>{s.l}</Text>
          </View>
        ))}
      </View>

      <View style={{ marginTop: 16 }}>
        <SectionLabel title="Calendar" />
        <MonthCalendar sessions={sessions} />
      </View>

      <View style={{ marginTop: 24 }}>
        {isPro ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: radius.card, backgroundColor: colors.lime }}>
            <Crown size={28} color={colors.ink} weight="fill" />
            <Text variant="h2">{APP_NAME} Pro is on</Text>
          </View>
        ) : (
          <View style={{ padding: 16, borderRadius: radius.card, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.hairline, gap: 12 }}>
            <Text variant="h2">Unlock home workouts</Text>
            <Text variant="body" color={colors.mutedText}>Warm-ups and cool-downs stay free.</Text>
            <Button label="See Pro" onPress={() => router.push('/paywall')} />
          </View>
        )}
      </View>

      <View style={{ marginTop: 16 }}>
        <SectionLabel title="Settings" />
        <Row
          label="Haptics"
          right={<Switch value={hapticsOn} onValueChange={setHaptics} trackColor={{ true: colors.forest, false: colors.hairline }} thumbColor={hapticsOn ? colors.lime : colors.card} accessibilityLabel="Haptics" />}
        />
        <Row label={restoring ? 'Restoring…' : 'Restore purchases'} onPress={restore} />
        <Row
          label="Clear history"
          onPress={() => Alert.alert('Clear history?', 'Removes recent routines and your stats. Favorites stay.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Clear', style: 'destructive', onPress: clearHistory }])}
        />
        <Row label="Terms" onPress={() => void Linking.openURL(TERMS_URL)} />
        <Row label="Privacy" onPress={() => void Linking.openURL(PRIVACY_URL)} />
      </View>

      <Text variant="caption" color={colors.mutedText} style={{ marginTop: 24 }}>{DISCLAIMER}</Text>
    </Screen>
  );
}
