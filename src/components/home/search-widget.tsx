"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin, Calendar, Car } from "lucide-react";
import { getAllCities } from "@/data/locations";

export default function SearchWidget() {
  const router = useRouter();
  const cities = getAllCities();
  
  const [pickupLocation, setPickupLocation] = useState("Kolkata");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [vehicleType, setVehicleType] = useState("All");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (pickupLocation) params.append("city", pickupLocation);
    if (vehicleType && vehicleType !== "All") params.append("type", vehicleType);
    router.push(`/fleet?${params.toString()}`);
  };

  return (
    <div className="relative z-20 -mt-24 mb-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl">
        <form onSubmit={handleSearch} className="flex flex-col lg:flex-row gap-4">
          
          {/* Location */}
          <div className="flex-1 relative">
            <label className="block text-sm font-medium text-slate-300 mb-1 ml-1">Pickup Location</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <select 
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="" disabled>Select City</option>
                {cities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Dates */}
          <div className="flex-1 relative">
            <label className="block text-sm font-medium text-slate-300 mb-1 ml-1">Pickup Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="date" 
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 [color-scheme:dark]"
                required
              />
            </div>
          </div>
          
          <div className="flex-1 relative">
            <label className="block text-sm font-medium text-slate-300 mb-1 ml-1">Return Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="date" 
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 [color-scheme:dark]"
                required
              />
            </div>
          </div>

          {/* Vehicle Type */}
          <div className="flex-1 relative">
            <label className="block text-sm font-medium text-slate-300 mb-1 ml-1">Vehicle Type</label>
            <div className="relative">
              <Car className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <select 
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
                className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Types</option>
                <option value="SUV">SUV</option>
                <option value="Sedan">Sedan</option>
                <option value="Hatchback">Hatchback</option>
                <option value="Luxury">Luxury</option>
                <option value="EV">EV</option>
              </select>
            </div>
          </div>

          {/* Button */}
          <div className="flex items-end">
            <button 
              type="submit"
              className="w-full lg:w-auto h-[50px] px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(59,130,246,0.4)] hover:shadow-[0_0_25px_rgba(59,130,246,0.6)] shrink-0"
            >
              <Search className="w-5 h-5" />
              <span>Search</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
