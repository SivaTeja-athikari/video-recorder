import React from 'react';
import { View, Text, Switch, Picker } from 'react-native';
import { useSettings } from '../hooks/useSettings';

export default function SettingsScreen() {
  const { settings, updateSettings } = useSettings();
  if (!settings) return null;

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Theme</Text>
      <Picker selectedValue={settings.theme} onValueChange={(v) => updateSettings({ theme: v })}>
        <Picker.Item label="System" value="system" />
        <Picker.Item label="Light" value="light" />
        <Picker.Item label="Dark" value="dark" />
      </Picker>

      <Text>Video Resolution</Text>
      <Picker selectedValue={settings.resolution} onValueChange={(v) => updateSettings({ resolution: v })}>
        <Picker.Item label="720p" value="720p" />
        <Picker.Item label="1080p" value="1080p" />
        <Picker.Item label="4K" value="4K" />
        <Picker.Item label="Auto" value="auto" />
      </Picker>

      <Text>Location Tagging</Text>
      <Switch value={settings.locationEnabled} onValueChange={(v) => updateSettings({ locationEnabled: v })} />

      <Text>Auto-delete videos after N days</Text>
      <Picker selectedValue={settings.autoDeleteDays} onValueChange={(v) => updateSettings({ autoDeleteDays: v })}>
        {[7, 14, 30].map((d) => <Picker.Item key={d} label={`${d} days`} value={d} />)}
      </Picker>
    </View>
  );
}
