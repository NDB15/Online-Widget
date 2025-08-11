import React from 'react';
import { User } from '../types';
import { OnlineStatusIndicator } from './OnlineStatusIndicator';
import './LargeWidget.css';

interface LargeWidgetProps {
  user: User;
  customValue: string;
  onValueChange: (value: string) => void;
  gradientTheme?: string;
}

const LargeWidget: React.FC<LargeWidgetProps> = ({ user, customValue, onValueChange, gradientTheme = 'ocean-blue' }) => {
  return (
    <div className={`large-widget gradient-${gradientTheme}`}>
      <div className="large-widget-content">
        <div className="left-section">
          <div className="user-profile">
            <div className="avatar-container">
              <img 
                src={user.avatar} 
                alt={user.name}
                className="large-avatar"
              />
              <OnlineStatusIndicator
                isOnline={user.isOnline}
                isInvisible={user.isInvisible}
                deviceState={user.deviceState}
                size="large"
              />
            </div>
            <div className="user-status">
              <h3 className="user-name">{user.name}</h3>
              <OnlineStatusIndicator
                isOnline={user.isOnline}
                isInvisible={user.isInvisible}
                deviceState={user.deviceState}
                size="medium"
                showText={true}
              />
            </div>
          </div>
        </div>
        
        <div className="right-section">
          <div className="input-section">
            <label htmlFor="custom-value" className="input-label">Label</label>
            <textarea
              id="custom-value"
              value={customValue}
              onChange={(e) => onValueChange(e.target.value)}
              placeholder="Value"
              className="large-input"
              rows={4}
            />
          </div>
          
          <div className="feeling-display">
            <span className="feeling-label">Feeling: </span>
            <span className="feeling-value">{user.feeling}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LargeWidget;
