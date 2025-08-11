import React from 'react';
import './OnlineStatusIndicator.css';

interface OnlineStatusIndicatorProps {
  isOnline: boolean;
  isInvisible?: boolean;
  deviceState?: 'active' | 'away' | 'locked';
  size?: 'small' | 'medium' | 'large';
  showText?: boolean;
}

export const OnlineStatusIndicator: React.FC<OnlineStatusIndicatorProps> = ({
  isOnline,
  isInvisible = false,
  deviceState = 'active',
  size = 'medium',
  showText = false,
}) => {
  const getStatusInfo = () => {
    if (isInvisible) {
      return {
        color: '#8e8e93', // grey
        text: 'Invisible',
        className: 'invisible',
      };
    }

    if (!isOnline) {
      return {
        color: '#8e8e93', // grey
        text: 'Offline',
        className: 'offline',
      };
    }

    switch (deviceState) {
      case 'locked':
        return {
          color: '#FF9500', // orange
          text: 'Away',
          className: 'away',
        };
      case 'away':
        return {
          color: '#FF9500', // orange
          text: 'Away',
          className: 'away',
        };
      case 'active':
      default:
        return {
          color: '#34C759', // green
          text: 'Online',
          className: 'online',
        };
    }
  };

  const statusInfo = getStatusInfo();

  return (
    <div className={`status-indicator ${size} ${statusInfo.className}`}>
      <div 
        className="status-dot"
        style={{ backgroundColor: statusInfo.color }}
      />
      {showText && (
        <span className="status-text">{statusInfo.text}</span>
      )}
    </div>
  );
};
