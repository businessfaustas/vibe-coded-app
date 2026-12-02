import { StyleSheet } from 'react-native';
import Svg, { Line, Path } from 'react-native-svg';
import { colors } from '../theme';

interface Props {
  stroke?: string;
  /** Show the court outline on top of the diagonal lanes. */
  court?: boolean;
}

/** Thin diagonal track lanes plus a perspective court outline. Decorative only. */
export function CourtLines({ stroke = colors.onDarkLine, court = true }: Props) {
  const lanes = Array.from({ length: 9 }, (_, i) => i);
  return (
    <Svg
      style={StyleSheet.absoluteFill}
      viewBox="0 0 400 420"
      preserveAspectRatio="xMidYMid slice"
      pointerEvents="none"
    >
      {lanes.map((i) => (
        <Line key={i} x1={-120 + i * 62} y1={440} x2={140 + i * 62} y2={-20} stroke={stroke} strokeWidth={1} />
      ))}
      {court && (
        <>
          <Path d="M24 372 L392 372 L336 214 L84 214 Z" stroke={stroke} strokeWidth={1.5} fill="none" />
          <Line x1={208} y1={372} x2={210} y2={214} stroke={stroke} strokeWidth={1.5} />
          <Line x1={54} y1={292} x2={364} y2={292} stroke={stroke} strokeWidth={1.5} />
        </>
      )}
    </Svg>
  );
}
