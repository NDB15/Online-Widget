export interface User {
  id: string;
  name: string;
  avatar: string;
  isOnline: boolean;
  status: string;
  feeling: string;
  lastSeen?: string;
  isWorkingOnProject?: boolean;
  isInvisible?: boolean;
  deviceState?: 'active' | 'away' | 'locked';
}

export interface ProfileData {
  user: User;
  customStatus: string;
  feeling: string;
}
