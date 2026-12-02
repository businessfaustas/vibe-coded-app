import { View } from 'react-native';
import { amountLabel } from '../data/catalog';
import type { Difficulty, Exercise } from '../data/types';
import { colors, HIT, radius } from '../theme';
import { tap } from '../lib/haptics';
import { ExerciseMedia } from './ExerciseMedia';
import { Heart } from './Icon';
import { PressableScale } from './PressableScale';
import { Text } from './Text';

interface Props {
  exercise: Exercise;
  index: number;
  favorite: boolean;
  onToggleFavorite: () => void;
  onPress?: () => void;
}

const LEVEL: Record<Difficulty, number> = { Easy: 1, Medium: 2, Hard: 3 };

export function DifficultyDots({ level }: { level: Difficulty }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }} accessibilityLabel={`Difficulty ${level}`}>
      <View style={{ flexDirection: 'row', gap: 3 }}>
        {[1, 2, 3].map((n) => (
          <View key={n} style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: n <= LEVEL[level] ? colors.ink : colors.hairline }} />
        ))}
      </View>
      <Text variant="caption" color={colors.mutedText}>
        {level}
      </Text>
    </View>
  );
}

/** Alternates the media side with the index so a list never reads as one repeated block. */
export function ExerciseCard({ exercise, index, favorite, onToggleFavorite, onPress }: Props) {
  const flip = index % 2 === 1;
  const media = (
    <ExerciseMedia
      exercise={exercise}
      compact
      style={{ width: 104, alignSelf: 'stretch', borderRadius: 10 }}
    />
  );
  return (
    <PressableScale
      onPress={onPress}
      disabled={!onPress}
      accessibilityLabel={`${exercise.name}, ${amountLabel(exercise)}${exercise.perSide ? ' each side' : ''}, ${exercise.difficulty}`}
      style={{
        flexDirection: flip ? 'row-reverse' : 'row',
        gap: 12,
        padding: 8,
        minHeight: 128,
        borderRadius: radius.card,
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.hairline,
      }}
    >
      {media}
      <View style={{ flex: 1, justifyContent: 'space-between', paddingVertical: 4 }}>
        <View>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <Text variant="label" color={colors.mutedText} style={{ fontSize: 11, marginTop: 4 }}>
              {String(index + 1).padStart(2, '0')}
            </Text>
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
          <Text variant="h2" style={{ fontSize: 26, lineHeight: 25, marginTop: -6 }} numberOfLines={2}>
            {exercise.name}
          </Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text variant="bodyStrong">
            {amountLabel(exercise)}
            {exercise.perSide ? <Text variant="caption" color={colors.mutedText}> each</Text> : null}
          </Text>
          <DifficultyDots level={exercise.difficulty} />
        </View>
      </View>
    </PressableScale>
  );
}
