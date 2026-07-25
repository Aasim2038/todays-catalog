'use client';

import { useState } from 'react';
import { Play, Badge, Eye, X, ExternalLink } from 'lucide-react';

interface CatalogItem {
  id: string;
  title: string;
  type: 'video' | 'poster';
  category: 'Local Shops' | 'Product Ads' | 'Social Media';
  mediaUrl: string;
  thumbnailUrl: string;
  businessType: string;
  description: string;
  metric: string;
  services: string;
}

const catalogItems: CatalogItem[] = [
  {
    id: '1',
    title: 'Premium Bakery Showcase',
    type: 'video',
    category: 'Local Shops',
    mediaUrl: '/samples/bakery.mp4',
    thumbnailUrl: '/samples/bakery-thumb.jpg',
    businessType: 'Bakery',
    description: 'Fresh pastries, beautiful lighting, dynamic captions',
    metric: '+40% Foot Traffic',
    services: 'Scripting + Premium Voiceover + Dynamic Captions',
  },
  {
    id: '2',
    title: 'Product Launch Video',
    type: 'video',
    category: 'Product Ads',
    mediaUrl: '/samples/product.mp4',
    thumbnailUrl: '/samples/product-thumb.jpg',
    businessType: 'E-commerce',
    description: 'Cinematic product reveal with trending music',
    metric: '+55% Engagement',
    services: 'Professional Cinematography + Sound Design + Graphics',
  },
  {
    id: '3',
    title: 'Viral Trending Reel',
    type: 'video',
    category: 'Product Ads',
    mediaUrl: '/samples/reel.mp4',
    thumbnailUrl: '/samples/reel-thumb.jpg',
    businessType: 'Social Media',
    description: 'Short-form content optimized for maximum virality',
    metric: '+200% Reach',
    services: 'Trending Audio + Effects + Hook Writing',
  },
  {
    id: '4',
    title: 'Salon Transformation',
    type: 'video',
    category: 'Local Shops',
    mediaUrl: '/samples/salon.mp4',
    thumbnailUrl: '/samples/salon-thumb.jpg',
    businessType: 'Salon',
    description: 'Before-after makeover with client testimonials',
    metric: '+35% Bookings',
    services: 'Scripting + Premium Voiceover + Dynamic Captions',
  },
  {
    id: '5',
    title: 'Gourmet Burger Poster',
    type: 'poster',
    category: 'Local Shops',
    mediaUrl: '/samples/burger-poster.jpg',
    thumbnailUrl: '/samples/burger-poster-thumb.jpg',
    businessType: 'Restaurant',
    description: 'High-converting social media poster design for weekend deal',
    metric: '+50% Orders',
    services: 'Graphic Design + Copywriting',
  },
  {
    id: '6',
    title: 'Sleek Smartwatch Banner',
    type: 'poster',
    category: 'Product Ads',
    mediaUrl: '/samples/watch-banner.jpg',
    thumbnailUrl: '/samples/watch-banner-thumb.jpg',
    businessType: 'Electronics',
    description: 'Minimalist product banner design for premium wearable brand',
    metric: '+80% CTR',
    services: 'Creative Direction + Visual Design',
  },
];

const categories = ['All Work', 'Videos', 'Posters/Banners', 'Local Shops', 'Product Ads'];

function VideoCard({ item, onSelect }: { item: CatalogItem; onSelect: (item: CatalogItem) => void }) {
  return (
    <div className="group flex flex-col h-full">
      {/* Phone Mockup Container (strictly 9:16 aspect ratio) */}
      <div 
        onClick={() => onSelect(item)}
        className="relative aspect-[9/16] w-full rounded-[24px] border-[5px] border-zinc-800 bg-zinc-950 shadow-xl overflow-hidden cursor-pointer transition-all duration-300 group-hover:border-cyan-500/50 group-hover:shadow-lg group-hover:shadow-cyan-500/10 hover:-translate-y-1"
      >
        {/* Screen Bezel & Dynamic Island Cutout */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-14 h-4 bg-zinc-900 rounded-full z-30 flex items-center justify-between px-2 border border-zinc-800/80 pointer-events-none">
          <div className="w-1 h-1 rounded-full bg-zinc-950" />
          <div className="w-4 h-1 bg-zinc-950 rounded-full" />
        </div>

        {/* Diagonal Gloss Highlight Sweep */}
        <div className="absolute inset-0 z-10 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />

        {/* Subtle Media Tag Badge (Top-Left) */}
        <span className="absolute top-3 left-3 z-30 bg-black/60 backdrop-blur-md border border-cyan-500/30 text-[9px] font-bold text-cyan-400 px-2 py-0.5 rounded-full tracking-wider uppercase select-none">
          REEL / VIDEO
        </span>

        {/* Metric Pill (Top-Right) */}
        {item.metric && (
          <span className="absolute top-3 right-3 z-30 bg-black/60 backdrop-blur-md border border-emerald-500/30 text-[9px] font-bold text-emerald-400 px-2 py-0.5 rounded-full select-none">
            {item.metric}
          </span>
        )}

        {/* Thumbnail Background with Fallback */}
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 to-black flex items-center justify-center">
          <div className="absolute inset-0 opacity-15 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,_.05)_25%,rgba(255,255,255,_.05)_50%,transparent_50%,transparent_75%,rgba(255,255,255,_.05)_75%,rgba(255,255,255,_.05))] bg-[length:30px_30px]" />
          
          {item.thumbnailUrl ? (
            <img 
              src={item.thumbnailUrl} 
              alt={item.title} 
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700 ease-out"
            />
          ) : null}

          {/* Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

          {/* Fallback Text inside layout */}
          <div className="absolute inset-0 p-4 flex flex-col items-center justify-center text-center select-none pointer-events-none">
            <span className="text-4xl mb-2 filter drop-shadow-[0_0_15px_rgba(34,211,238,0.3)] animate-pulse">🎬</span>
            <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Play Preview</p>
          </div>

          {/* Central Play Icon Overlay */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-12 h-12 rounded-full bg-cyan-500/90 text-black flex items-center justify-center transform scale-90 group-hover:scale-100 group-hover:bg-cyan-400 transition-all duration-300 shadow-lg shadow-cyan-500/25 group-hover:shadow-cyan-500/40">
              <Play className="w-5 h-5 text-black fill-black ml-0.5" />
            </div>
          </div>
        </div>
      </div>

      {/* Info Details Cleanly Rendered Below Media */}
      <div className="mt-3 px-1 flex flex-col flex-grow">
        <h3 className="text-xs sm:text-sm font-bold text-zinc-100 line-clamp-1 group-hover:text-cyan-400 transition-colors">
          {item.title}
        </h3>
        <p className="text-[11px] text-zinc-400 line-clamp-2 mt-0.5 leading-snug flex-grow">
          {item.description}
        </p>
        <div className="mt-2 pt-2 border-t border-zinc-900 flex flex-col gap-1.5 text-[10px]">
          <div className="flex items-center gap-1.5 text-zinc-500">
            <span className="font-bold uppercase tracking-wider text-[9px] shrink-0 text-zinc-400">Services:</span>
            <span className="text-zinc-300 truncate">{item.services}</span>
          </div>
          <div className="flex items-center gap-1 text-cyan-400 bg-cyan-950/20 border border-cyan-900/40 px-2 py-0.5 rounded w-max mt-1">
            <Badge className="w-2.5 h-2.5 text-cyan-400" />
            <span className="font-bold text-[9px] uppercase tracking-wider">{item.businessType}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function PosterCard({ item, onSelect }: { item: CatalogItem; onSelect: (item: CatalogItem) => void }) {
  return (
    <div className="group flex flex-col h-full">
      {/* Poster Media Container (strictly 4:5 aspect ratio) */}
      <div 
        onClick={() => onSelect(item)}
        className="relative aspect-[4/5] w-full rounded-2xl border border-zinc-800 bg-zinc-950 shadow-xl overflow-hidden cursor-pointer transition-all duration-300 group-hover:border-purple-500/50 group-hover:shadow-lg group-hover:shadow-purple-500/10 hover:-translate-y-1"
      >
        {/* Diagonal Gloss Highlight Sweep */}
        <div className="absolute inset-0 z-10 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />

        {/* Subtle Media Tag Badge (Top-Left) */}
        <span className="absolute top-3 left-3 z-30 bg-black/60 backdrop-blur-md border border-purple-500/30 text-[9px] font-bold text-purple-400 px-2 py-0.5 rounded-full tracking-wider uppercase select-none">
          POSTER / GRAPHIC
        </span>

        {/* Metric Pill (Top-Right) */}
        {item.metric && (
          <span className="absolute top-3 right-3 z-30 bg-black/60 backdrop-blur-md border border-emerald-500/30 text-[9px] font-bold text-emerald-400 px-2 py-0.5 rounded-full select-none">
            {item.metric}
          </span>
        )}

        {/* Thumbnail Background with Fallback */}
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 to-black flex items-center justify-center">
          <div className="absolute inset-0 opacity-15 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,_.05)_25%,rgba(255,255,255,_.05)_50%,transparent_50%,transparent_75%,rgba(255,255,255,_.05)_75%,rgba(255,255,255,_.05))] bg-[length:30px_30px]" />
          
          {item.thumbnailUrl || item.mediaUrl ? (
            <img 
              src={item.thumbnailUrl || item.mediaUrl} 
              alt={item.title} 
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700 ease-out"
            />
          ) : null}

          {/* Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

          {/* Fallback Text inside layout */}
          <div className="absolute inset-0 p-4 flex flex-col items-center justify-center text-center select-none pointer-events-none">
            <span className="text-4xl mb-2 filter drop-shadow-[0_0_15px_rgba(168,85,247,0.3)] animate-pulse">🎨</span>
            <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">View Design</p>
          </div>

          {/* Central Eye Icon Overlay */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-12 h-12 rounded-full bg-purple-500/90 text-white flex items-center justify-center transform scale-90 group-hover:scale-100 group-hover:bg-purple-400 transition-all duration-300 shadow-lg shadow-purple-500/25 group-hover:shadow-purple-500/40">
              <Eye className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Info Details Cleanly Rendered Below Media */}
      <div className="mt-3 px-1 flex flex-col flex-grow">
        <h3 className="text-xs sm:text-sm font-bold text-zinc-100 line-clamp-1 group-hover:text-purple-400 transition-colors">
          {item.title}
        </h3>
        <p className="text-[11px] text-zinc-400 line-clamp-2 mt-0.5 leading-snug flex-grow">
          {item.description}
        </p>
        <div className="mt-2 pt-2 border-t border-zinc-900 flex flex-col gap-1.5 text-[10px]">
          <div className="flex items-center gap-1.5 text-zinc-500">
            <span className="font-bold uppercase tracking-wider text-[9px] shrink-0 text-zinc-400">Services:</span>
            <span className="text-zinc-300 truncate">{item.services}</span>
          </div>
          <div className="flex items-center gap-1 text-purple-400 bg-purple-950/20 border border-purple-900/40 px-2 py-0.5 rounded w-max mt-1">
            <Badge className="w-2.5 h-2.5 text-purple-400" />
            <span className="font-bold text-[9px] uppercase tracking-wider">{item.businessType}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function PreviewModal({ item, onClose }: { item: CatalogItem; onClose: () => void }) {
  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(`Mujhe "${item.title}" jaisa creative design/video order karna hai. Meri shop ke liye details share karta/karti hoon.`);
     window.open(`https://wa.me/918007862072?text=${message}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 transition-all duration-300">
      {/* Background overlay click handler */}
      <div 
        className="absolute inset-0" 
        onClick={onClose} 
      />
      
      <div className="relative bg-[#0d0d11] border border-zinc-800 rounded-3xl w-full max-w-4xl shadow-2xl z-10 overflow-hidden flex flex-col md:flex-row max-h-[90vh] md:max-h-[85vh]">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-40 p-2 bg-black/50 border border-zinc-850 text-zinc-400 hover:text-white rounded-full hover:bg-zinc-900 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Media Side */}
        <div className="flex-1 bg-black flex items-center justify-center p-6 min-h-[320px] md:min-h-0 md:max-h-[85vh]">
          {item.type === 'video' ? (
            <div className="relative aspect-[9/16] w-full max-w-[280px] sm:max-w-[320px] rounded-[24px] overflow-hidden border-[5px] border-zinc-800 shadow-xl bg-zinc-950 flex items-center justify-center">
              <video 
                src={item.mediaUrl} 
                controls 
                autoPlay 
                loop
                playsInline
                className="w-full h-full object-cover"
                poster={item.thumbnailUrl}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const fallbackDiv = e.currentTarget.parentElement?.querySelector('.video-fallback');
                  if (fallbackDiv) {
                    fallbackDiv.classList.remove('hidden');
                  }
                }}
              />
              <div className="video-fallback hidden flex flex-col items-center justify-center text-center p-6">
                <span className="text-5xl mb-3 animate-bounce">🎬</span>
                <p className="text-zinc-200 text-sm font-bold">{item.title}</p>
                <p className="text-zinc-500 text-xs mt-3 px-4 leading-normal">
                  Video preview file `{item.mediaUrl}` will load here once uploaded.
                </p>
              </div>
            </div>
          ) : (
            <div className="relative aspect-[4/5] w-full max-w-[380px] rounded-2xl overflow-hidden border border-zinc-800 shadow-xl bg-zinc-950 flex items-center justify-center">
              <img 
                src={item.mediaUrl} 
                alt={item.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const fallbackDiv = e.currentTarget.parentElement?.querySelector('.image-fallback');
                  if (fallbackDiv) {
                    fallbackDiv.classList.remove('hidden');
                  }
                }}
              />
              <div className="image-fallback hidden flex flex-col items-center justify-center text-center p-6">
                <span className="text-5xl mb-3 animate-bounce">🎨</span>
                <p className="text-zinc-200 text-sm font-bold">{item.title}</p>
                <p className="text-zinc-500 text-xs mt-3 px-4 leading-normal">
                  Poster file `{item.mediaUrl}` will load here once uploaded.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Details Side */}
        <div className="w-full md:w-[365px] p-6 md:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-zinc-850 bg-[#0d0d11] overflow-y-auto">
          <div className="space-y-6">
            <div>
              <span className={`inline-block text-[9px] font-black tracking-wider px-3 py-1 rounded-full uppercase border ${
                item.type === 'video' 
                  ? 'bg-cyan-950/40 border-cyan-800/60 text-cyan-400' 
                  : 'bg-purple-950/40 border-purple-800/60 text-purple-400'
              }`}>
                {item.type === 'video' ? 'Reel / Video Sample' : 'Poster / Graphic Sample'}
              </span>
              
              <h2 className="text-xl sm:text-2xl font-black text-white mt-3.5 leading-tight tracking-tight">
                {item.title}
              </h2>
            </div>

            <div className="space-y-4">
              <div className="border-b border-zinc-900 pb-3">
                <h4 className="text-[9px] font-extrabold uppercase tracking-wider text-zinc-500">Business Type</h4>
                <p className="text-zinc-200 text-sm font-bold mt-0.5">{item.businessType}</p>
              </div>

              <div className="border-b border-zinc-900 pb-3">
                <h4 className="text-[9px] font-extrabold uppercase tracking-wider text-zinc-500">Description</h4>
                <p className="text-zinc-300 text-xs sm:text-sm mt-0.5 leading-relaxed">{item.description}</p>
              </div>

              {item.metric && (
                <div className="border-b border-zinc-900 pb-3">
                  <h4 className="text-[9px] font-extrabold uppercase tracking-wider text-zinc-500">Estimated Performance</h4>
                  <div className="inline-flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/30 px-3 py-0.5 rounded-full mt-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-emerald-400 font-extrabold text-xs">{item.metric}</span>
                  </div>
                </div>
              )}

              <div>
                <h4 className="text-[9px] font-extrabold uppercase tracking-wider text-zinc-500">Services Included</h4>
                <p className="text-zinc-300 text-xs sm:text-sm mt-0.5 leading-relaxed">{item.services}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-zinc-900">
            <button
              onClick={handleWhatsAppOrder}
              className={`w-full py-3 font-extrabold text-xs sm:text-sm rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg ${
                item.type === 'video'
                  ? 'bg-cyan-500 text-black hover:bg-cyan-400 shadow-cyan-500/20 hover:shadow-cyan-500/40'
                  : 'bg-purple-500 text-white hover:bg-purple-400 shadow-purple-500/20 hover:shadow-purple-500/40'
              } transform hover:scale-[1.02] active:scale-[0.98]`}
            >
              Order Similar Style
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  const [selectedCategory, setSelectedCategory] = useState('All Work');
  const [selectedPreviewItem, setSelectedPreviewItem] = useState<CatalogItem | null>(null);

  const filteredItems = catalogItems.filter((item) => {
    if (selectedCategory === 'All Work') return true;
    if (selectedCategory === 'Videos') return item.type === 'video';
    if (selectedCategory === 'Posters/Banners') return item.type === 'poster';
    if (selectedCategory === 'Local Shops') return item.category === 'Local Shops';
    if (selectedCategory === 'Product Ads') return item.category === 'Product Ads';
    return true;
  });

  const videoItems = filteredItems.filter((item) => item.type === 'video');
  const posterItems = filteredItems.filter((item) => item.type === 'poster');

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent('Mujhe custom video order karna hai. Meri shop ke liye bhi aisi video chahiye!');
    window.open(`https://wa.me/918007862072?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-gray-100 flex flex-col justify-between">
      {/* Header */}
      <header className="border-b border-gray-800 sticky top-0 z-40 bg-[#09090b]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
            <span className="text-xl sm:text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              TODAYS DIGITAL GROUP
            </span>
            <span className="text-xs sm:text-sm font-semibold text-gray-400 bg-gray-900 border border-gray-800 px-3 py-1 rounded-full">
              Premium Marketing Samples
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-center text-gray-100 mb-5 tracking-tight">
            Our Work Showcase
          </h1>

          {/* Filter Tabs */}
          <div className="flex overflow-x-auto whitespace-nowrap no-scrollbar pb-2 sm:overflow-x-visible sm:whitespace-normal sm:flex-wrap sm:justify-center sm:pb-0 gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg font-semibold transition-all duration-300 text-xs sm:text-sm ${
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
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 min-h-[calc(100vh-280px)] w-full">
        
        {/* Videos Grid Section (Strict 9:16 layout) */}
        {videoItems.length > 0 && (
          <div className="mb-16">
            <h2 className="text-base sm:text-lg font-black text-zinc-200 mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Reels & Short Videos
              <span className="text-xs font-normal text-zinc-500 ml-1">({videoItems.length})</span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {videoItems.map((item) => (
                <VideoCard key={item.id} item={item} onSelect={setSelectedPreviewItem} />
              ))}
            </div>
          </div>
        )}

        {/* Posters Grid Section (Strict 4:5 layout) */}
        {posterItems.length > 0 && (
          <div className="mb-16">
            <h2 className="text-base sm:text-lg font-black text-zinc-200 mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
              Graphics & Marketing Posters
              <span className="text-xs font-normal text-zinc-500 ml-1">({posterItems.length})</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {posterItems.map((item) => (
                <PosterCard key={item.id} item={item} onSelect={setSelectedPreviewItem} />
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20 bg-zinc-950/30 border border-zinc-900 rounded-3xl p-8 max-w-md mx-auto">
            <span className="text-4xl block mb-3">🔍</span>
            <h3 className="text-lg font-bold text-zinc-300">No items found</h3>
            <p className="text-zinc-500 text-xs mt-1">Please try selecting a different category or service.</p>
          </div>
        )}

      </main>

      {/* Footer Branding Area */}
      <footer className="border-t border-gray-800 bg-[#09090b] py-8 px-4 sm:px-6 lg:px-8 text-center text-gray-500 mb-16">
        <div className="max-w-7xl mx-auto space-y-3">
          <p className="text-sm font-semibold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 uppercase">
            TODAYS DIGITAL GROUP
          </p>
          <p className="text-xs text-gray-400 max-w-md mx-auto">
            © {new Date().getFullYear()} Todays Digital Group. All rights reserved. High-quality marketing video production and creative designs.
          </p>
        </div>
      </footer>

      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#09090b]/90 backdrop-blur-md border-t border-gray-800 py-3 sm:py-2 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-row items-center justify-between gap-4">
          <div className="text-left">
            <p className="text-xs sm:text-sm font-bold text-gray-100 tracking-tight leading-none">
              Aapki shop ke liye video chahiye?
            </p>
            <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5">Custom video starting at ₹300</p>
          </div>
          <button
            onClick={handleWhatsAppOrder}
            className="shrink-0 px-4 sm:px-6 py-2 bg-cyan-500 hover:bg-cyan-600 text-black font-bold text-xs sm:text-sm rounded-lg transition-all duration-300 shadow-lg shadow-cyan-500/40 hover:shadow-cyan-500/60 transform hover:scale-105 active:scale-95"
          >
            Order Custom Video
          </button>
        </div>
      </div>

      {/* Preview Modal */}
      {selectedPreviewItem && (
        <PreviewModal 
          item={selectedPreviewItem} 
          onClose={() => setSelectedPreviewItem(null)} 
        />
      )}
    </div>
  );
}


