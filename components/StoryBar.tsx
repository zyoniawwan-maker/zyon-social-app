
import React from 'react';
import { Plus } from 'lucide-react';
import { Story } from '../types';

const MOCK_STORIES: Story[] = [
  { id: '1', userId: 'u1', username: 'Your Story', userImage: 'https://picsum.photos/seed/me/100/100', mediaUrl: '', hasViewed: false },
  { id: '2', userId: 'u2', username: 'sarah_m', userImage: 'https://picsum.photos/seed/s1/100/100', mediaUrl: '', hasViewed: false },
  { id: '3', userId: 'u3', username: 'mike_j', userImage: 'https://picsum.photos/seed/m1/100/100', mediaUrl: '', hasViewed: false },
  { id: '4', userId: 'u4', username: 'jenny', userImage: 'https://picsum.photos/seed/j1/100/100', mediaUrl: '', hasViewed: true },
  { id: '5', userId: 'u5', username: 'danny_b', userImage: 'https://picsum.photos/seed/d1/100/100', mediaUrl: '', hasViewed: true },
  { id: '6', userId: 'u6', username: 'travel_bug', userImage: 'https://picsum.photos/seed/t1/100/100', mediaUrl: '', hasViewed: true },
];

const StoryBar: React.FC = () => {
  return (
    <div className="flex gap-4 p-4 overflow-x-auto no-scrollbar border-b border-gray-100 dark:border-zinc-800">
      {MOCK_STORIES.map((story, index) => (
        <div key={story.id} className="flex flex-col items-center gap-1 shrink-0">
          <div className="relative group cursor-pointer">
            <div className={`w-16 h-16 rounded-full p-[2px] ${index === 0 ? 'bg-transparent' : story.hasViewed ? 'bg-gray-300' : 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500'}`}>
              <div className="w-full h-full rounded-full border-2 border-white dark:border-black overflow-hidden">
                <img src={story.userImage} alt={story.username} className="w-full h-full object-cover" />
              </div>
            </div>
            {index === 0 && (
              <div className="absolute bottom-0 right-0 bg-blue-500 border-2 border-white dark:border-black text-white rounded-full p-0.5">
                <Plus size={14} strokeWidth={3} />
              </div>
            )}
          </div>
          <span className="text-[11px] font-medium text-gray-500 truncate w-16 text-center">
            {story.username}
          </span>
        </div>
      ))}
    </div>
  );
};

export default StoryBar;
