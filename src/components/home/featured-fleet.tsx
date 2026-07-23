"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Users, Fuel, Settings, Eye } from "lucide-react";
import { getPopularVehicles, formatPrice } from "@/data/vehicles";
import { cn } from "@/lib/utils";

export default function FeaturedFleet() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const vehicles = getPopularVehicles();

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400; // rough width of one card
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="py-20 bg-slate-950 dark:bg-slate-950 text-slate-900 dark:text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Featured Fleet</h2>
            <p className="text-slate-400 max-w-2xl">Handpicked vehicles for every journey. From nimble hatchbacks for city streets to luxurious SUVs for grand road trips.</p>
          </div>
          <div className="hidden md:flex gap-2">
            <button 
              onClick={() => scroll("left")}
              className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => scroll("right")}
              className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div 
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {vehicles.map((vehicle) => (
            <div 
              key={vehicle.id} 
              className="w-[85vw] sm:w-[300px] md:w-[380px] snap-start shrink-0 bg-white/5 border border-white/10 rounded-2xl overflow-hidden group hover:-translate-y-2 transition-all duration-300"
            >
              <div className="h-48 bg-gradient-to-br from-slate-800 to-slate-900 relative flex items-center justify-center p-0 overflow-hidden">
                {vehicle.images?.[0] ? (
                  <img src={vehicle.images[0]} alt={vehicle.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
                    {vehicle.category === "suv" ? "🚙" : vehicle.category === "luxury" ? "🏎️" : "🚗"}
                  </span>
                )}
                <div className="absolute top-4 right-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                  {vehicle.category}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4 gap-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-2">{vehicle.name}</h3>
                  <div className="text-right shrink-0">
                    <span className="text-lg font-bold text-amber-400">{formatPrice(vehicle.pricing.perDay)}</span>
                    <span className="text-xs text-slate-400 block">/day</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-2 mb-6 border-y border-white/10 py-4">
                  <div className="flex flex-col items-center gap-1 text-slate-300">
                    <Users className="w-4 h-4 text-slate-500" />
                    <span className="text-xs">{vehicle.specs.seatingCapacity} Seats</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 text-slate-300">
                    <Fuel className="w-4 h-4 text-slate-500" />
                    <span className="text-xs">{vehicle.specs.fuelType}</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 text-slate-300">
                    <Settings className="w-4 h-4 text-slate-500" />
                    <span className="text-xs">{vehicle.specs.transmission}</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Link 
                    href={`/fleet/${vehicle.slug}`}
                    className="flex-1 py-2.5 rounded-lg border border-white/20 text-white hover:bg-white/10 text-center text-sm font-medium transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <Eye className="w-4 h-4" /> Details
                  </Link>
                  <Link 
                    href={`/fleet/${vehicle.slug}#book`}
                    className="flex-1 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-center text-sm font-medium transition-colors flex items-center justify-center whitespace-nowrap"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
