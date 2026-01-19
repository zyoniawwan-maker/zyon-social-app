
import React from 'react';
import PostCard from '../components/PostCard';
import StoryBar from '../components/StoryBar';
import { Post } from '../types';

const MOCK_POSTS: Post[] = [
  {
    id: '1',
    userId: 'u1',
    username: 'alex_adventurer',
    userImage: 'https://picsum.photos/seed/u1/100/100',
    imageUrl: 'https://picsum.photos/seed/p1/600/600',
    caption: 'Chasing sunsets in the mountains 🏔️✨ #adventure #nature',
    likes: 1240,
    comments: 42,
    timeAgo: '2 hours ago',
    type: 'image',
    isLiked: false,
  },
  {
    id: '2',
    userId: 'u2',
    username: 'chef_sophie',
    userImage: 'https://picsum.photos/seed/u2/100/100',
    imageUrl: 'https://picsum.photos/seed/p2/600/800',
    caption: 'Homemade pasta with truffle oil. Delicious! 🍝',
    likes: 850,
    comments: 15,
    timeAgo: '4 hours ago',
    type: 'image',
    isLiked: true,
  },
  {
    id: '3',
    userId: 'u3',
    username: 'tech_guru',
    userImage: 'https://picsum.photos/seed/u3/100/100',
    imageUrl: 'https://picsum.photos/seed/p3/800/600',
    caption: 'My minimal workspace setup for 2024. 💻⚡',
    likes: 3200,
    comments: 156,
    timeAgo: '1 day ago',
    type: 'image',
    isLiked: false,
  }
];

const Home: React.FC = () => {
  return (
    <div className="max-w-xl mx-auto">
      <StoryBar />
      <div className="flex flex-col">
        {MOCK_POSTS.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
      <div className="py-8 text-center text-gray-400 text-sm">
        You've caught up with everything!
      </div>
    </div>
  );
};

export default Home;
