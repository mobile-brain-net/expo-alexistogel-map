import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MapFoldView, commitMapLeg, pathTitle, replaceMapLeg, selectMapLeg, useMapFold } from '../map';
import type { MapStackParamList } from '../navigation/MapNavigator';
import { mapInk } from '../theme/mapInk';
type Props = NativeStackScreenProps<MapStackParamList, 'MapFold'>;
export function MapFoldScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { legs, selectedId, committedPath } = useMapFold();
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: insets.bottom + 28 }}>
      <MapFoldView legs={legs} />
      <View style={styles.content}>
        <Text style={styles.lead}>Three paths are already on the fold, drawn faint. Commit the next leg and that path goes to ink.</Text>
        <Text style={styles.count}>{committedPath ? `${pathTitle(committedPath)} in ink` : 'All paths faint'}</Text>
        {legs.map((leg) => (
          <Pressable key={leg.id} accessibilityRole="button" onPress={() => selectMapLeg(leg.id)} style={[styles.chip, selectedId === leg.id && styles.chipOn]}>
            <Text style={[styles.chipText, selectedId === leg.id && styles.chipTextOn]}>{pathTitle(leg.pathName)} · {leg.state}</Text>
          </Pressable>
        ))}
        <Pressable accessibilityRole="button" onPress={() => commitMapLeg()} style={styles.primary}><Text style={styles.primaryLabel}>Commit this leg to ink</Text></Pressable>
        <Pressable accessibilityRole="button" onPress={() => replaceMapLeg()} style={styles.secondary}><Text style={styles.secondaryLabel}>Replace the leg</Text></Pressable>
        <Pressable accessibilityRole="button" onPress={() => navigation.navigate('WalkList')} style={styles.link}><Text style={styles.linkLabel}>Open walk list</Text></Pressable>
        <Pressable accessibilityRole="button" onPress={() => navigation.navigate('RouteAlone')} style={styles.link}><Text style={styles.linkLabel}>Open route alone</Text></Pressable>
        <Pressable accessibilityRole="button" onPress={() => navigation.navigate('MapRecord')} style={styles.record}><Text style={styles.recordLabel}>Open map record</Text></Pressable>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: mapInk.field },
  content: { paddingHorizontal: 20, paddingTop: 12, gap: 10 },
  lead: { color: mapInk.muted, fontSize: 15, lineHeight: 22 },
  count: { color: mapInk.mark, fontWeight: '700', fontSize: 16 },
  chip: { borderWidth: 1, borderColor: mapInk.faint, padding: 12, borderRadius: 8 },
  chipOn: { backgroundColor: mapInk.ink },
  chipText: { color: mapInk.mark },
  chipTextOn: { color: mapInk.field, fontWeight: '700' },
  primary: { backgroundColor: mapInk.ink, padding: 14, borderRadius: 10, alignItems: 'center' },
  primaryLabel: { color: mapInk.field, fontWeight: '700' },
  secondary: { borderWidth: 1, borderColor: mapInk.muted, padding: 14, borderRadius: 10, alignItems: 'center' },
  secondaryLabel: { color: mapInk.mark, fontWeight: '600' },
  link: { paddingVertical: 10 },
  linkLabel: { color: mapInk.mark, fontSize: 16 },
  record: { paddingVertical: 10 },
  recordLabel: { color: mapInk.ink, fontSize: 16, fontWeight: '600' },
});
