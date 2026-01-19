
import React, { useContext } from 'react';
import { AuthContext } from '../App';
import { Grid, Bookmark, UserSquare, Settings, LogOut } from 'lucide-react';

const Profile: React.FC = () => {
  const { user, logout } = useContext(AuthContext);

  if (!user) return null;

  const mockPosts = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    image: `https://picsum.photos/seed/profile-post-${i}/400/400`,
  }));

  return (
    <div className="max-w-xl mx-auto px-4 pt-6">
      {/* Profile Header */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-8 px-2">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 bg-gradient-to-tr from-indigo-500 to-pink-500">
            <div className="w-full h-full rounded-full border-4 border-white dark:border-black overflow-hidden bg-gray-100">
              <img src={user.profilePic} alt={user.username} className="w-full h-full object-cover" />
            </div>
          </div>
          
          <div className="flex-1 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">{user.username}</h2>
              <div className="flex gap-2">
                <button className="p-1 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg">
                  <Settings size={22} />
                </button>
                <button onClick={logout} className="p-1 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg">
                  <LogOut size={22} />
                </button>
              </div>
            </div>
            
            <div className="flex gap-4 sm:gap-8">
              <div className="text-center sm:text-left">
                <span className="block font-bold text-sm sm:text-base">{user.postsCount}</span>
                <span className="text-gray-500 text-xs sm:text-sm">posts</span>
              </div>
              <div className="text-center sm:text-left">
                <span className="block font-bold text-sm sm:text-base">{user.followers.toLocaleString()}</span>
                <span className="text-gray-500 text-xs sm:text-sm">followers</span>
              </div>
              <div className="text-center sm:text-left">
                <span className="block font-bold text-sm sm:text-base">{user.following.toLocaleString()}</span>
                <span className="text-gray-500 text-xs sm:text-sm">following</span>
              </div>
            </div>
          </div>
        </div>

        <div className="px-2">
          <p className="font-bold text-sm">{user.fullName}</p>
          <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{user.bio}</p>
        </div>

        <div className="flex gap-2 px-2">
          <button className="flex-1 bg-gray-100 dark:bg-zinc-800 py-1.5 rounded-lg text-sm font-semibold transition-opacity active:opacity-70">
            Edit Profile
          </button>
          <button className="flex-1 bg-gray-100 dark:bg-zinc-800 py-1.5 rounded-lg text-sm font-semibold transition-opacity active:opacity-70">
            Share Profile
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-8 border-t border-gray-100 dark:border-zinc-800 flex justify-around">
        <button className="py-3 border-t-2 border-black dark:border-white text-black dark:text-white">
          <Grid size={24} />
        </button>
        <button className="py-3 text-gray-400">
          <UserSquare size={24} />
        </button>
        <button className="py-3 text-gray-400">
          <Bookmark size={24} />
        </button>
      </div>

      {/* Post Grid */}
      <div className="grid grid-cols-3 gap-0.5 pb-20">
        {mockPosts.map((post) => (
          <div key={post.id} className="aspect-square bg-gray-100 dark:bg-zinc-900 relative group cursor-pointer overflow-hidden">
            <img src={post.image} alt="Post" className="w-full h-full object-cover group-hover:opacity-90 transition-opacity" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Profile;
