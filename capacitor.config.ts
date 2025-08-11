import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.friendwidget.app',
  appName: 'Friend Widget',
  webDir: 'dist',
  server: {
    // Load the app from the Vite dev server for live reload in Simulator
    url: 'http://localhost:3004',
    cleartext: true,
    androidScheme: 'https'
  },
  ios: {
    contentInset: 'automatic',
    backgroundColor: '#000000',
    allowsLinkPreview: false,
    preferredContentMode: 'mobile',
    scrollEnabled: true
  },
  plugins: {
    Camera: {
      permissions: ['camera', 'photos']
    },
    CapacitorCookies: {
      enabled: true
    }
  }
};

export default config;
