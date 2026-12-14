import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MapFoldScreen } from '../screens/MapFoldScreen';
import { WalkListScreen } from '../screens/WalkListScreen';
import { RouteAloneScreen } from '../screens/RouteAloneScreen';
import { MapRecordScreen } from '../screens/MapRecordScreen';
import { mapInk } from '../theme/mapInk';

export type MapStackParamList = { MapFold: undefined; WalkList: undefined; RouteAlone: undefined; MapRecord: undefined };
const Stack = createNativeStackNavigator<MapStackParamList>();
const theme = { ...DarkTheme, colors: { ...DarkTheme.colors, background: mapInk.field, card: mapInk.field, primary: mapInk.mark, text: mapInk.mark, border: mapInk.mark, notification: mapInk.mark } };
export function MapNavigator() {
  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator initialRouteName="MapFold" screenOptions={{ headerStyle: { backgroundColor: mapInk.field }, headerTintColor: mapInk.mark, headerTitleStyle: { fontWeight: '700' }, headerShadowVisible: false, contentStyle: { backgroundColor: mapInk.field } }}>
        <Stack.Screen name="MapFold" component={MapFoldScreen} options={{ title: 'Alexistogel map fold' }} />
        <Stack.Screen name="WalkList" component={WalkListScreen} options={{ title: 'Walk' }} />
        <Stack.Screen name="RouteAlone" component={RouteAloneScreen} options={{ title: 'Route' }} />
        <Stack.Screen name="MapRecord" component={MapRecordScreen} options={{ title: 'Map record' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
