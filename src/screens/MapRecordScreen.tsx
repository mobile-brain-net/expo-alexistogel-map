import { StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import { renderMapRecordPage, useMapFold } from '../map';
import { mapInk } from '../theme/mapInk';
export function MapRecordScreen() {
  const { legs } = useMapFold();
  return <WebView source={{ html: renderMapRecordPage(legs) }} originWhitelist={['about:blank']} javaScriptEnabled={false} domStorageEnabled={false} setSupportMultipleWindows={false} allowFileAccess={false} onShouldStartLoadWithRequest={(request) => request.url === 'about:blank'} style={styles.page} />;
}
const styles = StyleSheet.create({ page: { flex: 1, backgroundColor: mapInk.field } });
