import React, { useState } from 'react';
import { INITIAL_REVIEWS } from '../constants';
import { Review } from '../types';

const RATING_LABELS: Record<number, string> = {
  1: 'Disappointing',
  2: 'Not the worst...',
  3: 'About what I expected',
  4: 'Better than most',
  5: 'First-class'
};

const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [newReview, setNewReview] = useState({ name: '', rating: 5, text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API delay
    setTimeout(() => {
      const review: Review = {
        id: Date.now().toString(),
        author: newReview.name || 'Anonymous',
        rating: newReview.rating,
        text: newReview.text,
        date: new Date().toISOString().split('T')[0]
      };
      
      setReviews([review, ...reviews]);
      setNewReview({ name: '', rating: 5, text: '' });
      setIsSubmitting(false);
    }, 800);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <svg 
        key={i} 
        className={`w-5 h-5 ${i < rating ? 'text-amber-400' : 'text-slate-300'}`} 
        fill="currentColor" 
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <section id="reviews" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Reviews List */}
          <div>
            <h2 className="text-3xl font-serif font-bold text-slate-900 mb-8">What People Say</h2>
            <div className="space-y-8">
              {reviews.map((review) => (
                <div key={review.id} className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
                        {review.author.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 leading-tight">{review.author}</h4>
                        <span className="text-xs text-slate-500">{review.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex text-amber-400">
                      {renderStars(review.rating)}
                    </div>
                    <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                      {RATING_LABELS[review.rating]}
                    </span>
                  </div>
                  <p className="text-slate-600 italic">"{review.text}"</p>
                </div>
              ))}
            </div>
          </div>

          {/* Write a Review Form */}
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xl h-fit sticky top-24">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Write a Review</h3>
            <p className="text-slate-500 mb-6 text-sm">
              Be the first to review! Share your experience.
            </p>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Rating</label>
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between gap-1">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setNewReview({...newReview, rating: num})}
                        className={`flex-1 h-12 rounded-lg flex items-center justify-center font-bold text-lg transition-all ${
                          newReview.rating === num 
                            ? 'bg-emerald-600 text-white shadow-md transform scale-105' 
                            : 'bg-slate-50 border border-slate-200 text-slate-400 hover:border-emerald-400 hover:text-emerald-600'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                  <div className="text-center font-medium text-emerald-700 bg-emerald-50 py-2 rounded-lg text-sm transition-all">
                    {RATING_LABELS[newReview.rating]}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Your Name</label>
                <input
                  type="text"
                  required
                  value={newReview.name}
                  onChange={(e) => setNewReview({...newReview, name: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Review</label>
                <textarea
                  required
                  value={newReview.text}
                  onChange={(e) => setNewReview({...newReview, text: e.target.value})}
                  rows={4}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none resize-none transition-all"
                  placeholder="Tell us about your visit..."
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-slate-900 text-white font-bold rounded-lg hover:bg-emerald-700 transition-colors shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Posting...' : 'Post Review'}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;