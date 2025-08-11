import React, { useState } from 'react';
import { ProfileData } from '../types';
import ProfileWidget from './ProfileWidget';
import './SettingsView.css';

export const SettingsView: React.FC = () => {
  const [profile, setProfile] = useState<ProfileData>({
    user: {
      id: '1',
      name: 'Your Name',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face',
      status: 'Available',
      feeling: 'happy',
      isOnline: true
    },
    customStatus: 'Ready to connect!',
    feeling: 'happy'
  });

  const [selectedTheme, setSelectedTheme] = useState('ocean-blue');
  const [enableNotifications, setEnableNotifications] = useState(true);
  const [shareLocation, setShareLocation] = useState(false);
  const [autoStatus, setAutoStatus] = useState(true);

  const themes = [
    { id: 'ocean-blue', name: 'Ocean Blue', preview: 'linear-gradient(-45deg, #4A9EFF, #007AFF, #5AC8FA, #00D4FF)' },
    { id: 'purple-dreams', name: 'Purple Dreams', preview: 'linear-gradient(-45deg, #8B5CF6, #A855F7, #C084FC, #DDD6FE)' },
    { id: 'sunset-orange', name: 'Sunset Orange', preview: 'linear-gradient(-45deg, #FF6B6B, #FF8E53, #FF6B35, #FFB347)' },
    { id: 'forest-green', name: 'Forest Green', preview: 'linear-gradient(-45deg, #34D399, #10B981, #059669, #047857)' },
    { id: 'rose-pink', name: 'Rose Pink', preview: 'linear-gradient(-45deg, #F472B6, #EC4899, #DB2777, #BE185D)' },
    { id: 'golden-yellow', name: 'Golden Yellow', preview: 'linear-gradient(-45deg, #FCD34D, #F59E0B, #D97706, #B45309)' }
  ];

  const handleProfileSave = (updates: Partial<ProfileData>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  };

  const handleThemeChange = (themeId: string) => {
    setSelectedTheme(themeId);
    // Save to localStorage
    localStorage.setItem('gradientTheme', themeId);
  };

  const handleExportSettings = () => {
    const settings = {
      profile,
      selectedTheme,
      enableNotifications,
      shareLocation,
      autoStatus
    };
    
    const dataStr = JSON.stringify(settings, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'friend-widget-settings.json';
    link.click();
    
    URL.revokeObjectURL(url);
  };

  return (
    <div className="settings-view">
      <div className="settings-section">
        <h2>Profile Settings</h2>
        <div className="profile-preview">
          <ProfileWidget 
            profile={profile}
            onSaveChanges={handleProfileSave}
            gradientTheme={selectedTheme}
          />
        </div>
      </div>

      <div className="settings-section">
        <h2>Theme</h2>
        <div className="theme-grid">
          {themes.map((theme) => (
            <div 
              key={theme.id}
              className={`theme-option ${selectedTheme === theme.id ? 'selected' : ''}`}
              onClick={() => handleThemeChange(theme.id)}
            >
              <div 
                className="theme-preview"
                style={{ background: theme.preview }}
              />
              <span className="theme-name">{theme.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="settings-section">
        <h2>Privacy & Notifications</h2>
        <div className="settings-options">
          <div className="setting-item">
            <div className="setting-info">
              <h3>Push Notifications</h3>
              <p>Get notified when friends update their status</p>
            </div>
            <label className="toggle">
              <input 
                type="checkbox" 
                checked={enableNotifications}
                onChange={(e) => setEnableNotifications(e.target.checked)}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h3>Share Location</h3>
              <p>Let friends see your approximate location</p>
            </div>
            <label className="toggle">
              <input 
                type="checkbox" 
                checked={shareLocation}
                onChange={(e) => setShareLocation(e.target.checked)}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h3>Auto Status Updates</h3>
              <p>Automatically update status based on device activity</p>
            </div>
            <label className="toggle">
              <input 
                type="checkbox" 
                checked={autoStatus}
                onChange={(e) => setAutoStatus(e.target.checked)}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <h2>Data</h2>
        <div className="data-actions">
          <button className="action-button export-btn" onClick={handleExportSettings}>
            📤 Export Settings
          </button>
          <button className="action-button backup-btn">
            💾 Backup Data
          </button>
          <button className="action-button reset-btn">
            🔄 Reset to Defaults
          </button>
        </div>
      </div>

      <div className="settings-footer">
        <p>Friend Widget v1.0.0</p>
        <p>Made with ❤️ for staying connected</p>
      </div>
    </div>
  );
};
