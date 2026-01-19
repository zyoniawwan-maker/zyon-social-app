
export interface User {
  id: string;
  username: string;
  fullName: string;
  profilePic: string;
  bio: string;
  followers: number;
  following: number;
  postsCount: number;
  isVerified?: boolean;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  userImage: string;
  imageUrl: string;
  caption: string;
  likes: number;
  comments: number;
  timeAgo: string;
  type: 'image' | 'video';
  isLiked: boolean;
}

export interface Story {
  id: string;
  userId: string;
  username: string;
  userImage: string;
  mediaUrl: string;
  hasViewed: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  isMe: boolean;
}

export interface Chat {
  id: string;
  user: User;
  lastMessage: string;
  unreadCount: number;
}
