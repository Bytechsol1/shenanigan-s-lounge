import React from 'react';
import { BUSINESS_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        
        <div>
          <h3 className="text-white text-xl font-serif font-bold mb-4">{BUSINESS_INFO.name}</h3>
          <p className="mb-2">Cocktail Lounges, Restaurants</p>
          <p className="mb-4">Fairbanks' favorite spot for shenanigans.</p>
          <a href="#" className="text-emerald-500 hover:text-emerald-400 underline">Claim This Business</a>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Contact</h4>
          <p className="mb-1 text-white">{BUSINESS_INFO.address}</p>
          <p className="mb-4">{BUSINESS_INFO.cityStateZip}</p>
          <p className="mb-4">
            <a href={`tel:${BUSINESS_INFO.phone}`} className="hover:text-white transition-colors text-lg">
              {BUSINESS_INFO.phone}
            </a>
          </p>
          <a href={BUSINESS_INFO.website} target="_blank" rel="noreferrer" className="text-sm hover:text-emerald-500 transition-colors break-words">
            {BUSINESS_INFO.website}
          </a>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Hours</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between md:justify-start gap-4">
              <span className="w-20">Mon - Thu:</span>
              <span className="text-white">4:00 PM - 12:00 AM</span>
            </li>
            <li className="flex justify-between md:justify-start gap-4">
              <span className="w-20">Fri - Sat:</span>
              <span className="text-white">4:00 PM - 2:00 AM</span>
            </li>
            <li className="flex justify-between md:justify-start gap-4">
              <span className="w-20">Sunday:</span>
              <span className="text-white">Closed</span>
            </li>
          </ul>
        </div>

      </div>
      <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-sm">
        <p>&copy; {new Date().getFullYear()} Shenanigan's. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white">Terms</a>
          <a href="#" className="hover:text-white">Privacy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;