import { View } from 'react-native';
import { areaTitle, getRoutine, KINDS, totalMinutes } from '../data/catalog';
import type { Area, Kind } from '../data/types';
import { colors, radius } from '../theme';
import { Disc } from './Disc';
import { Play } from './Icon';
import { PressableScale } from './PressableScale';
import { Text } from './Text';

interface Props {
  kind: Kind;
  area: Area;
  onPress: () => void;
}

export function ContinueCard({ kind, area, onPress }: Props) {
  const list = getRoutine(kind, area);
  const k = KINDS[kind];
  return (
    <PressableScale
      onPress={onPress}
      accessibilityLabel={`Continue ${k.title} ${areaTitle(area)}`}
      style={{
        height: 112,
        borderRadius: radius.card,
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.hairline,
        overflow: 'hidden',
        justifyContent: 'center',
        paddingLeft: 16,
        paddingRight: 96,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: k.color }} />
        <Text variant="label" color={colors.mutedText} style={{ fontSize: 11 }}>
          {k.title}
        </Text>
      </View>
      <Text variant="h1" style={{ fontSize: 36, lineHeight: 34, marginTop: 4 }} numberOfLines={1}>
        {areaTitle(area)}
      </Text>
      <Text variant="body" color={colors.mutedText} style={{ marginTop: 4 }}>
        {list.length} moves · {totalMinutes(list)} min
      </Text>
      <Disc size={150} color={colors.lime} style={{ right: -50, top: -19 }} />
      <View style={{ position: 'absolute', right: 20, top: 0, bottom: 0, justifyContent: 'center' }}>
        <Play size={28} color={colors.ink} weight="fill" />
      </View>
    </PressableScale>
  );
}
