// src/components/fleet/comparison-modal.tsx
"use client";

import { motion } from "motion/react";
import { X, Car, Users, Settings, Fuel, Zap, Gauge, Briefcase, ShieldCheck, Check } from "lucide-react";
import { formatPrice } from "@/data/vehicles";
import { vehicles } from "@/data/vehicles";

interface ComparisonModalProps {
  vehicleIds: string[];
  onClose: () => void;
}

export default function ComparisonModal({ vehicleIds, onClose }: ComparisonModalProps) {
  const selectedVehicles = vehicles.filter(v => vehicleIds.includes(v.id));

  if (selectedVehicles.length === 0) return null;

  const specsList = [
    { key: "seatingCapacity", label: "Seats", icon: Users, isNested: true, format: (val: any) => `${val} Persons` },
    { key: "transmission", label: "Transmission", icon: Settings, isNested: true },
    { key: "fuelType", label: "Fuel Type", icon: Fuel, isNested: true },
    { key: "airbags", label: "Airbags", icon: ShieldCheck, isNested: true, format: (val: any) => val ? `${val} Airbags` : "-" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <motion.div 
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        className="relative bg-slate-900 border border-white/20 rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-white/10 bg-slate-900/50 z-10">
          <h2 className="text-xl font-bold text-white">Compare Vehicles</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto relative">
          <div className="w-max min-w-full pb-6">
            {/* Table Header (Vehicles) */}
            <div className="flex gap-4 md:gap-6 mb-8 pt-6">
              <div className="w-28 md:w-56 shrink-0 sticky left-0 z-20 bg-slate-900 pl-4 md:pl-6 shadow-[10px_0_10px_-10px_rgba(0,0,0,0.5)]"></div> {/* Empty space for labels */}
              {selectedVehicles.map(vehicle => (
                <div key={vehicle.id} className="w-44 md:w-auto md:flex-1 shrink-0 flex flex-col items-center text-center bg-white/5 border border-white/10 p-4 rounded-xl relative">
                  <div className="h-24 w-full bg-slate-800 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                    {vehicle.images?.[0] ? (
                      <img src={vehicle.images[0]} alt={vehicle.name} className="w-full h-full object-cover" />
                    ) : (
                      <Car size={40} className="text-slate-600" />
                    )}
                  </div>
                  <span className="text-xs text-slate-400 uppercase tracking-wider">{vehicle.brand}</span>
                  <h3 className="font-bold text-lg text-white mb-2 line-clamp-1">{vehicle.name}</h3>
                  <div className="text-blue-400 font-semibold mb-4">{formatPrice(vehicle.pricing.perDay)}<span className="text-xs text-slate-500 font-normal">/day</span></div>
                  <a 
                    href={`/fleet/${vehicle.slug}`}
                    className="block w-full py-2 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-lg text-sm font-medium hover:bg-emerald-500 hover:text-slate-950 transition-colors"
                  >
                    View Details
                  </a>
                </div>
              ))}
            </div>

            {/* Specs Rows */}
            <div className="space-y-0">
              {specsList.map(spec => (
                <div key={spec.key} className="flex gap-4 md:gap-6 items-center py-4 border-b border-white/5 hover:bg-white/5 transition-colors">
                  <div className="w-28 md:w-56 shrink-0 flex items-center gap-2 text-slate-400 sticky left-0 z-20 bg-slate-900 shadow-[10px_0_10px_-10px_rgba(0,0,0,0.5)] pl-4 md:pl-6 py-2">
                    <spec.icon size={16} className="shrink-0" />
                    <span className="text-xs md:text-sm font-medium line-clamp-1">{spec.label}</span>
                  </div>
                  {selectedVehicles.map(vehicle => {
                    const value = spec.isNested 
                      ? (vehicle.specs as any)?.[spec.key] 
                      : (vehicle as any)[spec.key];
                    const displayValue = spec.format && value ? spec.format(value) : (value || "-");
                    
                    return (
                      <div key={`${vehicle.id}-${spec.key}`} className="w-44 md:w-auto md:flex-1 shrink-0 text-center font-medium text-slate-200 text-sm px-2">
                        {displayValue}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Features summary */}
            <div className="mt-8">
              <h4 className="text-lg font-semibold mb-4 text-white">Key Features</h4>
              <div className="flex gap-4 md:gap-6 mb-8 relative">
                <div className="w-28 md:w-56 shrink-0 sticky left-0 z-20 bg-slate-900 shadow-[10px_0_10px_-10px_rgba(0,0,0,0.5)] pl-4 md:pl-6"></div>
                {selectedVehicles.map(vehicle => (
                  <div key={`${vehicle.id}-features`} className="w-44 md:w-auto md:flex-1 shrink-0 space-y-2 px-2">
                    {/* Dummy features for comparison */}
                    {["Premium Audio", "Cruise Control", "Reverse Camera"].map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-slate-300">
                        <Check size={14} className="text-emerald-500" /> {feat}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
