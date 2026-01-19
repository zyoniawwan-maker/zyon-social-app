
import React, { useState } from 'react';
import { ChevronLeft, Camera, Phone, Video, Info, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MOCK_CHATS = [
  { id: '1', name: 'Sarah Miller', image: 'https://picsum.photos/seed/s1/100/100', lastMessage: 'Active 2h ago', status: 'online' },
  { id: '2', name: 'Jake Thorne', image: 'https://picsum.photos/seed/j1/100/100', lastMessage: 'See you there! 🙌', status: 'offline' },
  { id: '3', name: 'Elena Vance', image: 'https://picsum.photos/seed/e1/100/100', lastMessage: 'Sent a post', status: 'online' },
  { id: '4', name: 'Mike Ross', image: 'https://picsum.photos/seed/m1/100/100', lastMessage: 'That was awesome', status: 'offline' },
];

const Messages: React.FC = () => {
  const navigate = useNavigate();
  const [selectedChat, setSelectedChat] = useState<typeof MOCK_CHATS[0] | null>(null);
  const [msg, setMsg] = useState('');

  if (selectedChat) {
    return (
      <div className="fixed inset-0 bg-white dark:bg-black z-[60] flex flex-col">
        {/* Chat Header */}
        <header className="h-16 border-b border-gray-100 dark:border-zinc-800 flex items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <button onClick={() => setSelectedChat(null)}>
              <ChevronLeft size={28} />
            </button>
            <div className="w-8 h-8 rounded-full overflow-hidden">
              <img src={selectedChat.image} alt={selectedChat.name} />
            </div>
            <div>
              <p className="font-bold text-sm">{selectedChat.name}</p>
              <p className="text-[10px] text-green-500 font-medium">{selectedChat.status === 'online' ? 'Active now' : 'Active 2h ago'}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <Phone size={22} />
            <Video size={24} />
            <Info size={24} />
          </div>
        </header>

        {/* Chat Body */}
        <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-4">
          <div className="self-center my-10 text-center">
            <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-2 border">
              <img src={selectedChat.image} alt={selectedChat.name} />
            </div>
            <h3 className="font-bold text-lg">{selectedChat.name}</h3>
            <p className="text-gray-500 text-sm">Zyon User • 12K followers</p>
            <button className="bg-gray-100 dark:bg-zinc-800 px-4 py-1.5 rounded-lg text-sm font-semibold mt-4">View Profile</button>
          </div>
          
          <div className="self-end bg-indigo-500 text-white p-3 rounded-2xl rounded-tr-none max-w-[80%] text-sm">
            Hey! Did you see my latest post?
          </div>
          <div className="self-start bg-gray-100 dark:bg-zinc-800 p-3 rounded-2xl rounded-tl-none max-w-[80%] text-sm">
            Yeah! It looks amazing. Where was that taken?
          </div>
        </div>

        {/* Chat Input */}
        <div className="p-4">
          <div className="flex items-center gap-2 bg-gray-100 dark:bg-zinc-800 rounded-full px-4 py-2">
            <div className="bg-indigo-500 rounded-full p-1.5 text-white">
              <Camera size={18} fill="currentColor" />
            </div>
            <input 
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              placeholder="Message..." 
              className="flex-1 bg-transparent text-sm focus:outline-none"
            />
            {msg.trim() ? (
              <button className="font-bold text-indigo-500 text-sm">Send</button>
            ) : (
              <div className="flex gap-3 text-gray-500">
                <Send size={20} />
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto flex flex-col h-screen overflow-hidden">
      <header className="h-14 border-b border-gray-100 dark:border-zinc-800 flex items-center justify-between px-4 sticky top-0 bg-white dark:bg-black z-20">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)}><ChevronLeft size={28} /></button>
          <h2 className="text-xl font-bold">Messages</h2>
        </div>
        <PlusSquare size={24} />
      </header>

      <div className="p-4 flex gap-4 overflow-x-auto no-scrollbar">
        {MOCK_CHATS.filter(c => c.status === 'online').map(chat => (
          <div key={chat.id} className="flex flex-col items-center gap-1 shrink-0">
            <div className="relative">
              <div className="w-16 h-16 rounded-full overflow-hidden border p-0.5">
                <img src={chat.image} alt={chat.name} className="w-full h-full rounded-full" />
              </div>
              <div className="absolute bottom-1 right-1 w-3.5 h-3.5 bg-green-500 border-2 border-white dark:border-black rounded-full" />
            </div>
            <span className="text-xs text-gray-500 truncate w-16 text-center">{chat.name.split(' ')[0]}</span>
          </div>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-20">
        <h3 className="font-bold mb-4">Messages</h3>
        <div className="space-y-6">
          {MOCK_CHATS.map(chat => (
            <div 
              key={chat.id} 
              onClick={() => setSelectedChat(chat)}
              className="flex items-center gap-4 cursor-pointer hover:opacity-80 transition-opacity"
            >
              <div className="w-14 h-14 rounded-full overflow-hidden">
                <img src={chat.image} alt={chat.name} />
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm">{chat.name}</p>
                <p className="text-gray-500 text-xs">{chat.lastMessage}</p>
              </div>
              <Camera size={24} className="text-gray-400" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Helper used for the icon
const PlusSquare = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <line x1="12" y1="8" x2="12" y2="16" />
    <line x1="8" y1="12" x2="16" y2="12" />
  </svg>
);

export default Messages;
