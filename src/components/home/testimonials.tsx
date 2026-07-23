"use client";

import { useEffect, useState, useRef } from "react";
import { Star, Quote } from "lucide-react";
import { getRecentReviews } from "@/data/reviews";

export default function Testimonials() {
  const testimonials = getRecentReviews(5);
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-24 bg-slate-900 overflow-hidden relative">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 text-blue-900/10 hidden md:block">
        <Quote className="w-64 h-64" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">What Our Customers Say</h2>
          <p className="text-slate-400">Don't just take our word for it. Hear from the thousands of happy travelers who chose Wheeligo.</p>
        </div>

        <div className="relative">
          {/* Fading edges for infinite feel */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-slate-900 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-slate-900 to-transparent z-10 pointer-events-none"></div>
          
          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {testimonials.map((testimonial) => (
              <div 
                key={testimonial.id}
                className="w-[85vw] max-w-[320px] md:max-w-none md:w-[400px] snap-center flex-shrink-0 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-4 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < testimonial.rating ? "fill-current" : "text-slate-600"}`} />
                    ))}
                  </div>
                  <p className="text-slate-300 italic mb-6 leading-relaxed">"{testimonial.comment}"</p>
                </div>
                
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {testimonial.customerName[0]}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">{testimonial.customerName}</h4>
                    <p className="text-slate-500 text-xs">Rented: {testimonial.vehicleName}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
