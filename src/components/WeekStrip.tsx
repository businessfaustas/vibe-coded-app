import { View } from 'react-native';
import type { SessionLog } from '../store/useAppStore';
import { colors, radius } from '../theme';
import { Check } from './Icon';
import { Text } from './Text';

const LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString();

/** Monday-first week. A circle fills lime on every day you finished at least one session. */
export function WeekStrip({ sessions }: { sessions: SessionLog[] }) {
  const now = new Date();
  const monday = new Date(now);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(now.getDate() - ((now.getDay() + 6) % 7));

  const days = LABELS.map((label, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return { label, date: d, done: sessions.some((s) => sameDay(new Date(s.at), d)), today: sameDay(d, now) };
  });
  const count = days.filter((d) => d.done).length;

  return (
    <View
      style={{ borderRadius: radius.card, borderWidth: 1, borderColor: colors.hairline, backgroundColor: colors.card, padding: 16, gap: 12 }}
      accessibilityLabel={`${count} of 7 days trained this week`}
    >
      <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' }}>
        <Text variant="h1" style={{ fontSize: 36, lineHeight: 34 }}>
          {count}
          <Text variant="h3" color={colors.mutedText}> / 7 days</Text>
        </Text>
        <Text variant="caption" color={colors.mutedText}>{count === 0 ? 'Start the week' : 'Keep it going'}</Text>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        {days.map((d, i) => (
          <View key={i} style={{ alignItems: 'center', gap: 6 }}>
            <View
              style={{
                width: 38,
                height: 38,
                borderRadius: 19,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: d.done ? colors.lime : 'transparent',
                borderWidth: d.done ? 0 : 1.5,
                borderColor: d.today ? colors.ink : colors.hairline,
              }}
            >
              {d.done ? <Check size={18} color={colors.ink} weight="bold" /> : null}
            </View>
            <Text variant="label" color={d.today ? colors.ink : colors.mutedText} style={{ fontSize: 11 }}>{d.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
