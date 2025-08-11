import React, { useState } from 'react';
import { User } from '../types';
import './FriendsListView.css';

export const FriendsListView: React.FC = () => {
  const [friends, setFriends] = useState<User[]>([
    {
      id: '1',
      name: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b5e51bb3?w=150&h=150&fit=crop&crop=face',
      status: 'Working on a project',
      feeling: 'focused',
      lastSeen: '2 minutes ago',
      isOnline: true
    },
    {
      id: '2', 
      name: 'Mike Chen',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      status: 'At the gym',
      feeling: 'energetic',
      lastSeen: '15 minutes ago',
      isOnline: true
    },
    {
      id: '3',
      name: 'Emma Wilson',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      status: 'Reading a book',
      feeling: 'peaceful',
      lastSeen: '1 hour ago',
      isOnline: false
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  const filteredFriends = friends.filter(friend =>
    friend.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddFriend = () => {
    // TODO: Implement add friend functionality
    console.log('Add friend clicked');
  };

  const handleRemoveFriend = (friendId: string) => {
    setFriends(friends.filter(f => f.id !== friendId));
  };

  return (
    <div className="friends-list-view">
      <div className="friends-header">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search friends..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <button className="add-friend-btn" onClick={handleAddFriend}>
          + Add Friend
        </button>
      </div>

      <div className="friends-grid">
        {filteredFriends.map((friend) => (
          <div key={friend.id} className="friend-card">
            <div className="friend-avatar-container">
              <img src={friend.avatar} alt={friend.name} className="friend-avatar" />
              <div className={`online-indicator ${friend.isOnline ? 'online' : 'offline'}`} />
            </div>
            
            <div className="friend-info">
              <h3 className="friend-name">{friend.name}</h3>
              <p className="friend-status">{friend.status}</p>
              <div className="friend-meta">
                <span className="feeling-badge">
                  {friend.feeling === 'focused' && '🎯'}
                  {friend.feeling === 'energetic' && '⚡'}
                  {friend.feeling === 'peaceful' && '😌'}
                  {friend.feeling}
                </span>
              </div>
              <p className="last-seen">Last seen {friend.lastSeen}</p>
            </div>

            <div className="friend-actions">
              <button className="action-btn message-btn">💬</button>
              <button 
                className="action-btn remove-btn"
                onClick={() => handleRemoveFriend(friend.id)}
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredFriends.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">👥</div>
          <h3>No friends found</h3>
          <p>
            {searchTerm ? 
              `No friends match "${searchTerm}"` : 
              'Add some friends to get started!'
            }
          </p>
        </div>
      )}
    </div>
  );
};
