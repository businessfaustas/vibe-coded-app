import { View } from 'react-native';
import { monthGrid } from '../lib/stats';
import type { SessionLog } from '../store/useAppStore';
import { colors, radius } from '../theme';
import { Text } from './Text';

/** Month grid. Days with a finished session fill lime; today gets an ink ring. */
export function MonthCalendar({ sessions }: { sessions: SessionLog[] }) {
  const now = new Date();
  const cells = monthGrid(sessions, now);
  const done = cells.filter((c) => c.done).length;
  const rows: typeof cells[] = [];
  for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));
  const last = rows[rows.length - 1];
  while (last && last.length < 7) last.push({ day: null, done: false, today: false });

  return (
    <View style={{ backgroundColor: colors.card, borderRadius: radius.card, borderWidth: 1, borderColor: colors.hairline, padding: 16, gap: 12 }}>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' }}>
        <Text variant="h1" style={{ fontSize: 34, lineHeight: 32 }}>{now.toLocaleDateString('en-US', { month: 'long' })}</Text>
        <Text variant="caption" color={colors.mutedText}>{done} {done === 1 ? 'day' : 'days'} primed</Text>
      </View>
      <View style={{ flexDirection: 'row' }}>
        {'MTWTFSS'.split('').map((l, i) => (
          <Text key={i} variant="label" color={colors.mutedText} style={{ flex: 1, textAlign: 'center', fontSize: 11 }}>{l}</Text>
        ))}
      </View>
      {rows.map((row, r) => (
        <View key={r} style={{ flexDirection: 'row' }}>
          {row.map((c, i) => (
            <View key={i} style={{ flex: 1, alignItems: 'center' }}>
              {c.day === null ? (
                <View style={{ width: 36, height: 36 }} />
              ) : (
                <View
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 18,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: c.done ? colors.lime : 'transparent',
                    borderWidth: c.today ? 2 : 0,
                    borderColor: colors.ink,
                  }}
                >
                  <Text variant="bodyStrong" color={c.done || c.today ? colors.ink : colors.mutedText}>{c.day}</Text>
                </View>
              )}
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}
