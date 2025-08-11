import { useMemo } from 'react';
import { useDeviceState } from './useDeviceState';
import { usePrivacySettings } from './usePrivacySettings';

export const useOnlineStatus = () => {
  const deviceState = useDeviceState();
  const { settings: privacySettings } = usePrivacySettings();

  const effectiveStatus = useMemo(() => {
    // If invisible mode is enabled, always appear offline
    if (privacySettings.invisibleMode) {
      return {
        isOnline: false,
        deviceState: 'locked' as const,
        statusIndicator: 'offline',
        dotColor: '#8e8e93', // grey
      };
    }

    // If auto status updates are disabled, use manual control
    if (!privacySettings.autoStatusUpdates) {
      return {
        isOnline: privacySettings.showOnlineStatus,
        deviceState: 'active' as const,
        statusIndicator: privacySettings.showOnlineStatus ? 'online' : 'offline',
        dotColor: privacySettings.showOnlineStatus ? '#34C759' : '#8e8e93', // green or grey
      };
    }

    // Auto status updates enabled - use device state
    let status: 'online' | 'away' | 'offline';
    let dotColor: string;
    let isOnline: boolean;

    if (!deviceState.isVisible || deviceState.isLocked) {
      status = 'away';
      dotColor = '#FF9500'; // orange
      isOnline = false;
    } else {
      status = 'online';
      dotColor = '#34C759'; // green
      isOnline = true;
    }

    // Override if show online status is disabled
    if (!privacySettings.showOnlineStatus) {
      status = 'offline';
      dotColor = '#8e8e93'; // grey
      isOnline = false;
    }

    return {
      isOnline,
      deviceState: deviceState.isLocked ? 'locked' : deviceState.isVisible ? 'active' : 'away',
      statusIndicator: status,
      dotColor,
    };
  }, [deviceState, privacySettings]);

  return {
    ...effectiveStatus,
    lastActivity: deviceState.lastActivity,
    rawDeviceState: deviceState,
    privacySettings,
  };
};
