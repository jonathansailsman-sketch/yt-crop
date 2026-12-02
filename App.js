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
        source={{ html, baseUrl: 'https://yt-crop.example.com' }}
        javaScriptEnabled
        domStorageEnabled
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        allowsFullscreenVideo={false}
        userAgent="Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36"
        setSupportMultipleWindows={false}
        overScrollMode="never"
      />
    </>
  );
}
