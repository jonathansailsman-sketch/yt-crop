import React from 'react';
import { StatusBar } from 'react-native';
import { WebView } from 'react-native-webview';
import html from './appHtml';

export default function App() {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#111" />
      <WebView
        style={{ flex: 1, backgroundColor: '#111', marginTop: StatusBar.currentHeight || 0 }}
        originWhitelist={['*']}
        source={{ html, baseUrl: 'https://www.youtube.com' }}
        javaScriptEnabled
        domStorageEnabled
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        allowsFullscreenVideo={false}
        setSupportMultipleWindows={false}
        overScrollMode="never"
      />
    </>
  );
}
