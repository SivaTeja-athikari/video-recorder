import AsyncStorage from '@react-native-async-storage/async-storage';

export interface AppSettings {
  theme: 'light' | 'dark' | 'system';
  defaultMode: 'video' | 'photo';
  resolution: '720p' | '1080p' | '4K' | 'auto';
  timestampFormat: string;
  locationEnabled: boolean;
  autoDeleteDays: number;
}

export const saveSettings = async (settings: AppSettings) => {
  await AsyncStorage.setItem('appSettings', JSON.stringify(settings));
};

export const loadSettings = async (): Promise<AppSettings> => {
  const json = await AsyncStorage.getItem('appSettings');
  return json ? JSON.parse(json) : {
    theme: 'system',
    defaultMode: 'video',
    resolution: '1080p',
    timestampFormat: 'YYYY-MM-DD HH:mm',
    locationEnabled: true,
    autoDeleteDays: 7,
  };
};
