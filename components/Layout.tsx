
import React from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { Home, Search, PlayCircle, PlusSquare, User, MessageCircle, Heart } from 'lucide-react';

const Layout: React.FC = () => {
  const location = useLocation();
  const isReels = location.pathname === '/reels';

  return (
    <div className={`min-h-screen flex flex-col ${isReels ? 'bg-black text-white' : 'bg-white dark:bg-black dark:text-white'}`}>
      {/* Top Mobile Bar (only for Home) */}
      {location.pathname === '/' && (
        <header className="fixed top-0 left-0 right-0 h-14 border-b border-gray-200 dark:border-zinc-800 bg-white dark:bg-black z-50 px-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-transparent bg-clip-text">
            Zyon
          </h1>
          <div className="flex gap-4">
            <Heart size={24} className="cursor-pointer" />
            <NavLink to="/messages">
              <MessageCircle size={24} />
            </NavLink>
          </div>
        </header>
      )}

      {/* Main Content Area */}
      <main className={`flex-1 pb-16 ${location.pathname === '/' ? 'pt-14' : ''}`}>
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className={`fixed bottom-0 left-0 right-0 h-16 border-t ${isReels ? 'bg-black border-zinc-800' : 'bg-white dark:bg-black border-gray-200 dark:border-zinc-800'} z-50 flex items-center justify-around px-2`}>
        <NavLink 
          to="/" 
          className={({ isActive }) => `p-2 rounded-lg transition-transform active:scale-90 ${isActive ? 'text-black dark:text-white scale-110' : 'text-gray-400'}`}
        >
          <Home size={28} />
        </NavLink>
        <NavLink 
          to="/explore" 
          className={({ isActive }) => `p-2 rounded-lg transition-transform active:scale-90 ${isActive ? 'text-black dark:text-white scale-110' : 'text-gray-400'}`}
        >
          <Search size={28} />
        </NavLink>
        <NavLink 
          to="/reels" 
          className={({ isActive }) => `p-2 rounded-lg transition-transform active:scale-90 ${isActive ? 'text-black dark:text-white scale-110' : 'text-gray-400'}`}
        >
          <PlayCircle size={28} />
        </NavLink>
        <NavLink 
          to="/upload" 
          className={({ isActive }) => `p-2 rounded-lg transition-transform active:scale-90 ${isActive ? 'text-black dark:text-white scale-110' : 'text-gray-400'}`}
        >
          <PlusSquare size={28} />
        </NavLink>
        <NavLink 
          to="/profile" 
          className={({ isActive }) => `p-2 rounded-lg transition-transform active:scale-90 ${isActive ? 'text-black dark:text-white scale-110' : 'text-gray-400'}`}
        >
          <User size={28} />
        </NavLink>
      </nav>
    </div>
  );
};

export default Layout;
