import { registerPlugin } from '@capacitor/core';
import type { WidgetTheme } from './WidgetBridge';

export interface SaveParams {
  name: string;
  status: string;
  theme: WidgetTheme;
  avatarDataUrl?: string;
}

// Capacitor native plugin (optional, for avatar + reliable updates)
const WidgetBridge = registerPlugin<{ save(params: SaveParams): Promise<void> }>('WidgetBridgePlugin', {
  web: () => ({
    // Web fallback: no-op
    save: async () => {}
  } as any)
});

export async function saveWidgetData(params: SaveParams) {
  try {
    await WidgetBridge.save(params);
  } catch (e) {
    // Ignore if native plugin not present
  }
}
