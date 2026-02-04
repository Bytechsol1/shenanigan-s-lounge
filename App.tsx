import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import GallerySection from './components/GallerySection';
import ReviewsSection from './components/ReviewsSection';
import AiChef from './components/AiChef';
import Footer from './components/Footer';

const App: React.FC = () => {
  const scrollToMenu = () => {
    const el = document.getElementById('menu');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero scrollToMenu={scrollToMenu} />
        <MenuSection />
        <GallerySection />
        <AiChef />
        <ReviewsSection />
        
        {/* Simple Map/Location visual separator before footer */}
        <section id="contact" className="h-64 md:h-80 bg-slate-200 relative">
             <div className="absolute inset-0 flex items-center justify-center bg-slate-300">
                <p className="text-slate-500 font-semibold">Map Placeholder - Fairbanks, AK</p>
                {/* 
                  Ideally, use Google Maps API here. 
                  For now, using a static image placeholder representation 
                */}
                <img 
                  src="https://picsum.photos/seed/map/1200/400?grayscale&blur=2" 
                  alt="Map Location" 
                  className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-multiply"
                />
             </div>
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="bg-white/90 backdrop-blur px-6 py-4 rounded-xl shadow-lg text-center">
                    <p className="font-bold text-slate-900">2406 S Cushman St</p>
                    <p className="text-slate-600 text-sm">Fairbanks, AK 99701</p>
                    <a 
                      href="https://www.google.com/maps/search/?api=1&query=Shenanigan's+Fairbanks+AK" 
                      target="_blank" 
                      rel="noreferrer"
                      className="inline-block mt-2 text-emerald-600 text-sm font-bold pointer-events-auto hover:underline"
                    >
                      Get Directions &rarr;
                    </a>
                </div>
             </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;