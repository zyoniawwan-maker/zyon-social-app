
import React, { useRef, useState, useEffect } from 'react';
import { Heart, MessageCircle, Send, MoreVertical, Music } from 'lucide-react';

interface ReelProps {
  id: string;
  videoUrl: string;
  username: string;
  caption: string;
  likes: string;
  comments: string;
}

const Reel: React.FC<ReelProps> = ({ videoUrl, username, caption, likes, comments }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="relative h-screen w-full bg-black flex flex-col snap-start">
      {/* Background Video */}
      <video 
        ref={videoRef}
        src={videoUrl}
        className="h-full w-full object-cover"
        loop
        muted
        playsInline
        autoPlay
        onClick={togglePlay}
      />

      {/* Overlay UI */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 pointer-events-none" />
      
      {/* Right Side Actions */}
      <div className="absolute right-3 bottom-24 flex flex-col items-center gap-6 z-10">
        <div className="flex flex-col items-center">
          <button 
            onClick={() => setIsLiked(!isLiked)}
            className={`p-2 active:scale-125 transition-all ${isLiked ? 'text-red-500' : 'text-white'}`}
          >
            <Heart size={32} fill={isLiked ? "currentColor" : "none"} />
          </button>
          <span className="text-white text-xs font-semibold">{likes}</span>
        </div>
        <div className="flex flex-col items-center">
          <button className="p-2 text-white">
            <MessageCircle size={32} />
          </button>
          <span className="text-white text-xs font-semibold">{comments}</span>
        </div>
        <button className="p-2 text-white">
          <Send size={28} />
        </button>
        <button className="p-2 text-white">
          <MoreVertical size={24} />
        </button>
        <div className="w-8 h-8 rounded-lg border-2 border-white overflow-hidden p-1 animate-spin-slow mt-2">
          <div className="bg-white w-full h-full rounded-sm" />
        </div>
      </div>

      {/* Bottom Info */}
      <div className="absolute left-4 bottom-20 right-16 z-10 text-white">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-white">
            <img src={`https://picsum.photos/seed/${username}/100/100`} alt={username} className="w-full h-full object-cover" />
          </div>
          <span className="font-bold text-sm">{username}</span>
          <button className="border border-white/50 px-2 py-0.5 rounded text-xs font-bold bg-white/10">Follow</button>
        </div>
        <p className="text-sm line-clamp-2 mb-3">{caption}</p>
        <div className="flex items-center gap-2">
          <Music size={14} />
          <marquee className="text-xs max-w-[150px]">{username} • Original Audio</marquee>
        </div>
      </div>
    </div>
  );
};

const Reels: React.FC = () => {
  const MOCK_REELS = [
    { id: '1', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-girl-in-neon-light-1282-large.mp4', username: 'neon_vibes', caption: 'Cyberpunk energy tonight! ⚡🌌', likes: '1.2M', comments: '12K' },
    { id: '2', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-waves-coming-to-the-beach-5016-large.mp4', username: 'ocean_escape', caption: 'Peaceful mornings by the sea. 🌊☀️', likes: '840K', comments: '5.2K' },
    { id: '3', videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-coffee-beans-falling-into-a-glass-jar-4822-large.mp4', username: 'caffeine_hub', caption: 'The perfect roast. ☕️🤎', likes: '320K', comments: '2.1K' },
  ];

  return (
    <div className="h-screen w-full overflow-y-scroll snap-y snap-mandatory no-scrollbar bg-black">
      {MOCK_REELS.map(reel => (
        <Reel key={reel.id} {...reel} />
      ))}
    </div>
  );
};

export default Reels;
