import { useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BackButton } from '../src/components/BackButton';
import { Button } from '../src/components/Button';
import { SettingsRows } from '../src/components/SettingsRows';
import { CourtLines } from '../src/components/CourtLines';
import { Disc } from '../src/components/Disc';
import { ExerciseCard } from '../src/components/ExerciseCard';
import { HighlightWord } from '../src/components/HighlightWord';
import { MusicNotes, Play, SpeakerHigh, SpeakerSlash } from '../src/components/Icon';
import { PressableScale } from '../src/components/PressableScale';
import { Screen } from '../src/components/Screen';
import { Text } from '../src/components/Text';
import { focusRow, focusTitle, KINDS } from '../src/data/catalog';
import { MUSIC_TRACKS } from '../src/data/music';
import { buildSession, fmtClock } from '../src/data/session';
import { select } from '../src/lib/haptics';
import { startNow } from '../src/lib/nav';
import { parseConfig } from '../src/lib/params';
import { useAppStore } from '../src/store/useAppStore';
import { colors, HIT, radius, SCREEN_PADDING } from '../src/theme';

function Toggle({ label, on, onPress, children }: { label: string; on: boolean; onPress: () => void; children: React.ReactNode }) {
  return (
    <PressableScale
      haptic={false}
      onPress={() => {
        select();
        onPress();
      }}
      accessibilityRole="switch"
      accessibilityState={{ checked: on }}
      accessibilityLabel={label}
      style={{ alignItems: 'center', gap: 4, minWidth: HIT + 12 }}
    >
      <View style={{ width: HIT + 4, height: HIT + 4, borderRadius: (HIT + 4) / 2, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: on ? colors.lime : colors.onDarkLine, backgroundColor: on ? 'rgba(203,229,58,0.12)' : 'transparent' }}>
        {children}
      </View>
      <Text variant="caption" color={on ? colors.lime : colors.onDarkMuted}>{label}</Text>
    </PressableScale>
  );
}

export default function Coach() {
  const raw = useLocalSearchParams<{ kind?: string; focus?: string; level?: string; min?: string }>();
  const insets = useSafeAreaInsets();
  const initial = useMemo(() => parseConfig(raw), [raw.kind, raw.focus, raw.level, raw.min]); // eslint-disable-line react-hooks/exhaustive-deps
  const [level, setLevel] = useState(initial.level);
  const [minutes, setMinutes] = useState(initial.minutes);
  const setPref = useAppStore((s) => s.setPref);
  const favorites = useAppStore((s) => s.favorites);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);
  const coachVoice = useAppStore((s) => s.coachVoice);
  const setCoachVoice = useAppStore((s) => s.setCoachVoice);
  const musicOn = useAppStore((s) => s.musicOn);
  const setMusic = useAppStore((s) => s.setMusic);

  const row = focusRow(initial.kind, initial.focus);
  const config = { ...initial, level: row?.easyOnly ? ('Easy' as const) : level, minutes };
  const session = useMemo(() => buildSession(config), [config.kind, config.focus, config.level, config.minutes]); // eslint-disable-line react-hooks/exhaustive-deps
  const info = KINDS[config.kind];
  const list = session.slots.slice(0, session.unique);

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <Screen contentStyle={{ paddingBottom: 140 + insets.bottom }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <BackButton />
          <Text variant="label" color={colors.mutedText}>Step 3 of 3</Text>
        </View>
        <View style={{ marginTop: 24, gap: 4 }}>
          <Text variant="label" color={colors.mutedText}>{info.title}</Text>
          <HighlightWord variant="h1">{focusTitle(config.kind, config.focus)}</HighlightWord>
        </View>

        {/* Intensity and duration */}
        <View style={{ marginTop: 20, padding: 12, borderRadius: radius.card, borderWidth: 1, borderColor: colors.hairline, backgroundColor: colors.card }}>
          <SettingsRows
            level={config.level}
            minutes={minutes}
            easyOnly={row?.easyOnly}
            onLevel={(l) => { setLevel(l); setPref(config.kind, config.focus, { level: l }); }}
            onMinutes={(m) => { setMinutes(m); setPref(config.kind, config.focus, { minutes: m }); }}
          />
        </View>

        {/* Timer card */}
        <View style={{ marginTop: 12, borderRadius: radius.card, backgroundColor: colors.forest, padding: 20, overflow: 'hidden' }}>
          <CourtLines />
          <Disc size={180} color={colors.lime} style={{ right: -90, top: -40 }} />
          <Text variant="label" color={colors.lime}>Total time</Text>
          <Text variant="numeral" color={colors.white} style={{ fontSize: 84, lineHeight: 80 }}>{fmtClock(session.totalSeconds)}</Text>
          <Text variant="bodyStrong" color={colors.onDarkMuted} style={{ marginTop: 4 }}>
            {session.unique} exercises{session.rounds > 1 ? ` × ${session.rounds} rounds` : ''}
          </Text>
          <Text variant="caption" color={colors.onDarkMuted}>
            {session.work} sec work{session.rest ? ` · ${session.rest} sec rest` : ''}
          </Text>
          <View style={{ flexDirection: 'row', gap: 16, marginTop: 16 }}>
            {MUSIC_TRACKS.length > 0 ? (
              <Toggle label="Music" on={musicOn} onPress={() => setMusic(!musicOn)}>
                <MusicNotes size={22} color={musicOn ? colors.lime : colors.onDarkMuted} weight="fill" />
              </Toggle>
            ) : null}
            <Toggle label="Coach voice" on={coachVoice} onPress={() => setCoachVoice(!coachVoice)}>
              {coachVoice ? <SpeakerHigh size={22} color={colors.lime} weight="fill" /> : <SpeakerSlash size={22} color={colors.onDarkMuted} weight="fill" />}
            </Toggle>
          </View>
        </View>

        <View style={{ marginTop: 20, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <Text variant="label">Workout ({minutes} min) · {session.unique} exercises</Text>
        </View>
        <View style={{ gap: 12 }}>
          {list.map((slot, i) => (
            <ExerciseCard
              key={`${slot.exercise.id}-${i}`}
              slot={slot}
              index={i}
              favorite={favorites.includes(slot.exercise.id)}
              onToggleFavorite={() => toggleFavorite(slot.exercise.id)}
            />
          ))}
        </View>
      </Screen>

      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: colors.forest, borderTopLeftRadius: radius.sheet, borderTopRightRadius: radius.sheet, paddingHorizontal: SCREEN_PADDING, paddingTop: 16, paddingBottom: insets.bottom + 16 }}>
        <Button label="Start workout" onPress={() => startNow(config)} icon={<Play size={24} color={colors.ink} weight="fill" />} />
      </View>
    </View>
  );
}
