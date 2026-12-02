import { View } from 'react-native';
import { areaTitle, getRoutine, KINDS, totalMinutes } from '../data/catalog';
import type { Area, Kind } from '../data/types';
import { colors, radius } from '../theme';
import { Disc } from './Disc';
import { ExerciseMedia } from './ExerciseMedia';
import { ArrowRight } from './Icon';
import { PressableScale } from './PressableScale';
import { Text } from './Text';

interface Props {
  kind: Kind;
  area: Area;
  title: string;
  onPress: () => void;
}

export function FeaturedCard({ kind, area, title, onPress }: Props) {
  const list = getRoutine(kind, area);
  const first = list[0];
  return (
    <PressableScale
      onPress={onPress}
      accessibilityLabel={`${title}. ${KINDS[kind].title}, ${areaTitle(area)}`}
      style={{
        borderRadius: radius.card,
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.hairline,
        overflow: 'hidden',
        flexDirection: 'row',
        minHeight: 208,
      }}
    >
      <View style={{ flex: 1, padding: 16, justifyContent: 'space-between' }}>
        <View style={{ gap: 8 }}>
          <Text variant="h1" style={{ fontSize: 34, lineHeight: 32 }}>
            {title}
          </Text>
          <View style={{ gap: 2 }}>
            {list.slice(0, 3).map((e, i) => (
              <Text key={e.id} variant="body" color={colors.mutedText} numberOfLines={1}>
                {String(i + 1).padStart(2, '0')}  {e.name}
              </Text>
            ))}
          </View>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Text variant="h2" style={{ fontSize: 36, lineHeight: 34 }}>
            {totalMinutes(list)}
            <Text variant="label" color={colors.mutedText}> MIN</Text>
          </Text>
          <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: colors.forest, alignItems: 'center', justifyContent: 'center', marginLeft: 'auto' }}>
            <ArrowRight size={20} color={colors.lime} weight="bold" />
          </View>
        </View>
      </View>
      <View style={{ width: 132, overflow: 'hidden' }}>
        {first ? <ExerciseMedia exercise={first} style={{ flex: 1 }} compact /> : null}
        <Disc size={96} color={colors.forest} style={{ top: -48, right: -48 }} />
      </View>
    </PressableScale>
  );
}
