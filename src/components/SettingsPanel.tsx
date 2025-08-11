import React from 'react';
import { PrivacySettings } from '../hooks/usePrivacySettings';
import './SettingsPanel.css';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  selectedGradient: string;
  onGradientChange: (gradient: string) => void;
  privacySettings: PrivacySettings;
  onPrivacySettingsChange: (settings: Partial<PrivacySettings>) => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  isOpen,
  onClose,
  selectedGradient,
  onGradientChange,
  privacySettings,
  onPrivacySettingsChange,
}) => {
  const gradientOptions = [
    {
      name: 'Ocean Blue',
      value: 'ocean-blue',
      gradient: 'linear-gradient(-45deg, #4A9EFF, #007AFF, #5AC8FA, #00D4FF, #4A9EFF)',
    },
    {
      name: 'Purple Dreams',
      value: 'purple-dreams',
      gradient: 'linear-gradient(-45deg, #8B5CF6, #A855F7, #C084FC, #DDD6FE, #8B5CF6)',
    },
    {
      name: 'Sunset Orange',
      value: 'sunset-orange',
      gradient: 'linear-gradient(-45deg, #FF6B6B, #FF8E53, #FF6B35, #FFB347, #FF6B6B)',
    },
    {
      name: 'Forest Green',
      value: 'forest-green',
      gradient: 'linear-gradient(-45deg, #34D399, #10B981, #059669, #047857, #34D399)',
    },
    {
      name: 'Rose Pink',
      value: 'rose-pink',
      gradient: 'linear-gradient(-45deg, #F472B6, #EC4899, #DB2777, #BE185D, #F472B6)',
    },
    {
      name: 'Golden Yellow',
      value: 'golden-yellow',
      gradient: 'linear-gradient(-45deg, #FCD34D, #F59E0B, #D97706, #B45309, #FCD34D)',
    },
  ];

  if (!isOpen) return null;

  return (
    <div className="settings-overlay">
      <div className="settings-panel">
        <div className="settings-header">
          <h2>Widget Settings</h2>
          <button className="close-button" onClick={onClose}>
            ✕
          </button>
        </div>
        
        <div className="settings-content">
          <h3>Background Gradient</h3>
          <div className="gradient-options">
            {gradientOptions.map((option) => (
              <div
                key={option.value}
                className={`gradient-option ${selectedGradient === option.value ? 'selected' : ''}`}
                onClick={() => onGradientChange(option.value)}
              >
                <div 
                  className="gradient-preview"
                  style={{ background: option.gradient }}
                />
                <span className="gradient-name">{option.name}</span>
              </div>
            ))}
          </div>

          <h3>Privacy & Status</h3>
          <div className="privacy-settings">
            <div className="setting-item">
              <label className="setting-label">
                <input
                  type="checkbox"
                  checked={privacySettings.invisibleMode}
                  onChange={(e) => onPrivacySettingsChange({ invisibleMode: e.target.checked })}
                />
                <span className="setting-title">Invisible Mode</span>
                <span className="setting-description">Appear offline to all friends</span>
              </label>
            </div>

            <div className="setting-item">
              <label className="setting-label">
                <input
                  type="checkbox"
                  checked={privacySettings.autoStatusUpdates}
                  onChange={(e) => onPrivacySettingsChange({ autoStatusUpdates: e.target.checked })}
                />
                <span className="setting-title">Auto Status Updates</span>
                <span className="setting-description">Update status when phone locks/unlocks</span>
              </label>
            </div>

            <div className="setting-item">
              <label className="setting-label">
                <input
                  type="checkbox"
                  checked={privacySettings.showOnlineStatus}
                  onChange={(e) => onPrivacySettingsChange({ showOnlineStatus: e.target.checked })}
                />
                <span className="setting-title">Show Online Status</span>
                <span className="setting-description">Let friends see when you're active</span>
              </label>
            </div>

            <div className="setting-item">
              <label className="setting-label">
                <span className="setting-title">Auto Away Timeout</span>
                <span className="setting-description">Minutes of inactivity before going away</span>
                <select
                  value={privacySettings.autoAwayTimeout}
                  onChange={(e) => onPrivacySettingsChange({ autoAwayTimeout: parseInt(e.target.value) })}
                  className="setting-select"
                >
                  <option value={1}>1 minute</option>
                  <option value={5}>5 minutes</option>
                  <option value={10}>10 minutes</option>
                  <option value={30}>30 minutes</option>
                  <option value={60}>1 hour</option>
                </select>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
