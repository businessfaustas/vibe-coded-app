import { VideoView, useVideoPlayer } from 'expo-video';
import { useEffect } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { EXERCISE_VIDEOS } from '../data/media';
import { motionFor } from '../data/motion';
import { MotionFigure } from './MotionFigure';
import { KINDS } from '../data/catalog';
import type { Exercise } from '../data/types';
import { colors } from '../theme';
import { CourtLines } from './CourtLines';
import { Text } from './Text';

interface Props {
  exercise: Exercise;
  style?: StyleProp<ViewStyle>;
  /** Smaller type for thumbnails. */
  compact?: boolean;
  playing?: boolean;
}

/** Looping MP4 when one is registered in data/media.ts, otherwise a designed colour-block placeholder. */
export function ExerciseMedia({ exercise, style, compact, playing = true }: Props) {
  const source = EXERCISE_VIDEOS[exercise.id];
  const motion = motionFor(exercise.id);
  const k = KINDS[exercise.cats[0]];
  if (source) return <Clip source={source} style={style} playing={playing} />;
  if (motion) {
    return (
      <View
        style={[{ overflow: 'hidden', backgroundColor: k.color }, style]}
        accessibilityLabel={`${exercise.name} animation`}
      >
        <CourtLines stroke={k.onColor === colors.ink ? 'rgba(20,32,26,0.12)' : colors.onDarkLine} court={!compact} />
        <View style={{ flex: 1, padding: compact ? 4 : 16 }}>
          <MotionFigure
            motion={motion}
            color={k.onColor}
            accent={colors.lime}
            playing={playing}
          />
        </View>
      </View>
    );
  }
  return (
    <Placeholder exercise={exercise} style={style} compact={compact} />
  );
}

function Clip({ source, style, playing }: { source: number; style?: StyleProp<ViewStyle>; playing: boolean }) {
  const player = useVideoPlayer(source, (p) => {
    p.loop = true;
    p.muted = true;
  });
  useEffect(() => {
    if (playing) player.play();
    else player.pause();
  }, [playing, player]);
  return (
    <View style={[{ overflow: 'hidden', backgroundColor: colors.forest }, style]}>
      <VideoView player={player} style={StyleSheet.absoluteFill} contentFit="cover" nativeControls={false} />
    </View>
  );
}

function Placeholder({ exercise, style, compact }: { exercise: Exercise; style?: StyleProp<ViewStyle>; compact?: boolean }) {
  const k = KINDS[exercise.cats[0]];
  return (
    <View
      style={[{ overflow: 'hidden', backgroundColor: k.color, justifyContent: 'flex-end', padding: compact ? 8 : 20 }, style]}
      accessibilityLabel={`${exercise.name} preview placeholder`}
    >
      <CourtLines stroke={k.onColor === colors.ink ? 'rgba(20,32,26,0.14)' : colors.onDarkLine} court={!compact} />
      <Text
        variant="h1"
        color={k.onColor}
        numberOfLines={compact ? 3 : 4}
        style={compact ? { fontSize: 15, lineHeight: 15 } : { fontSize: 44, lineHeight: 42 }}
      >
        {exercise.name}
      </Text>
    </View>
  );
}
