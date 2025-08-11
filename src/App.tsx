import { useState } from 'react';
import ProfileWidget from './components/ProfileWidget';
import FriendsWidget from './components/FriendsWidget';
import LargeWidget from './components/LargeWidget';
import MediumWidget from './components/MediumWidget';
import { SettingsPanel } from './components/SettingsPanel';
import { usePrivacySettings } from './hooks/usePrivacySettings';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { User, ProfileData } from './types';
import './App.css';

// Mock data
const mockUser: User = {
  id: '1',
  name: 'You',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
  isOnline: true,
  status: 'Working on some cool projects',
  feeling: '😤 🤯 Mind Blown',
};

const mockFriends: User[] = [
  {
    id: '2',
    name: 'Sarah Chen',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
    isOnline: true,
    status: 'Working on a new project 🚀',
    feeling: '💪 Motivated',
    isWorkingOnProject: true,
    lastSeen: 'Updated 5m ago'
  },
  {
    id: '3',
    name: 'Alex Johnson',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    isOnline: false,
    status: 'Away for the weekend',
    feeling: '😌 Peaceful',
    lastSeen: 'Last seen 2 hours ago'
  }
];

const mockProfile: ProfileData = {
  user: mockUser,
  customStatus: 'Working on some cool projects',
  feeling: '😤 🤯 Mind Blown'
};

function App() {
  const [profile, setProfile] = useState<ProfileData>(mockProfile);
  const [customValue, setCustomValue] = useState('');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [selectedGradient, setSelectedGradient] = useState('ocean-blue');
  
  // Privacy and online status hooks
  const { settings: privacySettings, updateSettings: updatePrivacySettings } = usePrivacySettings();
  const onlineStatus = useOnlineStatus();

  const handleProfileUpdate = (updates: Partial<ProfileData>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  };

  // Update user's online status based on privacy settings and device state
  const currentUser: User = {
    ...profile.user,
    isOnline: onlineStatus.isOnline,
    deviceState: onlineStatus.deviceState as 'active' | 'away' | 'locked',
    isInvisible: privacySettings.invisibleMode,
  };

  return (
    <div className="app">
      <div className="app-header">
        <h1>Friend Status Widgets</h1>
        <button 
          className="settings-button"
          onClick={() => setIsSettingsOpen(true)}
        >
          ⚙️ Settings
        </button>
      </div>
      
      <div className="widgets-container">
        <ProfileWidget 
          profile={{ ...profile, user: currentUser }} 
          onSaveChanges={handleProfileUpdate}
          gradientTheme={selectedGradient}
        />
        
        <MediumWidget 
          friends={mockFriends.filter(friend => friend.isOnline)} 
          gradientTheme={selectedGradient}
          autoRotate={true}
          rotationInterval={5}
        />
        
        <FriendsWidget 
          friends={mockFriends} 
          gradientTheme={selectedGradient}
        />
        
        <LargeWidget 
          user={{
            ...currentUser,
            feeling: 'Good'
          }}
          customValue={customValue}
          onValueChange={setCustomValue}
          gradientTheme={selectedGradient}
        />
      </div>
      
      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        selectedGradient={selectedGradient}
        onGradientChange={setSelectedGradient}
        privacySettings={privacySettings}
        onPrivacySettingsChange={updatePrivacySettings}
      />
    </div>
  );
}

export default App;
