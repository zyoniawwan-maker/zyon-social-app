
import React from 'react';
import { Search } from 'lucide-react';

const Explore: React.FC = () => {
  const gridItems = Array.from({ length: 24 }).map((_, i) => ({
    id: i,
    image: `https://picsum.photos/seed/explore-${i}/400/400`,
    isTall: i % 7 === 1,
  }));

  return (
    <div className="max-w-xl mx-auto">
      {/* Search Header */}
      <div className="sticky top-0 bg-white dark:bg-black p-3 z-10">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search" 
            className="w-full bg-gray-100 dark:bg-zinc-800 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300 dark:focus:ring-zinc-600 transition-all"
          />
        </div>
      </div>

      {/* Explore Grid */}
      <div className="grid grid-cols-3 gap-0.5 px-0.5">
        {gridItems.map((item) => (
          <div 
            key={item.id} 
            className={`relative group cursor-pointer overflow-hidden aspect-square ${item.isTall ? 'row-span-2 aspect-auto' : ''}`}
          >
            <img 
              src={item.image} 
              alt="Explore content" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Explore;
