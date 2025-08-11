import React, { useState, useEffect } from 'react';
import App from '../App';
import { FriendsListView } from './FriendsListView';
import { SettingsView } from './SettingsView';
import './AppLauncher.css';

export type ViewMode = 'widgets' | 'friends' | 'settings';

export const AppLauncher: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewMode>('widgets');
  const [isWidget, setIsWidget] = useState(false);

  // Detect if we're running as a widget or full app
  useEffect(() => {
    const checkWidgetMode = () => {
      // Check URL parameters or viewport size to determine widget mode
      const params = new URLSearchParams(window.location.search);
      const isWidgetParam = params.get('widget') === 'true';
      const isSmallViewport = window.innerWidth <= 400 && window.innerHeight <= 200;
      
      setIsWidget(isWidgetParam || isSmallViewport);
    };

    checkWidgetMode();
    window.addEventListener('resize', checkWidgetMode);
    
    return () => window.removeEventListener('resize', checkWidgetMode);
  }, []);

  // If in widget mode, show only the widgets
  if (isWidget) {
    return <App />;
  }

  // Full app mode with navigation
  return (
    <div className="app-launcher">
      <div className="app-header">
        <h1>Friend Widget</h1>
        <div className="nav-tabs">
          <button 
            className={`nav-tab ${currentView === 'widgets' ? 'active' : ''}`}
            onClick={() => setCurrentView('widgets')}
          >
            Widgets
          </button>
          <button 
            className={`nav-tab ${currentView === 'friends' ? 'active' : ''}`}
            onClick={() => setCurrentView('friends')}
          >
            Friends
          </button>
          <button 
            className={`nav-tab ${currentView === 'settings' ? 'active' : ''}`}
            onClick={() => setCurrentView('settings')}
          >
            Settings
          </button>
        </div>
      </div>

      <div className="app-content">
        {currentView === 'widgets' && <App />}
        {currentView === 'friends' && <FriendsListView />}
        {currentView === 'settings' && <SettingsView />}
      </div>
    </div>
  );
};
