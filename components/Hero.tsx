import React from 'react';
import { BUSINESS_INFO } from '../constants';

interface HeroProps {
  scrollToMenu: () => void;
}

const Hero: React.FC<HeroProps> = ({ scrollToMenu }) => {
  return (
    <div className="relative h-[80vh] w-full bg-slate-900 overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
        style={{ backgroundImage: `url('https://picsum.photos/seed/pubinterior/1920/1080')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/50" />

      <div className="relative h-full flex flex-col items-center justify-center text-center px-4 max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-4 tracking-tight drop-shadow-lg">
          {BUSINESS_INFO.name}
        </h1>
        <p className="text-xl md:text-2xl text-slate-200 mb-8 font-light max-w-2xl drop-shadow-md">
          Fairbanks' Premier Cocktail Lounge & Restaurant
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={scrollToMenu}
            className="px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full transition-all shadow-lg hover:shadow-emerald-500/30 transform hover:-translate-y-1"
          >
            View Menu
          </button>
          <a 
            href={`tel:${BUSINESS_INFO.phone}`}
            className="px-8 py-3 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border border-white/30 font-semibold rounded-full transition-all"
          >
            Call for Hours
          </a>
        </div>
        
        <div className="mt-12 p-4 bg-black/40 backdrop-blur-sm rounded-lg border border-white/10">
          <p className="text-emerald-400 font-semibold uppercase tracking-wider text-sm">Location</p>
          <p className="text-white">{BUSINESS_INFO.address}, Fairbanks, AK</p>
        </div>
      </div>
    </div>
  );
};

export default Hero;