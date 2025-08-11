import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { OnlineStatusIndicator } from './OnlineStatusIndicator';
import './MediumWidget.css';

interface MediumWidgetProps {
  friends: User[];
  gradientTheme?: string;
  autoRotate?: boolean;
  rotationInterval?: number; // seconds
}

const MediumWidget: React.FC<MediumWidgetProps> = ({ 
  friends, 
  gradientTheme = 'ocean-blue', 
  autoRotate = true,
  rotationInterval = 5 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Auto-rotate through friends
  useEffect(() => {
    if (!autoRotate || friends.length <= 1) return;

    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % friends.length);
        setIsAnimating(false);
      }, 300); // Half of the animation duration
    }, rotationInterval * 1000);

    return () => clearInterval(interval);
  }, [autoRotate, rotationInterval, friends.length]);

  const goToNext = () => {
    if (friends.length <= 1 || isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % friends.length);
      setIsAnimating(false);
    }, 300);
  };

  const goToPrevious = () => {
    if (friends.length <= 1 || isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + friends.length) % friends.length);
      setIsAnimating(false);
    }, 300);
  };

  if (friends.length === 0) {
    return (
      <div className={`medium-widget gradient-${gradientTheme}`}>
        <div className="widget-content">
          <div className="empty-state">
            <div className="empty-icon">👥</div>
            <p>No friends online</p>
          </div>
        </div>
      </div>
    );
  }

  const currentFriend = friends[currentIndex];

  if (!currentFriend) {
    return (
      <div className={`medium-widget gradient-${gradientTheme}`}>
        <div className="widget-content">
          <div className="empty-state">
            <div className="empty-icon">👥</div>
            <p>No friends available</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`medium-widget gradient-${gradientTheme}`}>
      <div className="widget-header">
        {friends.length > 1 && (
          <div className="pagination-dots">
            {friends.map((_, index) => (
              <div
                key={index}
                className={`dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => !isAnimating && setCurrentIndex(index)}
              />
            ))}
          </div>
        )}
      </div>

      <div className="widget-content">
        <div className={`friend-display ${isAnimating ? 'fade-out' : 'fade-in'}`}>
          <div className="friend-main">
            <div className="avatar-section">
              <div className="avatar-container">
                <img 
                  src={currentFriend.avatar} 
                  alt={currentFriend.name}
                  className="friend-avatar"
                />
                <OnlineStatusIndicator
                  isOnline={currentFriend.isOnline}
                  isInvisible={currentFriend.isInvisible}
                  deviceState={currentFriend.deviceState}
                  size="medium"
                />
              </div>
            </div>

            <div className="friend-info">
              <div className="friend-header">
                <h4 className="friend-name">{currentFriend.name}</h4>
                <OnlineStatusIndicator
                  isOnline={currentFriend.isOnline}
                  isInvisible={currentFriend.isInvisible}
                  deviceState={currentFriend.deviceState}
                  size="small"
                  showText={true}
                />
              </div>

              <div className="friend-status">
                {currentFriend.isWorkingOnProject && (
                  <div className="activity-badge">
                    <span className="activity-icon">🚀</span>
                    <span>Working on project</span>
                  </div>
                )}
                <p className="status-text">{currentFriend.status}</p>
                {currentFriend.feeling && (
                  <p className="feeling-text">{currentFriend.feeling}</p>
                )}
              </div>

              {currentFriend.lastSeen && !currentFriend.isOnline && (
                <p className="last-seen">{currentFriend.lastSeen}</p>
              )}
            </div>
          </div>
        </div>

        {friends.length > 1 && (
          <div className="navigation-controls">
            <button 
              className="nav-button prev" 
              onClick={goToPrevious}
              disabled={isAnimating}
            >
              ‹
            </button>
            <button 
              className="nav-button next" 
              onClick={goToNext}
              disabled={isAnimating}
            >
              ›
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MediumWidget;
