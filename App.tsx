import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { hydrateMapFold } from './src/map/mapStore';
import { MapNavigator } from './src/navigation/MapNavigator';
import { mapInk } from './src/theme/mapInk';
export default function App() {
  const [open, setOpen] = useState(false);
  useEffect(() => { let live = true; hydrateMapFold().finally(() => { if (live) setOpen(true); }); return () => { live = false; }; }, []);
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        {open ? <MapNavigator /> : <View style={styles.boot}><ActivityIndicator color={mapInk.mark} /></View>}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
const styles = StyleSheet.create({ root: { flex: 1, backgroundColor: mapInk.field }, boot: { flex: 1, backgroundColor: mapInk.field, alignItems: 'center', justifyContent: 'center' } });
