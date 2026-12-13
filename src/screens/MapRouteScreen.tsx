import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { RouteAloneView, useMapFold } from '../map';
import { mapColors } from '../theme/mapColors';

export function MapRouteScreen() {
  const insets = useSafeAreaInsets();
  const { namedPaths, ink } = useMapFold();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
    >
      <RouteAloneView namedPaths={namedPaths} ink={ink} />
      <View style={styles.copy}>
        <Text style={styles.lead}>{ink.length === 0 ? 'No route in ink yet' : 'Route alone'}</Text>
        <Text style={styles.sub}>
          Faint paths stay off this screen. Only legs that were committed to ink are drawn.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: mapColors.field,
  },
  copy: {
    paddingHorizontal: 20,
    marginTop: 8,
  },
  lead: {
    color: mapColors.mark,
    fontSize: 22,
    fontWeight: '700',
  },
  sub: {
    color: mapColors.gold,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },
});
