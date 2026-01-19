
import React, { useState } from 'react';
import { Camera, Image as ImageIcon, MapPin, ChevronRight, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Upload: React.FC = () => {
  const navigate = useNavigate();
  const [selectedMedia, setSelectedMedia] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setSelectedMedia(url);
    }
  };

  const handleUpload = () => {
    setIsUploading(true);
    // Simulate API call
    setTimeout(() => {
      setIsUploading(false);
      navigate('/');
    }, 2000);
  };

  if (selectedMedia) {
    return (
      <div className="max-w-xl mx-auto min-h-screen bg-white dark:bg-black flex flex-col">
        <header className="h-14 flex items-center justify-between px-4 border-b dark:border-zinc-800">
          <button onClick={() => setSelectedMedia(null)}>
            <X size={24} />
          </button>
          <h2 className="font-bold">New Post</h2>
          <button 
            onClick={handleUpload}
            disabled={isUploading}
            className="text-blue-500 font-bold disabled:opacity-50"
          >
            {isUploading ? 'Sharing...' : 'Share'}
          </button>
        </header>

        <div className="flex p-4 gap-4">
          <div className="w-20 h-20 aspect-square rounded-lg overflow-hidden shrink-0">
            <img src={selectedMedia} alt="Preview" className="w-full h-full object-cover" />
          </div>
          <textarea 
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Write a caption..." 
            className="flex-1 bg-transparent text-sm pt-2 focus:outline-none resize-none"
            rows={4}
          />
        </div>

        <div className="border-y dark:border-zinc-800 divide-y dark:divide-zinc-800 text-sm">
          <div className="p-4 flex items-center justify-between cursor-pointer active:bg-gray-50 dark:active:bg-zinc-900">
            <span>Tag people</span>
            <ChevronRight size={18} className="text-gray-400" />
          </div>
          <div className="p-4 flex items-center justify-between cursor-pointer active:bg-gray-50 dark:active:bg-zinc-900">
            <div className="flex items-center gap-2">
              <MapPin size={18} />
              <span>Add location</span>
            </div>
            <ChevronRight size={18} className="text-gray-400" />
          </div>
        </div>

        {isUploading && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl text-center">
              <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="font-medium">Uploading your moment...</p>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto pt-20 px-6 flex flex-col items-center justify-center gap-8 text-center">
      <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white shadow-xl shadow-purple-500/20">
        <Camera size={40} />
      </div>
      <div>
        <h2 className="text-2xl font-bold mb-2">Create new post</h2>
        <p className="text-gray-500">Share your photos and videos with your friends and followers on Zyon.</p>
      </div>

      <div className="w-full flex flex-col gap-3">
        <label className="cursor-pointer w-full flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-3 px-6 rounded-xl transition-colors active:scale-95">
          <ImageIcon size={20} />
          Select from gallery
          <input type="file" className="hidden" accept="image/*,video/*" onChange={handleFileChange} />
        </label>
        
        <button className="flex items-center justify-center gap-2 bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 font-bold py-3 px-6 rounded-xl transition-colors active:scale-95">
          <Camera size={20} />
          Open Camera
        </button>
      </div>
    </div>
  );
};

export default Upload;
