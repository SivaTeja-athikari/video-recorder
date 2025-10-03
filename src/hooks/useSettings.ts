import { useState, useEffect } from 'react';
import { loadSettings, saveSettings, AppSettings } from '../services/settingsService';

export const useSettings = () => {
  const [settings, setSettings] = useState<AppSettings | null>(null);

  useEffect(() => {
    (async () => {
      const s = await loadSettings();
      setSettings(s);
    })();
  }, []);

  const updateSettings = async (newSettings: Partial<AppSettings>) => {
    if (!settings) return;
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    await saveSettings(updated);
  };

  return { settings, updateSettings };
};
