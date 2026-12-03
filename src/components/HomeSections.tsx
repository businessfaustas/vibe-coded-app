import { router } from 'expo-router';
import { View } from 'react-native';
import { WEEKLY_GOAL } from '../constants';
import { amountLabel, areaTitle, KINDS } from '../data/catalog';
import { dayIndex } from '../data/coach';
import { EXERCISES } from '../data/exercises';
import { dayLabel, last7Days, mmss, mondayOf, sessionsSince, totals } from '../lib/stats';
import { openExercise } from '../lib/nav';
import type { SessionLog } from '../store/useAppStore';
import { colors, radius } from '../theme';
import { DifficultyDots } from './ExerciseCard';
import { ExerciseMedia } from './ExerciseMedia';
import { Check, Clock, Flame, Lightning } from './Icon';
import { PressableScale } from './PressableScale';
import { ProgressRing } from './ProgressRing';
import { Text } from './Text';

/** Dark card: goal ring plus this week's three totals. */
export function ProgressCard({ sessions }: { sessions: SessionLog[] }) {
  const week = totals(sessionsSince(sessions, mondayOf()));
  const left = Math.max(0, WEEKLY_GOAL - week.sessions);
  const stats = [
    { Icon: Flame, n: week.sessions, l: 'Sessions' },
    { Icon: Clock, n: week.minutes, l: 'Minutes' },
    { Icon: Lightning, n: week.moves, l: 'Moves' },
  ];
  return (
    <View style={{ backgroundColor: colors.forest, borderRadius: radius.card, padding: 16, gap: 16 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
        <ProgressRing value={week.sessions} goal={WEEKLY_GOAL} />
        <View style={{ flex: 1, gap: 4 }}>
          <Text variant="label" color={colors.lime}>Weekly goal</Text>
          <Text variant="h2" color={colors.white} style={{ fontSize: 28, lineHeight: 27 }}>
            {left === 0 ? 'Goal hit.' : `${left} to go`}
          </Text>
          <Text variant="body" color={colors.onDarkMuted}>
            {left === 0 ? 'Nice. Anything extra is a bonus.' : `Prime ${WEEKLY_GOAL} times this week.`}
          </Text>
        </View>
      </View>
      <View style={{ flexDirection: 'row', borderTopWidth: 1, borderTopColor: colors.onDarkLine, paddingTop: 12 }}>
        {stats.map(({ Icon, n, l }) => (
          <View key={l} style={{ flex: 1, alignItems: 'center', gap: 4 }}>
            <Icon size={18} color={colors.lime} weight="fill" />
            <Text variant="h2" color={colors.white} style={{ fontSize: 26, lineHeight: 25 }}>{n}</Text>
            <Text variant="caption" color={colors.onDarkMuted}>{l}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

/** Minutes primed per day over the last 7 days. */
export function WeekChart({ sessions }: { sessions: SessionLog[] }) {
  const days = last7Days(sessions);
  const max = Math.max(10, ...days.map((d) => d.minutes));
  const total = days.reduce((n, d) => n + d.minutes, 0);
  return (
    <View style={{ backgroundColor: colors.card, borderRadius: radius.card, borderWidth: 1, borderColor: colors.hairline, padding: 16, gap: 12 }} accessibilityLabel={`${total} minutes in the last 7 days`}>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' }}>
        <Text variant="h1" style={{ fontSize: 36, lineHeight: 34 }}>
          {total}
          <Text variant="h3" color={colors.mutedText}> min</Text>
        </Text>
        <Text variant="caption" color={colors.mutedText}>{total === 0 ? 'Nothing logged yet' : 'Last 7 days'}</Text>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 96 }}>
        {days.map((d, i) => (
          <View key={i} style={{ flex: 1, alignItems: 'center', justifyContent: 'flex-end', gap: 6, height: '100%' }}>
            <View
              style={{
                width: 24,
                height: Math.max(6, (d.minutes / max) * 72),
                borderRadius: 6,
                backgroundColor: d.minutes === 0 ? colors.hairline : d.today ? colors.lime : colors.forest,
                borderWidth: d.today && d.minutes > 0 ? 1.5 : 0,
                borderColor: colors.ink,
              }}
            />
            <Text variant="label" color={d.today ? colors.ink : colors.mutedText} style={{ fontSize: 11 }}>{d.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

/** One exercise per day, with its coaching cue and the common mistake. */
export function MoveOfTheDay() {
  const ex = EXERCISES[dayIndex() % EXERCISES.length];
  const k = KINDS[ex.kind];
  return (
    <PressableScale
      onPress={() => openExercise(ex.id, ex.kind)}
      accessibilityLabel={`Move of the day: ${ex.name}`}
      style={{ borderRadius: radius.card, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.hairline, overflow: 'hidden' }}
    >
      <View style={{ flexDirection: 'row' }}>
        <ExerciseMedia exercise={ex} compact style={{ width: 120, minHeight: 148 }} />
        <View style={{ flex: 1, padding: 16, gap: 6 }}>
          <Text variant="label" color={colors.mutedText} style={{ fontSize: 11 }}>{k.title} · {ex.areas.map(areaTitle).join(', ')}</Text>
          <Text variant="h2" style={{ fontSize: 26, lineHeight: 25 }} numberOfLines={2}>{ex.name}</Text>
          <Text variant="bodyStrong">
            {amountLabel(ex)}
            {ex.perSide ? <Text variant="caption" color={colors.mutedText}> each</Text> : null}
          </Text>
          <DifficultyDots level={ex.difficulty} />
        </View>
      </View>
      <View style={{ padding: 16, gap: 4, borderTopWidth: 1, borderTopColor: colors.hairline }}>
        <Text variant="body">{ex.cue}</Text>
        <Text variant="caption" color={colors.coralText} style={{ marginTop: 4 }}>Common mistake: {ex.mistake}</Text>
      </View>
    </PressableScale>
  );
}

/** Last three finished sessions. */
export function RecentWorkouts({ sessions }: { sessions: SessionLog[] }) {
  if (sessions.length === 0) {
    return (
      <View style={{ padding: 16, borderRadius: radius.card, borderWidth: 1, borderStyle: 'dashed', borderColor: colors.hairline, gap: 4 }}>
        <Text variant="h2">No sessions yet</Text>
        <Text variant="body" color={colors.mutedText}>Finish a routine and it shows up here.</Text>
      </View>
    );
  }
  return (
    <View style={{ gap: 8 }}>
      {sessions.slice(0, 3).map((s) => {
        const k = KINDS[s.kind];
        return (
          <PressableScale
            key={s.at}
            onPress={() => router.push({ pathname: '/routine', params: { kind: s.kind, area: s.area } })}
            accessibilityLabel={`${k.title} ${areaTitle(s.area)}, ${s.completed} moves, ${mmss(s.seconds)}`}
            style={{ flexDirection: 'row', alignItems: 'center', minHeight: 72, borderRadius: radius.card, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.hairline, overflow: 'hidden' }}
          >
            <View style={{ width: 8, alignSelf: 'stretch', backgroundColor: k.color }} />
            <View style={{ flex: 1, padding: 12 }}>
              <Text variant="h2" style={{ fontSize: 24, lineHeight: 24 }}>{k.title} · {areaTitle(s.area)}</Text>
              <Text variant="caption" color={colors.mutedText}>{s.completed} moves · {mmss(s.seconds)} · {dayLabel(s.at)}</Text>
            </View>
            <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: colors.lime, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
              <Check size={18} color={colors.ink} weight="bold" />
            </View>
          </PressableScale>
        );
      })}
    </View>
  );
}
