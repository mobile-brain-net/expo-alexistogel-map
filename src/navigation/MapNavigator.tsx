import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { MapFoldScreen } from '../screens/MapFoldScreen';
import { MapRecordScreen } from '../screens/MapRecordScreen';
import { MapRouteScreen } from '../screens/MapRouteScreen';
import { MapWalkScreen } from '../screens/MapWalkScreen';
import { mapColors } from '../theme/mapColors';

export type MapStackParamList = {
  MapFold: undefined;
  MapWalk: undefined;
  MapRoute: undefined;
  MapRecord: undefined;
};

const Stack = createNativeStackNavigator<MapStackParamList>();

const mapTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: mapColors.field,
    card: mapColors.field,
    primary: mapColors.gold,
    text: mapColors.mark,
    border: mapColors.gold,
    notification: mapColors.gold,
  },
};

export function MapNavigator() {
  return (
    <NavigationContainer theme={mapTheme}>
      <Stack.Navigator
        initialRouteName="MapFold"
        screenOptions={{
          headerStyle: { backgroundColor: mapColors.field },
          headerTintColor: mapColors.mark,
          headerTitleStyle: { fontWeight: '700' },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: mapColors.field },
        }}
      >
        <Stack.Screen
          name="MapFold"
          component={MapFoldScreen}
          options={{ title: 'Alexistogel map fold' }}
        />
        <Stack.Screen name="MapWalk" component={MapWalkScreen} options={{ title: 'Walk' }} />
        <Stack.Screen name="MapRoute" component={MapRouteScreen} options={{ title: 'Route' }} />
        <Stack.Screen name="MapRecord" component={MapRecordScreen} options={{ title: 'Map record' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
