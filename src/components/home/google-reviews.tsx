import { googleReviewStats, getRecentReviews } from "@/data/reviews";
import { Star } from "lucide-react";

export default function GoogleReviews() {
  const recent = getRecentReviews(3);
  
  return (
    <section className="py-16 bg-slate-950 border-t border-white/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 lg:p-12">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            
            {/* Stats Left */}
            <div className="w-full lg:w-1/3 text-center lg:text-left flex flex-col items-center lg:items-start">
              <div className="flex items-center gap-2 mb-2">
                <svg className="w-8 h-8" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                <span className="text-xl font-bold text-white tracking-tight">Reviews</span>
              </div>
              
              <div className="text-6xl font-extrabold text-white mb-2">{googleReviewStats.averageRating}</div>
              <div className="flex gap-1 text-amber-400 mb-2">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className={`w-6 h-6 ${i <= Math.round(googleReviewStats.averageRating) ? "fill-current" : "text-slate-700"}`} />
                ))}
              </div>
              <p className="text-slate-400">Based on {googleReviewStats.totalReviews.toLocaleString()}+ reviews</p>
            </div>

            {/* Breakdown Center */}
            <div className="w-full lg:w-1/3 space-y-3">
              {[5, 4, 3, 2, 1].map((stars) => {
                const percentage = googleReviewStats.breakdown[stars as keyof typeof googleReviewStats.breakdown];
                return (
                  <div key={stars} className="flex items-center gap-3">
                    <div className="text-slate-300 text-sm font-medium w-8">{stars} ★</div>
                    <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-amber-400 rounded-full" 
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <div className="text-slate-500 text-xs w-8 text-right">{percentage}%</div>
                  </div>
                );
              })}
            </div>

            {/* Snippets Right */}
            <div className="w-full lg:w-1/3 flex flex-col gap-4 border-l-0 lg:border-l border-white/10 lg:pl-8">
              {recent.map(r => (
                <div key={r.id} className="bg-slate-900/50 p-4 rounded-xl border border-white/5">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-white font-medium text-sm">{r.customerName}</span>
                    <div className="flex gap-0.5 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < r.rating ? "fill-current" : "text-slate-700"}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-slate-400 text-xs line-clamp-2">"{r.comment}"</p>
                </div>
              ))}
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
