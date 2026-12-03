import { Redirect, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { BackButton } from '../src/components/BackButton';
import { SettingsRows } from '../src/components/SettingsRows';
import { CourtLines } from '../src/components/CourtLines';
import { HighlightWord } from '../src/components/HighlightWord';
import { ArrowRight } from '../src/components/Icon';
import { PressableScale } from '../src/components/PressableScale';
import { Screen } from '../src/components/Screen';
import { Text } from '../src/components/Text';
import { FOCUS_ROWS, KINDS } from '../src/data/catalog';
import { openCoach } from '../src/lib/nav';
import { parseKind } from '../src/lib/params';
import { DEFAULT_PREF, prefKey, useAppStore } from '../src/store/useAppStore';
import { colors, radius } from '../src/theme';

export default function Category() {
  const params = useLocalSearchParams<{ kind?: string }>();
  const kind = parseKind(params.kind);
  const prefs = useAppStore((s) => s.prefs);
  const setPref = useAppStore((s) => s.setPref);
  if (!kind) return <Redirect href="/train" />;
  const info = KINDS[kind];

  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <BackButton />
        <Text variant="label" color={colors.mutedText}>Step 2 of 3</Text>
      </View>
      <View style={{ marginTop: 24, marginBottom: 20, gap: 4 }}>
        <Text variant="label" color={colors.mutedText}>{info.title}</Text>
        <Text variant="hero">Set it</Text>
        <HighlightWord>Up</HighlightWord>
      </View>

      <View style={{ gap: 12 }}>
        {FOCUS_ROWS[kind].map((row) => {
          const pref = prefs[prefKey(kind, row.id)] ?? DEFAULT_PREF;
          const level = row.easyOnly ? 'Easy' : pref.level;
          const open = () => openCoach({ kind, focus: row.id, level, minutes: pref.minutes });
          return (
            <View key={row.id} style={{ borderRadius: radius.card, borderWidth: 1, borderColor: colors.hairline, backgroundColor: colors.card, overflow: 'hidden' }}>
              <PressableScale
                onPress={open}
                accessibilityLabel={`${row.title}. ${row.blurb}`}
                style={{ flexDirection: 'row', alignItems: 'center', minHeight: 72, backgroundColor: info.color, paddingHorizontal: 16, overflow: 'hidden' }}
              >
                <CourtLines stroke={info.onColor === colors.ink ? 'rgba(20,32,26,0.12)' : colors.onDarkLine} court={false} />
                <View style={{ flex: 1, paddingVertical: 12 }}>
                  <Text variant="h2" color={info.onColor} style={{ fontSize: 28, lineHeight: 27 }}>{row.title}</Text>
                  <Text variant="caption" color={info.onColor} style={{ opacity: 0.85 }}>{row.blurb}</Text>
                </View>
                <ArrowRight size={22} color={info.onColor} weight="bold" />
              </PressableScale>
              <View style={{ padding: 12 }}>
                <SettingsRows
                  level={level}
                  minutes={pref.minutes}
                  easyOnly={row.easyOnly}
                  onLevel={(l) => setPref(kind, row.id, { level: l })}
                  onMinutes={(m) => setPref(kind, row.id, { minutes: m })}
                />
              </View>
            </View>
          );
        })}
      </View>
    </Screen>
  );
}
