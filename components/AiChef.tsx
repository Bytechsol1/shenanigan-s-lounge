import React, { useState } from 'react';
import { getChefRecommendation } from '../services/geminiService';

const AiChef: React.FC = () => {
  const [mood, setMood] = useState('');
  const [recommendation, setRecommendation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAskChef = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mood.trim()) return;

    setLoading(true);
    setRecommendation(null);
    
    const response = await getChefRecommendation(mood);
    setRecommendation(response);
    setLoading(false);
  };

  return (
    <section className="py-16 bg-emerald-900 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-emerald-800 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-emerald-950 rounded-full blur-3xl opacity-50"></div>

      <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
        <div className="inline-block p-3 bg-emerald-800/50 rounded-full mb-6 border border-emerald-400/30">
          <svg className="w-8 h-8 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        </div>
        
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Can't Decide? Ask the AI Bartender</h2>
        <p className="text-emerald-200 mb-8 text-lg">
          Tell us how you're feeling or what you're craving, and our AI will suggest the perfect Shenanigan's pairing.
        </p>

        <form onSubmit={handleAskChef} className="max-w-lg mx-auto mb-8 relative">
          <input
            type="text"
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            placeholder="e.g., Cold and tired, looking for something warm..."
            className="w-full px-6 py-4 rounded-full bg-white/10 border border-emerald-400/30 text-white placeholder-emerald-300/50 focus:outline-none focus:ring-2 focus:ring-emerald-400 backdrop-blur-md shadow-xl"
          />
          <button
            type="submit"
            disabled={loading || !mood}
            className="absolute right-2 top-2 bottom-2 px-6 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold rounded-full transition-all disabled:opacity-50"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-900 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-emerald-900 rounded-full animate-bounce delay-100"></span>
                <span className="w-2 h-2 bg-emerald-900 rounded-full animate-bounce delay-200"></span>
              </span>
            ) : (
              'Ask'
            )}
          </button>
        </form>

        {recommendation && (
          <div className="bg-white/10 border border-emerald-400/20 backdrop-blur-md p-6 rounded-2xl max-w-2xl mx-auto animate-fade-in-up text-left flex gap-4">
             <div className="flex-shrink-0 mt-1">
               <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-emerald-900 font-bold">AI</div>
             </div>
             <div>
               <p className="text-lg leading-relaxed">{recommendation}</p>
             </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default AiChef;