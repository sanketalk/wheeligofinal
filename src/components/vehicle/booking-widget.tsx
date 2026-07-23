// src/components/vehicle/booking-widget.tsx
"use client";

import { useState } from "react";
import { Calendar, MapPin, Shield, Check, Info, Phone } from "lucide-react";
import { Vehicle, formatPrice } from "@/data/vehicles";
import { getPopularAddOns } from "@/data/addons";
import { locations } from "@/data/locations";
import { cn, calculateRentalDays } from "@/lib/utils";
import { generateWhatsAppUrl, generateBookingMessage, SITE_CONFIG } from "@/lib/constants";

export default function BookingWidget({ vehicle }: { vehicle: Vehicle }) {
  const [pickupDate, setPickupDate] = useState<string>("");
  const [returnDate, setReturnDate] = useState<string>("");
  const [pickupLocation, setPickupLocation] = useState<string>(locations[0]?.name || "");
  const [dropoffLocation, setDropoffLocation] = useState<string>(locations[0]?.name || "");
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  
  const addOns = getPopularAddOns();
  const rentalDays = pickupDate && returnDate ? calculateRentalDays(new Date(pickupDate), new Date(returnDate)) : 0;
  
  // Pricing logic
  const dailyRate = vehicle.pricing.perDay;
  const weeklyRate = Math.floor(dailyRate * 0.85); // 15% off
  const monthlyRate = Math.floor(dailyRate * 0.7); // 30% off
  
  let appliedRate = dailyRate;
  if (rentalDays >= 30) appliedRate = monthlyRate;
  else if (rentalDays >= 7) appliedRate = weeklyRate;

  const baseTotal = rentalDays * appliedRate;
  
  const addOnsTotal = selectedAddOns.reduce((total, id) => {
    const addon = addOns.find(a => a.id === id);
    if (!addon) return total;
    return total + addon.pricePerDay * rentalDays;
  }, 0);

  const securityDeposit = 5000;
  const finalTotal = baseTotal + addOnsTotal;

  const toggleAddOn = (id: string) => {
    setSelectedAddOns(prev => 
      prev.includes(id) ? prev.filter(aId => aId !== id) : [...prev, id]
    );
  };

  const handleBookViaWhatsApp = () => {
    if (!pickupDate || !returnDate || !pickupLocation) {
      alert("Please select pickup/return dates and location.");
      return;
    }
    
    if (rentalDays < 1) {
      alert("Return date must be after pickup date.");
      return;
    }

    const message = generateBookingMessage({
      vehicleName: `${vehicle.brand} ${vehicle.name}`,
      pickupDate,
      returnDate,
      pickupLocation,
      dropoffLocation,
      duration: rentalDays,
      estimatedPrice: finalTotal
    });
    
    const url = generateWhatsAppUrl(message);
    window.open(url, "_blank");
  };

  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 lg:sticky lg:top-28 w-full">
      
      {/* Price Header */}
      <div className="pb-6 border-b border-white/10 mb-6">
        <h3 className="text-xl font-semibold mb-1">Book this vehicle</h3>
        <div className="flex items-end gap-2">
          <span className="text-3xl font-bold text-white">{formatPrice(appliedRate)}</span>
          <span className="text-slate-400 mb-1">/ day</span>
        </div>
        
        {/* Tier badges */}
        <div className="flex gap-2 mt-4">
          <div className="flex-1 bg-white/5 border border-white/10 rounded-lg p-2 text-center text-xs">
            <span className="block text-slate-400 mb-1">Daily</span>
            <span className="font-semibold">{formatPrice(dailyRate)}</span>
          </div>
          <div className="flex-1 bg-white/5 border border-white/10 rounded-lg p-2 text-center text-xs">
            <span className="block text-slate-400 mb-1">Weekly</span>
            <span className="font-semibold text-emerald-400">{formatPrice(weeklyRate)}</span>
          </div>
          <div className="flex-1 bg-white/5 border border-white/10 rounded-lg p-2 text-center text-xs">
            <span className="block text-slate-400 mb-1">Monthly</span>
            <span className="font-semibold text-emerald-400">{formatPrice(monthlyRate)}</span>
          </div>
        </div>
      </div>

      <div className="space-y-5 mb-6">
        {/* Locations */}
        <div>
          <label className="text-xs font-medium text-slate-400 mb-1.5 block">Pickup & Return Location</label>
          <div className="relative">
            <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <select 
              value={pickupLocation}
              onChange={(e) => {
                setPickupLocation(e.target.value);
                if (!dropoffLocation) setDropoffLocation(e.target.value);
              }}
              className="w-full bg-slate-900 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
            >
              <option value="" disabled>Select location</option>
              {locations.map(loc => (
                <option key={loc.id} value={loc.name}>{loc.name}, {loc.city}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-2 gap-4">
          <div className="min-w-0">
            <label className="text-xs font-medium text-slate-400 mb-1.5 block">Pickup Date</label>
            <div className="relative">
              <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="date" 
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                className="w-full bg-slate-900 border border-white/10 rounded-xl py-3 pl-10 pr-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500 [&::-webkit-calendar-picker-indicator]:invert"
              />
            </div>
          </div>
          <div className="min-w-0">
            <label className="text-xs font-medium text-slate-400 mb-1.5 block">Return Date</label>
            <div className="relative">
              <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="date" 
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                min={pickupDate || new Date().toISOString().split("T")[0]}
                className="w-full bg-slate-900 border border-white/10 rounded-xl py-3 pl-10 pr-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500 [&::-webkit-calendar-picker-indicator]:invert"
              />
            </div>
          </div>
        </div>

        {rentalDays > 0 && (
          <div className="bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs px-3 py-2 rounded-lg flex items-center justify-between">
            <span>Rental Duration</span>
            <span className="font-semibold">{rentalDays} Day{rentalDays > 1 ? "s" : ""}</span>
          </div>
        )}

        {/* Add-ons */}
        {rentalDays > 0 && (
          <div className="pt-2">
            <label className="text-xs font-medium text-slate-400 mb-2 block">Extra Services</label>
            <div className="space-y-2">
              {addOns.slice(0, 3).map(addon => (
                <label key={addon.id} className="flex items-start justify-between cursor-pointer group bg-white/5 hover:bg-white/10 p-3 rounded-xl border border-transparent transition-colors">
                  <div className="flex gap-3">
                    <div className={cn(
                      "mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors",
                      selectedAddOns.includes(addon.id) ? "bg-blue-500 border-blue-500" : "border-white/20 bg-transparent"
                    )}>
                      {selectedAddOns.includes(addon.id) && <Check size={10} className="text-white" />}
                    </div>
                    <div>
                      <span className="text-sm text-slate-200 block">{addon.name}</span>
                      <span className="text-xs text-slate-500">{`${formatPrice(addon.pricePerDay)}/day`}</span>
                    </div>
                  </div>
                  <input type="checkbox" className="hidden" checked={selectedAddOns.includes(addon.id)} onChange={() => toggleAddOn(addon.id)} />
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Price Summary */}
      {rentalDays > 0 && (
        <div className="bg-slate-900/80 rounded-xl p-4 mb-6 space-y-2 border border-white/5">
          <div className="flex justify-between text-sm text-slate-400">
            <span>{formatPrice(appliedRate)} x {rentalDays} days</span>
            <span>{formatPrice(baseTotal)}</span>
          </div>
          {addOnsTotal > 0 && (
            <div className="flex justify-between text-sm text-slate-400">
              <span>Add-ons</span>
              <span>{formatPrice(addOnsTotal)}</span>
            </div>
          )}
          <div className="flex justify-between text-sm text-slate-400 pb-2 border-b border-white/10">
            <span className="flex items-center gap-1">Security Deposit <Info size={12} /></span>
            <span>{formatPrice(securityDeposit)}</span>
          </div>
          <div className="flex justify-between text-base font-bold text-white pt-2">
            <span>Total Estimated</span>
            <span className="text-blue-400">{formatPrice(finalTotal)}</span>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="space-y-3">
        <button 
          onClick={handleBookViaWhatsApp}
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold py-3.5 rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] transition-all flex items-center justify-center gap-2"
        >
          <Phone size={18} /> Book via WhatsApp
        </button>
        <a 
          href={`tel:${SITE_CONFIG.phone}`}
          className="w-full flex justify-center items-center bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium py-3 rounded-xl transition-all"
        >
          Call for Enquiry
        </a>
      </div>
      
      <div className="mt-4 flex items-start gap-2 text-xs text-slate-500">
        <Shield size={14} className="shrink-0 mt-0.5" />
        <p>Your payment information and booking details are secure. Free cancellation up to 48 hours before pickup.</p>
      </div>

    </div>
  );
}
