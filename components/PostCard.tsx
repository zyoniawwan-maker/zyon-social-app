
import React, { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from 'lucide-react';
import { Post } from '../types';

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const [liked, setLiked] = useState(post.isLiked);
  const [likesCount, setLikesCount] = useState(post.likes);
  const [bookmarked, setBookmarked] = useState(false);

  const handleLike = () => {
    setLiked(!liked);
    setLikesCount(prev => liked ? prev - 1 : prev + 1);
  };

  return (
    <article className="border-b border-gray-100 dark:border-zinc-800 pb-4">
      {/* Post Header */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full overflow-hidden p-[1px] bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500">
            <img 
              src={post.userImage} 
              alt={post.username} 
              className="w-full h-full rounded-full border-2 border-white dark:border-black object-cover" 
            />
          </div>
          <span className="font-semibold text-sm">{post.username}</span>
        </div>
        <button className="text-gray-500">
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Post Media */}
      <div className="aspect-square bg-gray-100 dark:bg-zinc-900 overflow-hidden relative" onDoubleClick={handleLike}>
        <img 
          src={post.imageUrl} 
          alt="Post content" 
          className="w-full h-full object-cover" 
        />
      </div>

      {/* Action Buttons */}
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={handleLike}
            className={`transition-transform active:scale-125 ${liked ? 'text-red-500' : 'hover:text-gray-600'}`}
          >
            <Heart size={26} fill={liked ? "currentColor" : "none"} />
          </button>
          <button className="hover:text-gray-600">
            <MessageCircle size={26} />
          </button>
          <button className="hover:text-gray-600">
            <Send size={26} />
          </button>
        </div>
        <button 
          onClick={() => setBookmarked(!bookmarked)}
          className={`transition-transform active:scale-125 ${bookmarked ? 'text-black dark:text-white' : 'text-gray-400'}`}
        >
          <Bookmark size={26} fill={bookmarked ? "currentColor" : "none"} />
        </button>
      </div>

      {/* Likes and Caption */}
      <div className="px-4 space-y-1">
        <p className="font-bold text-sm">{likesCount.toLocaleString()} likes</p>
        <p className="text-sm">
          <span className="font-bold mr-2">{post.username}</span>
          {post.caption}
        </p>
        <button className="text-gray-500 text-sm">View all {post.comments} comments</button>
        <p className="text-[10px] uppercase text-gray-400 font-medium tracking-tight">
          {post.timeAgo}
        </p>
      </div>
    </article>
  );
};

export default PostCard;
