import React from 'react';
import { User } from '../types';
import { OnlineStatusIndicator } from './OnlineStatusIndicator';
import './FriendsWidget.css';

interface FriendsWidgetProps {
  friends: User[];
  gradientTheme?: string;
}

const FriendsWidget: React.FC<FriendsWidgetProps> = ({ friends, gradientTheme = 'ocean-blue' }) => {
  return (
    <div className={`friends-widget gradient-${gradientTheme}`}>
      <div className="friends-list">
        {friends.map((friend) => (
          <div key={friend.id} className="friend-card">
            <div className="friend-content">
              <div className="avatar-container">
                <img 
                  src={friend.avatar} 
                  alt={friend.name}
                  className="friend-avatar"
                />
                <OnlineStatusIndicator
                  isOnline={friend.isOnline}
                  isInvisible={friend.isInvisible}
                  deviceState={friend.deviceState}
                  size="small"
                />
              </div>
              
              <div className="friend-info">
                <div className="friend-header">
                  <h3 className="friend-name">{friend.name}</h3>
                  <OnlineStatusIndicator
                    isOnline={friend.isOnline}
                    isInvisible={friend.isInvisible}
                    deviceState={friend.deviceState}
                    size="small"
                    showText={true}
                  />
                </div>
                
                <div className="friend-status">
                  {friend.isWorkingOnProject && (
                    <span className="project-indicator">🚀 Working on a new project</span>
                  )}
                  <div className="feeling-status">
                    <span className="feeling-emoji">{friend.feeling.split(' ')[0]}</span>
                    <span className="feeling-text">{friend.feeling.split(' ').slice(1).join(' ')}</span>
                  </div>
                </div>
                
                {!friend.isOnline && friend.lastSeen && (
                  <div className="last-seen">
                    Last seen {friend.lastSeen}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FriendsWidget;
