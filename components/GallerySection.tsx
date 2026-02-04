import React from 'react';
import { GALLERY_IMAGES } from '../constants';

const GallerySection: React.FC = () => {
  return (
    <section id="gallery" className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Gallery</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
             A glimpse into the Shenanigan's experience. Good food, great drinks, and better company.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {GALLERY_IMAGES.map((img, index) => (
            <div 
              key={img.id} 
              className={`relative group overflow-hidden rounded-xl cursor-pointer ${
                index % 3 === 0 ? 'md:col-span-2 lg:col-span-1' : ''
              } ${index === 1 ? 'lg:col-span-2' : ''}`}
            >
              <img 
                src={img.url} 
                alt={img.alt} 
                className="w-full h-64 md:h-80 object-cover transform transition-transform duration-700 group-hover:scale-105 filter brightness-90 group-hover:brightness-100"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-serif font-bold text-xl tracking-wide border-b-2 border-emerald-500 pb-1">
                  {img.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;