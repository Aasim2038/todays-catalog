'use client';

import { useState } from 'react';
import { Play, Badge } from 'lucide-react';

interface VideoItem {
  id: string;
  category: string;
  title: string;
  duration: string;
  metric: string;
  description: string;
  businessType: string;
  services: string;
}

const videos: VideoItem[] = [
  {
    id: '1',
    category: 'Local Shops (Bakery/Salon)',
    title: 'Premium Bakery Showcase',
    duration: '45 Secs',
    metric: '+40% Foot Traffic',
    description: 'Fresh pastries, beautiful lighting, dynamic captions',
    businessType: 'Bakery',
    services: 'Scripting + Premium Voiceover + Dynamic Captions',
  },
  {
    id: '2',
    category: 'Product Showcase',
    title: 'Product Launch Video',
    duration: '60 Secs',
    metric: '+55% Engagement',
    description: 'Cinematic product reveal with trending music',
    businessType: 'E-commerce',
    services: 'Professional Cinematography + Sound Design + Graphics',
  },
  {
    id: '3',
    category: 'Instagram/TikTok Reels',
    title: 'Viral Trending Reel',
    duration: '30 Secs',
    metric: '+200% Reach',
    description: 'Short-form content optimized for maximum virality',
    businessType: 'Social Media',
    services: 'Trending Audio + Effects + Hook Writing',
  },
  {
    id: '4',
    category: 'Local Shops (Bakery/Salon)',
    title: 'Salon Transformation',
    duration: '50 Secs',
    metric: '+35% Bookings',
    description: 'Before-after makeover with client testimonials',
    businessType: 'Salon',
    services: 'Scripting + Premium Voiceover + Dynamic Captions',
  },
];

const categories = ['All Videos', 'Local Shops (Bakery/Salon)', 'Product Showcase', 'Instagram/TikTok Reels'];

export default function Page() {
  const [selectedCategory, setSelectedCategory] = useState('All Videos');

  const filteredVideos = selectedCategory === 'All Videos'
    ? videos
    : videos.filter((video) => video.category === selectedCategory);

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent('Mujhe custom video order karna hai ₹300 mein. Meri shop ke liye bhi aisi video chahiye!');
    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-gray-100">
      {/* Header */}
      <header className="border-b border-gray-800 sticky top-0 z-40 bg-[#09090b]/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-center text-gray-100 mb-8">
            Hamare Video Samples & Categories
          </h1>

          {/* Filter Tabs */}
          <div className="flex overflow-x-auto whitespace-nowrap no-scrollbar pb-2 sm:overflow-x-visible sm:whitespace-normal sm:flex-wrap sm:justify-center sm:pb-0 gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium transition-all duration-300 text-sm sm:text-base ${
                  selectedCategory === category
                    ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/50'
                    : 'bg-gray-900 text-gray-300 border border-gray-700 hover:border-gray-600 hover:text-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-20">
          {filteredVideos.map((video) => (
            <div key={video.id} className="group flex flex-col h-full">
              {/* Video Card - Premium Phone Mockup */}
              <div className="relative aspect-[4/5] sm:aspect-[9/16] max-h-[360px] sm:max-h-[500px] mb-4 rounded-2xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 shadow-2xl transition-all duration-300 group-hover:border-cyan-500 group-hover:shadow-cyan-500/20">
                {/* Video Background with Gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-blue-600/20 to-purple-600/20 pointer-events-none" />

                {/* Decorative Video Preview */}
                <div className="absolute inset-0 bg-[#1a1a2e] flex items-center justify-center">
                  <div className="absolute inset-0 opacity-30 bg-[linear-gradient(45deg,transparent_25%,rgba(68,_68,_68,_.2)_25%,rgba(68,_68,_68,_.2)_50%,transparent_50%,transparent_75%,rgba(68,_68,_68,_.2)_75%,rgba(68,_68,_68,_.2))] bg-[length:40px_40px]" />
                  <div className="relative z-10 w-full h-full flex items-center justify-center">
                    <div className="space-y-6 text-center">
                      <div className="text-5xl sm:text-6xl opacity-80">🎬</div>
                      <p className="text-gray-400 text-sm">{video.title}</p>
                    </div>
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-cyan-500 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-cyan-500/50">
                    <Play className="w-8 h-8 text-black fill-black" />
                  </div>
                  <div className="text-center space-y-2">
                    <p className="text-cyan-400 font-bold text-lg">{video.duration}</p>
                    <p className="text-gray-100 font-semibold text-sm max-w-[80%]">{video.metric}</p>
                  </div>
                </div>

                {/* Duration Badge (Static) */}
                <div className="absolute top-4 right-4 z-20 bg-black/70 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-cyan-400 border border-cyan-500/50">
                  {video.duration}
                </div>
              </div>

              {/* Video Info Section */}
              <div className="bg-gray-900 rounded-lg p-4 border border-gray-800 flex-grow space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-100">{video.title}</h3>
                    <p className="text-gray-400 text-sm mt-1">{video.description}</p>
                  </div>
                </div>

                {/* Quick Info Strip */}
                <div className="border-t border-gray-700 pt-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase text-gray-400">What we did:</span>
                    <span className="text-sm text-gray-300">{video.services}</span>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold uppercase text-gray-400">Business Type:</span>
                    <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/30 px-3 py-1 rounded-full">
                      <Badge className="w-3 h-3 text-cyan-400" />
                      <span className="text-xs font-semibold text-cyan-400">{video.businessType}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#09090b]/80 backdrop-blur-md border-t border-gray-800 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-row items-center justify-between gap-4">
          <div className="text-left">
            <p className="text-sm sm:text-xl md:text-2xl font-bold text-gray-100">
              Aapki shop ke liye video chahiye?
            </p>
            <p className="text-xs sm:text-sm text-gray-400 mt-0.5 sm:mt-1">Custom video starting at ₹300</p>
          </div>
          <button
            onClick={handleWhatsAppOrder}
            className="shrink-0 px-4 sm:px-8 py-2.5 sm:py-3 bg-cyan-500 hover:bg-cyan-600 text-black font-bold text-xs sm:text-base rounded-lg transition-all duration-300 shadow-lg shadow-cyan-500/40 hover:shadow-cyan-500/60 transform hover:scale-105 active:scale-95"
          >
            Order Custom Video
          </button>
        </div>
      </div>

      {/* Padding for sticky CTA */}
      <div className="h-24" />
    </div>
  );
}
