import { View } from 'react-native';
import type { Slot } from '../data/session';
import type { Difficulty } from '../data/types';
import { tap } from '../lib/haptics';
import { colors, HIT, radius } from '../theme';
import { ExerciseMedia } from './ExerciseMedia';
import { Heart, Play } from './Icon';
import { PressableScale } from './PressableScale';
import { Text } from './Text';

const LEVEL: Record<Difficulty, number> = { Easy: 1, Medium: 2, Hard: 3 };

export function DifficultyDots({ level }: { level: Difficulty }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }} accessibilityLabel={`Difficulty ${level}`}>
      <View style={{ flexDirection: 'row', gap: 3 }}>
        {[1, 2, 3].map((n) => (
          <View key={n} style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: n <= LEVEL[level] ? colors.ink : colors.hairline }} />
        ))}
      </View>
      <Text variant="caption" color={colors.mutedText}>{level}</Text>
    </View>
  );
}

interface Props {
  slot: Slot;
  index: number;
  favorite: boolean;
  onToggleFavorite: () => void;
  onPress?: () => void;
}

/** One exercise in a workout list: thumbnail with play badge, name, work time, favorite. */
export function ExerciseCard({ slot, index, favorite, onToggleFavorite, onPress }: Props) {
  const e = slot.exercise;
  const cardStyle = { flexDirection: 'row', gap: 12, padding: 8, minHeight: 96, borderRadius: radius.card, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.hairline } as const;
  // A plain View when the card itself isn't tappable, so the heart button is not nested in another button.
  const Shell = ({ children }: { children: React.ReactNode }) =>
    onPress ? (
      <PressableScale onPress={onPress} accessibilityLabel={`${index + 1}. ${e.name}, ${slot.work} seconds`} style={cardStyle}>
        {children}
      </PressableScale>
    ) : (
      <View style={cardStyle}>{children}</View>
    );
  return (
    <Shell>
      <View style={{ width: 96, borderRadius: 10, overflow: 'hidden' }}>
        <ExerciseMedia exercise={e} compact style={{ flex: 1 }} />
        <View style={{ position: 'absolute', right: 6, bottom: 6, width: 24, height: 24, borderRadius: 12, backgroundColor: colors.forest, alignItems: 'center', justifyContent: 'center' }}>
          <Play size={12} color={colors.lime} weight="fill" />
        </View>
      </View>
      <View style={{ flex: 1, justifyContent: 'space-between', paddingVertical: 2 }}>
        <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <View style={{ flex: 1 }}>
            <Text variant="label" color={colors.mutedText} style={{ fontSize: 11 }}>{String(index + 1).padStart(2, '0')}</Text>
            <Text variant="h2" style={{ fontSize: 24, lineHeight: 23 }} numberOfLines={2}>{e.name}</Text>
          </View>
          <PressableScale
            haptic={false}
            onPress={() => {
              tap();
              onToggleFavorite();
            }}
            accessibilityLabel={favorite ? 'Remove from saved' : 'Save exercise'}
            accessibilityState={{ selected: favorite }}
            style={{ width: HIT, height: HIT, marginTop: -8, marginRight: -8, alignItems: 'center', justifyContent: 'center' }}
          >
            <Heart size={22} color={favorite ? colors.coralText : colors.mutedText} weight={favorite ? 'fill' : 'regular'} />
          </PressableScale>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text variant="bodyStrong">
            {slot.work} sec{e.perSide ? <Text variant="caption" color={colors.mutedText}> · both sides</Text> : null}
          </Text>
          <DifficultyDots level={e.difficulty} />
        </View>
      </View>
    </Shell>
  );
}
