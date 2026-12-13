import { StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

import { renderMapRecordPage, useMapFold } from '../map';
import { mapColors } from '../theme/mapColors';

export function MapRecordScreen() {
  const { namedPaths, ink, walkByPath } = useMapFold();
  const html = renderMapRecordPage({ namedPaths, ink, walkByPath });

  return (
    <WebView
      source={{ html }}
      originWhitelist={['about:blank']}
      javaScriptEnabled={false}
      domStorageEnabled={false}
      setSupportMultipleWindows={false}
      allowFileAccess={false}
      onShouldStartLoadWithRequest={(request) => request.url === 'about:blank'}
      style={styles.page}
    />
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: mapColors.field,
  },
});
