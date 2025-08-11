// Simple bridge to update the native Widget via custom URL scheme
// Ensure the iOS app has URL scheme `friendwidget` and handles `friendwidget://save`
export type WidgetTheme =
  | 'gradient-ocean-blue'
  | 'gradient-purple-dreams'
  | 'gradient-sunset-orange'
  | 'gradient-forest-green'
  | 'gradient-rose-pink'
  | 'gradient-golden-yellow';

export function updateWidget(params: {
  name: string;
  status: string;
  theme: WidgetTheme;
}) {
  const { name, status, theme } = params;
  const url = `friendwidget://save?name=${encodeURIComponent(name)}&status=${encodeURIComponent(
    status
  )}&theme=${encodeURIComponent(theme)}`;
  try {
    // In a Capacitor WebView this will route back to AppDelegate's openURL
    window.location.href = url;
  } catch (e) {
    // no-op
  }
}
