// src/components/vehicle/vehicle-detail-client.tsx
"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { 
  Car, Users, Settings, Fuel, Zap, Gauge, Briefcase, ShieldCheck, 
  Check, Star, ChevronRight, Info, AlertTriangle, ArrowLeft
} from "lucide-react";
import { Vehicle, getSimilarVehicles, formatPrice } from "@/data/vehicles";
import { getReviewsByVehicle } from "@/data/reviews";
import { cn } from "@/lib/utils";
import BookingWidget from "./booking-widget";

interface VehicleDetailClientProps {
  vehicle: Vehicle;
}

export default function VehicleDetailClient({ vehicle }: VehicleDetailClientProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  
  const reviews = getReviewsByVehicle(vehicle.id);
  const similarVehicles = getSimilarVehicles(vehicle, 4);



  const specs = [
    { icon: Users, label: "Seats", value: `${vehicle.specs.seatingCapacity} Persons` },
    { icon: Settings, label: "Transmission", value: vehicle.specs.transmission },
    { icon: Fuel, label: "Fuel Type", value: vehicle.specs.fuelType },
    { icon: ShieldCheck, label: "Airbags", value: `${vehicle.specs.airbags} Airbags` }
  ];

  const dummyImages = [1, 2, 3, 4];

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-24 pb-20">
      <div className="container mx-auto px-4">
        
        {/* Breadcrumb & Back */}
        <div className="flex items-center gap-2 text-sm text-slate-400 mb-6">
          <Link href="/fleet" className="hover:text-white flex items-center gap-1 transition-colors">
            <ArrowLeft size={14} /> Back to Fleet
          </Link>
          <span>/</span>
          <span className="text-slate-500">{vehicle.brand}</span>
          <span>/</span>
          <span className="text-white">{vehicle.name}</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content Column */}
          <div className="lg:w-2/3 space-y-10">
            
            {/* Gallery Section */}
            <div className="space-y-4">
              <div className="relative aspect-video bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl overflow-hidden border border-white/10 flex items-center justify-center">
                {vehicle.images?.[activeImageIndex] ? (
                  <img src={vehicle.images[activeImageIndex]} alt={`${vehicle.name} - ${activeImageIndex + 1}`} className="w-full h-full object-cover" />
                ) : (
                  <Car size={120} className="text-slate-700/50" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <span className="px-3 py-1 bg-blue-500/20 border border-blue-500/30 text-blue-400 text-xs font-semibold rounded-full backdrop-blur-md">
                    {vehicle.category}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-4">
                {(vehicle.images?.length ? vehicle.images : dummyImages).map((image, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={cn(
                      "aspect-video bg-slate-900 rounded-xl border overflow-hidden flex items-center justify-center transition-all",
                      activeImageIndex === idx ? "border-blue-500 ring-2 ring-blue-500/20" : "border-white/10 hover:border-white/30"
                    )}
                  >
                    {typeof image === 'string' && image.length > 0 ? (
                      <img src={image} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                    ) : (
                      <Car size={32} className="text-slate-700" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Header Info */}
            <div>
              <div className="flex flex-wrap items-end justify-between gap-4 mb-4">
                <div>
                  <p className="text-xl text-slate-400 font-medium">{vehicle.brand}</p>
                  <h1 className="text-3xl md:text-5xl font-bold">{vehicle.name}</h1>
                </div>
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-xl">
                  <Star className="text-amber-500 fill-amber-500" size={18} />
                  <span className="font-semibold">{vehicle.rating}</span>
                  <span className="text-slate-400 text-sm">({reviews.length} reviews)</span>
                </div>
              </div>

              {/* MOBILE ONLY Booking Widget */}
              <div className="block lg:hidden my-8">
                <BookingWidget vehicle={vehicle} />
              </div>

              <p className="text-lg text-slate-300 italic mb-6">
                "Experience the perfect blend of performance and luxury with the {vehicle.name}."
              </p>
              <p className="text-slate-400 leading-relaxed">
                {vehicle.description || `The ${vehicle.name} offers an unparalleled driving experience. Whether you're navigating city streets or embarking on a long journey, its advanced features and comfortable interior ensure every trip is memorable. Rent this premium ${vehicle.category.toLowerCase()} and elevate your travel experience.`}
              </p>
            </div>

            {/* Specs Grid */}
            <div>
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <Settings size={24} className="text-blue-500" /> Key Specifications
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {specs.map((spec, idx) => (
                  <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center text-center hover:bg-white/10 transition-colors">
                    <spec.icon size={24} className="text-slate-400 mb-2" />
                    <span className="text-xs text-slate-500 mb-1">{spec.label}</span>
                    <span className="font-medium text-sm text-slate-200">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>



            {/* Policies Section */}
            <div>
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <Info size={24} className="text-amber-500" /> Rental Policies
              </h2>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
                <div className="border-b border-white/10 pb-4">
                  <h3 className="font-medium text-white mb-1">Fuel Policy</h3>
                  <p className="text-sm text-slate-400">Full to Full - Return the car with the same amount of fuel to avoid charges.</p>
                </div>
                <div className="border-b border-white/10 pb-4">
                  <h3 className="font-medium text-white mb-1">Cancellation</h3>
                  <p className="text-sm text-slate-400">Free cancellation up to 48 hours before pickup time.</p>
                </div>
                <div className="border-b border-white/10 pb-4">
                  <h3 className="font-medium text-white mb-1">Requirements</h3>
                  <p className="text-sm text-slate-400">Minimum age 21. Valid driver's license and ID proof required.</p>
                </div>
                <div>
                  <h3 className="font-medium text-white mb-1">Insurance</h3>
                  <p className="text-sm text-slate-400">Basic insurance included. Premium coverage available as an add-on.</p>
                </div>
              </div>
            </div>

            {/* Reviews Section */}
            <div>
              <h2 className="text-2xl font-semibold mb-6">Customer Reviews</h2>
              {reviews.length > 0 ? (
                <div className="space-y-4">
                  {reviews.map(review => (
                    <div key={review.id} className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-full flex items-center justify-center font-bold text-white">
                            {review.customerName.charAt(0)}
                          </div>
                          <div>
                            <h4 className="font-semibold text-white">{review.customerName}</h4>
                            <p className="text-xs text-slate-400">{review.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 bg-slate-900 px-2 py-1 rounded-lg">
                          <Star className="text-amber-500 fill-amber-500" size={14} />
                          <span className="text-sm font-semibold">{review.rating}</span>
                        </div>
                      </div>
                      <p className="text-slate-300 text-sm leading-relaxed">{review.comment}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-400">No reviews yet for this vehicle.</p>
              )}
            </div>

          </div>

          {/* Sidebar Booking Widget */}
          <div className="hidden lg:block lg:w-1/3">
            <BookingWidget vehicle={vehicle} />
          </div>
        </div>

        {/* Similar Vehicles */}
        {similarVehicles.length > 0 && (
          <div className="mt-20 pt-10 border-t border-white/10">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-semibold">Similar Vehicles</h2>
              <Link href="/fleet" className="text-blue-400 text-sm hover:text-blue-300 flex items-center gap-1">
                View All <ChevronRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {similarVehicles.map(sim => (
                <Link key={sim.id} href={`/fleet/${sim.slug}`} className="group block bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/30 transition-all">
                  <div className="h-40 bg-slate-900 relative flex items-center justify-center overflow-hidden">
                    {sim.images?.[0] ? (
                      <img src={sim.images[0]} alt={sim.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <Car size={48} className="text-slate-700 group-hover:scale-110 transition-transform duration-500" />
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-slate-400">{sim.brand}</p>
                    <h3 className="font-semibold text-white mb-2 line-clamp-1">{sim.name}</h3>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-300">{formatPrice(sim.pricing.perDay)}/day</span>
                      <span className="text-blue-400 font-medium">View</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
