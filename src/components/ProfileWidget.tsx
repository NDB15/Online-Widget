import React, { useState } from 'react';
import { ProfileData } from '../types';
import { OnlineStatusIndicator } from './OnlineStatusIndicator';
import { NativePhotoPicker } from './NativePhotoPicker';
import './ProfileWidget.css';
import { updateWidget } from '../services/WidgetBridge';
import { saveWidgetData } from '../services/NativeWidgetBridge';

interface ProfileWidgetProps {
  profile: ProfileData;
  onSaveChanges: (updates: Partial<ProfileData>) => void;
  gradientTheme?: string;
}

const ProfileWidget: React.FC<ProfileWidgetProps> = ({ profile, onSaveChanges, gradientTheme = 'ocean-blue' }) => {
  const [customStatus, setCustomStatus] = useState(profile.customStatus);
  const [feeling, setFeeling] = useState(profile.feeling);
  const [displayName, setDisplayName] = useState(profile.user.name);
  const [avatarUrl, setAvatarUrl] = useState(profile.user.avatar);
  const [isEditingName, setIsEditingName] = useState(false);
  const [isEditingAvatar, setIsEditingAvatar] = useState(false);

  const handleSave = async () => {
    onSaveChanges({ 
      customStatus, 
      feeling,
      user: {
        ...profile.user,
        name: displayName,
        avatar: avatarUrl
      }
    });

    const themeKey = `gradient-${gradientTheme}` as any;
    const status = customStatus || feeling || '';

    // Fire best-effort URL scheme for compatibility
    try { updateWidget({ name: displayName, status, theme: themeKey }); } catch {}

    // Use native plugin to persist avatar and force reload
    try { await saveWidgetData({ name: displayName, status, theme: themeKey, avatarDataUrl: avatarUrl }); } catch {}
  };

  const handleAvatarSelect = (newAvatarUrl: string) => {
    setAvatarUrl(newAvatarUrl);
  };

  return (
    <div className={`profile-widget gradient-${gradientTheme}`}>
      <div className="widget-content">
        <div className="user-section">
          <div className="avatar-container">
            <div className="avatar-edit-wrapper">
              <img 
                src={avatarUrl} 
                alt={displayName}
                className="user-avatar"
              />
              <button 
                className="edit-avatar-btn"
                onClick={() => setIsEditingAvatar(true)}
                title="Edit profile picture"
              >
                ✏️
              </button>
            </div>
            <OnlineStatusIndicator
              isOnline={profile.user.isOnline}
              isInvisible={profile.user.isInvisible}
              deviceState={profile.user.deviceState}
              size="medium"
            />
          </div>
          
          <div className="user-info">
            <div className="name-edit-wrapper">
              {isEditingName ? (
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  onBlur={() => setIsEditingName(false)}
                  onKeyDown={(e) => e.key === 'Enter' && setIsEditingName(false)}
                  className="name-edit-input"
                  autoFocus
                />
              ) : (
                <h3 
                  className="user-name editable" 
                  onClick={() => setIsEditingName(true)}
                  title="Click to edit name"
                >
                  {displayName}
                </h3>
              )}
              <button 
                className="edit-name-btn"
                onClick={() => setIsEditingName(!isEditingName)}
                title="Edit display name"
              >
                ✏️
              </button>
            </div>
            <div className="online-status">
              <OnlineStatusIndicator
                isOnline={profile.user.isOnline}
                isInvisible={profile.user.isInvisible}
                deviceState={profile.user.deviceState}
                size="small"
                showText={true}
              />
            </div>
          </div>
        </div>

        {isEditingAvatar && (
          <NativePhotoPicker
            currentImage={avatarUrl}
            onImageSelected={handleAvatarSelect}
            onClose={() => setIsEditingAvatar(false)}
          />
        )}

        <div className="status-section">
          <div className="input-group">
            <label htmlFor="custom-status">Status</label>
            <input
              id="custom-status"
              type="text"
              value={customStatus}
              onChange={(e) => setCustomStatus(e.target.value)}
              placeholder="Working on some cool projects"
              className="status-input"
            />
          </div>

          <div className="input-group">
            <label htmlFor="feeling">Feeling</label>
            <select
              id="feeling"
              value={feeling}
              onChange={(e) => setFeeling(e.target.value)}
              className="feeling-select"
            >
              <option value="😤 🤯 Mind Blown">😤 🤯 Mind Blown</option>
              <option value="😊 Happy">😊 Happy</option>
              <option value="😴 Tired">😴 Tired</option>
              <option value="🤔 Thinking">🤔 Thinking</option>
              <option value="🎉 Excited">🎉 Excited</option>
              <option value="😌 Peaceful">😌 Peaceful</option>
              <option value="💪 Motivated">💪 Motivated</option>
            </select>
          </div>

          <button 
            onClick={handleSave}
            className="save-button"
          >
            💾 Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileWidget;
