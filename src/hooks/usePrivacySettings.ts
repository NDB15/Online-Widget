import { useState, useEffect } from 'react';

export interface PrivacySettings {
  invisibleMode: boolean;
  autoStatusUpdates: boolean;
  showOnlineStatus: boolean;
  autoAwayTimeout: number; // minutes
}

const DEFAULT_PRIVACY_SETTINGS: PrivacySettings = {
  invisibleMode: false,
  autoStatusUpdates: true,
  showOnlineStatus: true,
  autoAwayTimeout: 5, // 5 minutes
};

export const usePrivacySettings = () => {
  const [settings, setSettings] = useState<PrivacySettings>(DEFAULT_PRIVACY_SETTINGS);

  // Load settings from localStorage on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('widget-privacy-settings');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        setSettings(prev => ({ ...prev, ...parsed }));
      } catch (error) {
        console.warn('Failed to parse privacy settings from localStorage', error);
      }
    }
  }, []);

  // Save settings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('widget-privacy-settings', JSON.stringify(settings));
  }, [settings]);

  const updateSettings = (updates: Partial<PrivacySettings>) => {
    setSettings(prev => ({ ...prev, ...updates }));
  };

  const resetSettings = () => {
    setSettings(DEFAULT_PRIVACY_SETTINGS);
  };

  return {
    settings,
    updateSettings,
    resetSettings,
  };
};
