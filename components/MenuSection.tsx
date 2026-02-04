import React, { useState } from 'react';
import { MenuItem } from '../types';
import { MENU_ITEMS } from '../constants';

const categories: Array<MenuItem['category'] | 'All'> = ['All', 'Appetizers', 'Entrees', 'Cocktails', 'Non-Alcoholic', 'Dessert'];

const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<MenuItem['category'] | 'All'>('All');

  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">Our Menu</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            From quick bites to full meals and signature libations, explore what Shenanigan's has to offer.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? 'bg-slate-900 text-white shadow-lg scale-105'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group flex flex-col h-full">
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={item.imageUrl} 
                  alt={item.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end text-white">
                    <span className="font-bold text-lg drop-shadow-md">{item.name}</span>
                    <span className="bg-emerald-600/90 backdrop-blur-sm px-3 py-1 rounded-full font-bold text-sm shadow-sm border border-emerald-500/50">
                        ${item.price}
                    </span>
                </div>
                {item.popular && (
                  <div className="absolute top-4 left-4 bg-amber-400 text-amber-950 px-3 py-1 rounded-full text-xs font-bold shadow-lg uppercase tracking-wide z-10">
                    Popular
                  </div>
                )}
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-grow">
                  {item.description}
                </p>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider bg-slate-100 px-2 py-1 rounded">
                        {item.category}
                    </span>
                    <button className="text-emerald-600 text-sm font-semibold hover:text-emerald-800 transition-colors">
                        Details &rarr;
                    </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;