import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useMapFold } from '../map';
import { mapColors } from '../theme/mapColors';

export function MapWalkScreen() {
  const insets = useSafeAreaInsets();
  const { walkByPath, ink } = useMapFold();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 28 }]}
    >
      <Text style={styles.lead}>
        {ink.length === 0 ? 'Walk is empty' : `${ink.length} committed legs, listed by path name`}
      </Text>
      <Text style={styles.sub}>
        Each named path keeps its own legs in the order they went to ink. Faint paths still appear, with no legs.
      </Text>
      {walkByPath.map((group) => (
        <View key={group.pathId} style={styles.card}>
          <Text style={styles.pathName}>{group.pathName}</Text>
          {group.legs.length === 0 ? (
            <Text style={styles.empty}>Still faint</Text>
          ) : (
            group.legs.map((leg, index) => (
              <Text key={leg.id} style={styles.leg}>
                {index + 1}. {leg.legName}
              </Text>
            ))
          )}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: mapColors.field,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  lead: {
    color: mapColors.mark,
    fontSize: 24,
    fontWeight: '700',
  },
  sub: {
    color: mapColors.gold,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
    marginBottom: 18,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderColor: 'rgba(255,210,0,0.35)',
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 10,
  },
  pathName: {
    color: mapColors.gold,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
  },
  empty: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: 15,
  },
  leg: {
    color: mapColors.mark,
    fontSize: 16,
    marginTop: 4,
  },
});
