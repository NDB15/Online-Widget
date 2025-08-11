import { useState, useEffect } from 'react';

export interface DeviceState {
  isLocked: boolean;
  isVisible: boolean;
  lastActivity: Date;
}

export const useDeviceState = () => {
  const [deviceState, setDeviceState] = useState<DeviceState>({
    isLocked: false,
    isVisible: true,
    lastActivity: new Date(),
  });

  useEffect(() => {
    let lockTimeoutId: NodeJS.Timeout;

    // Track user activity to detect when device might be locked
    const updateActivity = () => {
      setDeviceState(prev => ({
        ...prev,
        lastActivity: new Date(),
        isLocked: false,
      }));

      // Clear existing timeout
      if (lockTimeoutId) {
        clearTimeout(lockTimeoutId);
      }

      // Set device as "locked" after 30 seconds of inactivity
      lockTimeoutId = setTimeout(() => {
        setDeviceState(prev => ({
          ...prev,
          isLocked: true,
        }));
      }, 30000); // 30 seconds
    };

    // Track page visibility (when user switches tabs or minimizes browser)
    const handleVisibilityChange = () => {
      const isVisible = !document.hidden;
      setDeviceState(prev => ({
        ...prev,
        isVisible,
        lastActivity: new Date(),
      }));

      if (isVisible) {
        updateActivity();
      }
    };

    // Track various user interactions
    const events = [
      'mousedown',
      'mousemove', 
      'keypress',
      'scroll',
      'touchstart',
      'click',
    ];

    // Add event listeners
    events.forEach(event => {
      document.addEventListener(event, updateActivity, true);
    });

    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Initial activity update
    updateActivity();

    // Cleanup
    return () => {
      events.forEach(event => {
        document.removeEventListener(event, updateActivity, true);
      });
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      
      if (lockTimeoutId) {
        clearTimeout(lockTimeoutId);
      }
    };
  }, []);

  return deviceState;
};
