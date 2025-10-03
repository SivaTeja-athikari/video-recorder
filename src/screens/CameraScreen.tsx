import React, { useRef, useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, NativeModules, Alert } from 'react-native';
import { Camera, useCameraDevices } from 'react-native-vision-camera';
import { getCurrentLocation } from '../services/locationService';
import { formatDateTime } from '../utils/dateUtils';
import { useSettings } from '../hooks/useSettings';
import { deleteOldVideos } from '../services/storageService';

const { VideoWatermarkModule } = NativeModules;

export default function CameraScreen() {
  const devices = useCameraDevices();
  const device = devices.back;
  const cameraRef = useRef<Camera>(null);
  const [isRecording, setIsRecording] = useState(false);
  const { settings } = useSettings();

  if (!device || !settings) return null;

  const startRecording = async () => {
    setIsRecording(true);
    let loc = { lat: 0, lng: 0 };
    if (settings.locationEnabled) {
      loc = (await getCurrentLocation()) || { lat: 0, lng: 0 };
    }
    const timestamp = formatDateTime(new Date(), settings.timestampFormat);
    const watermarkText = `${timestamp}\n${settings.locationEnabled ? `Lat:${loc.lat}, Lng:${loc.lng}` : ''}\n${settings.resolution}`;

    try {
      const video = await cameraRef.current?.startRecording({
        flash: 'off',
        onRecordingFinished: async (videoFile) => {
          try {
            const path = await VideoWatermarkModule.addWatermark(videoFile.path, watermarkText);
            await deleteOldVideos(settings.autoDeleteDays);
            Alert.alert('Video saved', `Saved at: ${path}`);
          } catch (e) {
            console.error(e);
          } finally {
            setIsRecording(false);
          }
        },
        onRecordingError: (err) => {
          console.error(err);
          setIsRecording(false);
        },
      });
    } catch (e) {
      console.error(e);
      setIsRecording(false);
    }
  };

  return (
    <View style={styles.container}>
      <Camera ref={cameraRef} style={StyleSheet.absoluteFill} device={device} isActive video />

      <View style={styles.overlay}>
        <Text style={styles.overlayText}>{formatDateTime(new Date(), settings.timestampFormat)}</Text>
        {settings.locationEnabled && <Text style={styles.overlayText}>Location ON</Text>}
        <Text style={styles.overlayText}>{settings.resolution}</Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity
          style={styles.shutter}
          onPress={() => (isRecording ? cameraRef.current?.stopRecording() : startRecording())}
        >
          <Text style={{ color: 'white' }}>{isRecording ? 'Stop' : 'Rec'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  overlay: { position: 'absolute', top: 10, left: 10 },
  overlayText: { color: 'white', fontSize: 16, marginVertical: 2 },
  controls: { position: 'absolute', bottom: 40, width: '100%', alignItems: 'center' },
  shutter: { width: 90, height: 90, borderRadius: 45, backgroundColor: 'red', justifyContent: 'center', alignItems: 'center' },
});
