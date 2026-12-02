import React, { useState } from 'react';
import {
  SafeAreaView, ScrollView, Text, TextInput, View, StyleSheet, Dimensions, Button,
} from 'react-native';
import { WebView } from 'react-native-webview';
import Slider from '@react-native-community/slider';

const ASPECT = 16 / 9;

function parseVideoId(input) {
  const m = input.trim().match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/
  );
  if (m) return m[1];
  return /^[\w-]{11}$/.test(input.trim()) ? input.trim() : null;
}

function CropSlider({ label, value, min, max, onChange }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}: {Math.round(value)}%</Text>
      <Slider minimumValue={min} maximumValue={max} value={value} onValueChange={onChange} />
    </View>
  );
}

export default function App() {
  const [url, setUrl] = useState('https://www.youtube.com/live/39vIMiuF-vw?is=zMBD9EuSxudugEQc');
  const [videoId, setVideoId] = useState('39vIMiuF-vw');
  const [crop, setCrop] = useState({ x: 25, y: 25, w: 50, h: 50 }); // percentages

  const set = (k) => (v) => setCrop((c) => ({ ...c, [k]: v }));
  const screenW = Dimensions.get('window').width - 32;

  // The visible window keeps the cropped region's aspect ratio; the full
  // player is scaled up and shifted so only that region shows.
  const cropAspect = (crop.w * ASPECT) / crop.h;
  const viewW = screenW;
  const viewH = viewW / cropAspect;
  const fullW = viewW / (crop.w / 100);
  const fullH = fullW / ASPECT;
  const left = -(crop.x / 100) * fullW;
  const top = -(crop.y / 100) * fullH;

  const html = `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width,initial-scale=1">
<style>html,body{margin:0;height:100%;background:#000}iframe{border:0;width:100%;height:100%}</style></head>
<body><iframe src="https://www.youtube.com/embed/${videoId}?playsinline=1&controls=0&rel=0&modestbranding=1"
allow="autoplay; encrypted-media" allowfullscreen></iframe></body></html>`;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>YouTube Crop Viewer</Text>
        <TextInput
          style={styles.input}
          value={url}
          onChangeText={setUrl}
          placeholder="YouTube URL"
          autoCapitalize="none"
          autoCorrect={false}
        />
        <Button title="Load video" onPress={() => {
          const id = parseVideoId(url);
          if (id) setVideoId(id);
        }} />

        <View style={[styles.window, { width: viewW, height: viewH }]}>
          <WebView
            key={videoId}
            source={{ html, baseUrl: 'https://www.youtube.com' }}
            style={{ position: 'absolute', width: fullW, height: fullH, left, top }}
            allowsInlineMediaPlayback
            mediaPlaybackRequiresUserAction={false}
            javaScriptEnabled
            scrollEnabled={false}
          />
        </View>

        <CropSlider label="Left" value={crop.x} min={0} max={100 - crop.w} onChange={set('x')} />
        <CropSlider label="Top" value={crop.y} min={0} max={100 - crop.h} onChange={set('y')} />
        <CropSlider label="Width" value={crop.w} min={10} max={100 - crop.x} onChange={set('w')} />
        <CropSlider label="Height" value={crop.h} min={10} max={100 - crop.y} onChange={set('h')} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 16, paddingTop: 48 },
  title: { fontSize: 22, fontWeight: '600', marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 8, marginBottom: 8 },
  window: { overflow: 'hidden', backgroundColor: '#000', marginVertical: 16, alignSelf: 'center' },
  row: { marginBottom: 8 },
  label: { fontSize: 14 },
});
