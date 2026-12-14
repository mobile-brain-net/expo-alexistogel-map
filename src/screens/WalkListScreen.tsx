import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { pathTitle, useMapFold } from '../map';
import type { MapStackParamList } from '../navigation/MapNavigator';
import { mapInk } from '../theme/mapInk';
type Props = NativeStackScreenProps<MapStackParamList, 'WalkList'>;
export function WalkListScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { legs } = useMapFold();
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: insets.bottom + 28, paddingHorizontal: 20, paddingTop: 12 }}>
      <Text style={styles.lead}>Legs in order by path name.</Text>
      {legs.map((leg) => (
        <View key={leg.id} style={styles.row}>
          <Text style={styles.name}>{pathTitle(leg.pathName)}</Text>
          <Text style={styles.meta}>{leg.label} · {leg.state}</Text>
        </View>
      ))}
      <Pressable accessibilityRole="button" onPress={() => navigation.navigate('RouteAlone')} style={styles.link}><Text style={styles.linkLabel}>Open route alone</Text></Pressable>
      <Pressable accessibilityRole="button" onPress={() => navigation.navigate('MapRecord')} style={styles.link}><Text style={styles.recordLabel}>Open map record</Text></Pressable>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: mapInk.field },
  lead: { color: mapInk.muted, marginBottom: 12 },
  row: { borderBottomWidth: 1, borderBottomColor: '#3A1014', paddingVertical: 12 },
  name: { color: mapInk.mark, fontWeight: '700', fontSize: 16 },
  meta: { color: mapInk.muted, marginTop: 4 },
  link: { paddingVertical: 12 },
  linkLabel: { color: mapInk.mark, fontSize: 16 },
  recordLabel: { color: mapInk.ink, fontSize: 16, fontWeight: '600' },
});
