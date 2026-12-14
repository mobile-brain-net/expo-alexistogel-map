import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RouteAloneView, useMapFold } from '../map';
import type { MapStackParamList } from '../navigation/MapNavigator';
import { mapInk } from '../theme/mapInk';
type Props = NativeStackScreenProps<MapStackParamList, 'RouteAlone'>;
export function RouteAloneScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { legs, selectedId } = useMapFold();
  const leg = legs.find((l) => l.state === 'ink') ?? legs.find((l) => l.id === selectedId) ?? null;
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: insets.bottom + 28 }}>
      <RouteAloneView leg={leg} />
      <Pressable accessibilityRole="button" onPress={() => navigation.navigate('WalkList')} style={styles.link}><Text style={styles.linkLabel}>Open walk list</Text></Pressable>
      <Pressable accessibilityRole="button" onPress={() => navigation.navigate('MapRecord')} style={styles.link}><Text style={styles.recordLabel}>Open map record</Text></Pressable>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: mapInk.field },
  link: { paddingHorizontal: 20, paddingVertical: 12 },
  linkLabel: { color: mapInk.mark, fontSize: 16 },
  recordLabel: { color: mapInk.ink, fontSize: 16, fontWeight: '600' },
});
