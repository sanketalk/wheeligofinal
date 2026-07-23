"use client";

import Link from "next/link";
import { POPULAR_DESTINATIONS } from "@/lib/constants";
import { MapPin, ArrowUpRight } from "lucide-react";

export default function PopularDestinations() {
  return (
    <section className="py-20 bg-slate-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Popular Self-Drive Destinations</h2>
            <p className="text-slate-400">Explore India's most scenic routes and vibrant cities at your own pace with Wheeligo.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {POPULAR_DESTINATIONS.map((dest, index) => (
            <Link 
              key={index}
              href={`/fleet?city=${dest.name}`}
              className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Image Placeholder (since we can't use real images, we use gradients) */}
              <div className={`absolute inset-0 bg-gradient-to-br ${
                index % 3 === 0 ? "from-blue-900 to-slate-900" : 
                index % 3 === 1 ? "from-emerald-900 to-slate-900" : 
                "from-amber-900 to-slate-900"
              } transition-transform duration-700 group-hover:scale-110`}></div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex justify-between items-end">
                  <div>
                    <div className="flex items-center gap-2 mb-2 text-white/80">
                      <MapPin className="w-4 h-4" />
                      <span className="text-xs uppercase tracking-wider font-semibold">India</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{dest.name}</h3>
                    <p className="text-slate-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                      {dest.description}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white transform rotate-0 group-hover:rotate-45 transition-transform duration-300">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
