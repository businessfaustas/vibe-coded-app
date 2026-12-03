import { useEffect } from 'react';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedProps,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Line } from 'react-native-svg';
import { JOINTS, type Motion, type Pose } from '../data/motion';

const ALine = Animated.createAnimatedComponent(Line);
const ACircle = Animated.createAnimatedComponent(Circle);

type J = (typeof JOINTS)[number];
const BONES: [J, J, boolean][] = [
  ['p', 'k2', true], ['k2', 'a2', true], ['s', 'e2', true], ['e2', 'w2', true],
  ['s', 'p', false], ['p', 'k1', false], ['k1', 'a1', false], ['s', 'e1', false], ['e1', 'w1', false],
];

function Bone({ from, to, far, a, b, t, color }: { from: J; to: J; far: boolean; a: Pose; b: Pose; t: { value: number }; color: string }) {
  const props = useAnimatedProps(() => ({
    x1: a[from][0] + (b[from][0] - a[from][0]) * t.value,
    y1: a[from][1] + (b[from][1] - a[from][1]) * t.value,
    x2: a[to][0] + (b[to][0] - a[to][0]) * t.value,
    y2: a[to][1] + (b[to][1] - a[to][1]) * t.value,
  }));
  return <ALine animatedProps={props} stroke={color} strokeWidth={4.4} strokeLinecap="round" opacity={far ? 0.5 : 1} />;
}

interface Props {
  motion: Motion;
  color: string;
  accent: string;
  playing?: boolean;
}

/** Stick-figure loop drawn in SVG; eases between two key poses. */
export function MotionFigure({ motion, color, accent, playing = true }: Props) {
  const reduced = useReducedMotion();
  const t = useSharedValue(0);
  useEffect(() => {
    cancelAnimation(t);
    if (!playing || reduced) {
      t.value = reduced ? 1 : t.value;
      return;
    }
    t.value = withRepeat(withTiming(1, { duration: motion.ms, easing: Easing.inOut(Easing.quad) }), -1, true);
    return () => cancelAnimation(t);
  }, [playing, reduced, motion, t]);

  const head = useAnimatedProps(() => ({
    cx: motion.a.h[0] + (motion.b.h[0] - motion.a.h[0]) * t.value,
    cy: motion.a.h[1] + (motion.b.h[1] - motion.a.h[1]) * t.value,
  }));

  return (
    <Svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet">
      <Line x1={4} y1={91.5} x2={96} y2={91.5} stroke={color} strokeWidth={1} opacity={0.35} />
      {BONES.map(([f, to, far]) => (
        <Bone key={`${f}${to}`} from={f} to={to} far={far} a={motion.a} b={motion.b} t={t} color={color} />
      ))}
      <ACircle animatedProps={head} r={6} fill={accent} stroke={color} strokeWidth={2} />
    </Svg>
  );
}
