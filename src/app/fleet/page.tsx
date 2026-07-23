// src/app/fleet/page.tsx
"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { 
  Filter, Search, SlidersHorizontal, ChevronDown, Check,
  Car, Users, Fuel, Zap, Settings, X
} from "lucide-react";
import { 
  vehicles, vehicleCategories, getAllBrands, formatPrice 
} from "@/data/vehicles";
import { cn } from "@/lib/utils";
import ComparisonModal from "@/components/fleet/comparison-modal";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function FleetPage() {
  const searchParams = useSearchParams();
  
  // States
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [selectedFuel, setSelectedFuel] = useState<string[]>([]);
  const [selectedTransmission, setSelectedTransmission] = useState<string[]>([]);
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [sortBy, setSortBy] = useState("popular");
  
  const [showFilters, setShowFilters] = useState(false);
  const [compareList, setCompareList] = useState<string[]>([]); // array of vehicle IDs
  const [showCompareModal, setShowCompareModal] = useState(false);

  const brands = getAllBrands();
  const fuelTypes = ["Petrol", "Diesel", "Electric", "Hybrid"];
  const transmissionTypes = ["Manual", "Automatic"];
  const seatOptions = [4, 5, 7];
  
  // Filter logic
  const filteredVehicles = useMemo(() => {
    let result = vehicles;

    // Search query
    if (searchQuery) {
      result = result.filter(v => 
        v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.brand.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category
    if (activeCategory !== "All") {
      result = result.filter(v => v.category === activeCategory);
    }

    // Brands
    if (selectedBrands.length > 0) {
      result = result.filter(v => selectedBrands.includes(v.brand));
    }

    // Fuel
    if (selectedFuel.length > 0) {
      result = result.filter(v => selectedFuel.includes(v.specs.fuelType));
    }

    // Transmission
    if (selectedTransmission.length > 0) {
      result = result.filter(v => selectedTransmission.includes(v.specs.transmission));
    }

    // Seats
    if (selectedSeats.length > 0) {
      result = result.filter(v => selectedSeats.includes(v.specs.seatingCapacity));
    }

    // Sort
    if (sortBy === "price-low") {
      result.sort((a, b) => a.pricing.perDay - b.pricing.perDay);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.pricing.perDay - a.pricing.perDay);
    }

    return result;
  }, [searchQuery, activeCategory, selectedBrands, priceRange, selectedFuel, selectedTransmission, selectedSeats, sortBy]);

  const toggleCompare = (id: string) => {
    if (compareList.includes(id)) {
      setCompareList(compareList.filter(vid => vid !== id));
    } else {
      if (compareList.length < 3) {
        setCompareList([...compareList, id]);
      } else {
        alert("You can compare up to 3 vehicles at a time.");
      }
    }
  };

  const clearFilters = () => {
    setSearchQuery("");
    setActiveCategory("All");
    setSelectedBrands([]);
    setPriceRange([0, 10000]);
    setSelectedFuel([]);
    setSelectedTransmission([]);
    setSelectedSeats([]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-24 pb-20">
      {/* Header */}
      <div className="container mx-auto px-4 mb-10">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
            Our Premium Fleet
          </h1>
          <p className="text-slate-400 text-lg">
            Choose from our exclusive collection of luxury and premium vehicles.
          </p>
        </motion.div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <div className="lg:w-1/4">
            <div className="lg:sticky lg:top-28 space-y-6">
              
              <div className="flex items-center justify-between lg:hidden">
                <button 
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-lg"
                >
                  <Filter size={18} />
                  <span>Filters</span>
                  <ChevronDown size={16} className={cn("transition-transform", showFilters && "rotate-180")} />
                </button>
                <span className="text-sm text-slate-400">{filteredVehicles.length} Results</span>
              </div>

              <div className={cn("space-y-6", showFilters ? "block" : "hidden lg:block")}>
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="Search vehicles..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>

                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-lg">Filters</h3>
                    <button onClick={clearFilters} className="text-xs text-blue-400 hover:text-blue-300">
                      Clear All
                    </button>
                  </div>

                  {/* Brand Filter */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-medium text-slate-300">Brands</h4>
                    <div className="space-y-2">
                      {brands.map(brand => (
                        <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                          <div className={cn(
                            "w-5 h-5 rounded border flex items-center justify-center transition-colors",
                            selectedBrands.includes(brand) ? "bg-blue-500 border-blue-500" : "border-white/20 group-hover:border-white/40 bg-white/5"
                          )}>
                            {selectedBrands.includes(brand) && <Check size={14} className="text-white" />}
                          </div>
                          <span className="text-sm text-slate-300 group-hover:text-white transition-colors">{brand}</span>
                          <input 
                            type="checkbox" 
                            className="hidden" 
                            checked={selectedBrands.includes(brand)}
                            onChange={() => {
                              setSelectedBrands(prev => 
                                prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
                              );
                            }}
                          />
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Category Filter */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-medium text-slate-300">Categories</h4>
                    <div className="flex flex-wrap gap-2">
                      {["All", ...vehicleCategories.map(c => c.id)].map(cat => (
                        <button
                          key={cat}
                          onClick={() => setActiveCategory(cat)}
                          className={cn(
                            "px-3 py-1.5 rounded-full text-xs font-medium transition-colors border",
                            activeCategory === cat 
                              ? "bg-blue-500/20 text-blue-400 border-blue-500/30" 
                              : "bg-white/5 text-slate-400 border-white/10 hover:bg-white/10 hover:text-slate-200"
                          )}
                        >
                          {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Transmission Filter */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-medium text-slate-300">Transmission</h4>
                    <div className="space-y-2">
                      {transmissionTypes.map(type => (
                        <label key={type} className="flex items-center gap-3 cursor-pointer group">
                          <div className={cn(
                            "w-5 h-5 rounded border flex items-center justify-center transition-colors",
                            selectedTransmission.includes(type) ? "bg-blue-500 border-blue-500" : "border-white/20 group-hover:border-white/40 bg-white/5"
                          )}>
                            {selectedTransmission.includes(type) && <Check size={14} className="text-white" />}
                          </div>
                          <span className="text-sm text-slate-300 group-hover:text-white transition-colors">{type}</span>
                          <input 
                            type="checkbox" 
                            className="hidden" 
                            checked={selectedTransmission.includes(type)}
                            onChange={() => {
                              setSelectedTransmission(prev => 
                                prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
                              );
                            }}
                          />
                        </label>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4 space-y-6">
            
            {/* Top Bar */}
            <div className="hidden lg:flex justify-between items-center bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-sm">
              <p className="text-slate-300">Showing <span className="text-white font-semibold">{filteredVehicles.length}</span> vehicles</p>
              
              <div className="flex items-center gap-3">
                <span className="text-sm text-slate-400">Sort by:</span>
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent border-none text-white focus:outline-none focus:ring-0 cursor-pointer text-sm"
                >
                  <option value="popular" className="bg-slate-900">Popular</option>
                  <option value="price-low" className="bg-slate-900">Price: Low to High</option>
                  <option value="price-high" className="bg-slate-900">Price: High to Low</option>
                  <option value="newest" className="bg-slate-900">Newest</option>
                </select>
              </div>
            </div>

            {/* Vehicle Grid */}
            {filteredVehicles.length > 0 ? (
              <motion.div 
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
              >
                {filteredVehicles.map(vehicle => {
                  const isCompared = compareList.includes(vehicle.id);
                  return (
                    <motion.div 
                      key={vehicle.id}
                      variants={fadeInUp}
                      className="group relative bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/10"
                    >
                      {/* Compare Checkbox */}
                      <label className="absolute top-4 left-4 z-10 flex items-center gap-2 cursor-pointer bg-slate-950/60 backdrop-blur-sm px-2 py-1.5 rounded-lg border border-white/10">
                        <div className={cn(
                          "w-4 h-4 rounded border flex items-center justify-center transition-colors",
                          isCompared ? "bg-amber-500 border-amber-500" : "border-white/30 bg-transparent"
                        )}>
                          {isCompared && <Check size={12} className="text-slate-950" />}
                        </div>
                        <span className="text-xs font-medium text-white/90">Compare</span>
                        <input 
                          type="checkbox" 
                          className="hidden" 
                          checked={isCompared}
                          onChange={() => toggleCompare(vehicle.id)}
                        />
                      </label>

                      {/* Image or Placeholder */}
                      <Link href={`/fleet/${vehicle.slug}`} className="block relative h-48 bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden group">
                        {vehicle.images?.[0] ? (
                          <img src={vehicle.images[0]} alt={vehicle.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-50 transition-opacity">
                            <Car size={64} className="text-slate-400" />
                          </div>
                        )}
                        <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur px-3 py-1 rounded-full border border-white/10">
                          <span className="text-xs font-semibold text-blue-400">{vehicle.category}</span>
                        </div>
                      </Link>

                      {/* Content */}
                      <div className="p-5 space-y-4">
                        <div>
                          <p className="text-xs text-slate-400 mb-1">{vehicle.brand}</p>
                          <Link href={`/fleet/${vehicle.slug}`}>
                            <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-1">
                              {vehicle.name}
                            </h3>
                          </Link>
                        </div>

                        {/* Specs row */}
                        <div className="flex items-center justify-between text-xs text-slate-300 border-y border-white/5 py-3">
                          <div className="flex items-center gap-1.5">
                            <Users size={14} className="text-slate-500" />
                            <span>{vehicle.specs.seatingCapacity}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Settings size={14} className="text-slate-500" />
                            <span>{vehicle.specs.transmission === "Automatic" ? "Auto" : "Man"}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Fuel size={14} className="text-slate-500" />
                            <span>{vehicle.specs.fuelType}</span>
                          </div>
                        </div>

                        {/* Price & Action */}
                        <div className="flex items-center justify-between pt-1">
                          <div>
                            <p className="text-xs text-slate-400">Starting from</p>
                            <p className="text-lg font-bold text-white">
                              {formatPrice(vehicle.pricing.perDay)}<span className="text-sm font-normal text-slate-400">/day</span>
                            </p>
                          </div>
                          <Link 
                            href={`/fleet/${vehicle.slug}`}
                            className="bg-white/10 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                          >
                            Details
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 bg-white/5 border border-white/10 rounded-2xl">
                <Car size={48} className="text-slate-600 mb-4" />
                <h3 className="text-xl font-semibold mb-2">No vehicles found</h3>
                <p className="text-slate-400 text-sm mb-6">Try adjusting your filters to find what you're looking for.</p>
                <button 
                  onClick={clearFilters}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-medium transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Compare Sticky Bar */}
      <AnimatePresence>
        {compareList.length > 0 && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-xl border-t border-white/20 p-4 shadow-2xl"
          >
            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="bg-amber-500/20 text-amber-500 p-2 rounded-lg">
                  <SlidersHorizontal size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Compare Vehicles</h4>
                  <p className="text-sm text-slate-400">{compareList.length} of 3 selected</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 w-full md:w-auto">
                <button 
                  onClick={() => setCompareList([])}
                  className="text-sm text-slate-400 hover:text-white px-4 py-2"
                >
                  Clear
                </button>
                <button
                  onClick={() => setShowCompareModal(true)}
                  disabled={compareList.length < 2}
                  className={cn(
                    "flex-1 md:flex-none px-6 py-2.5 rounded-xl font-medium transition-colors",
                    compareList.length >= 2 
                      ? "bg-amber-500 hover:bg-amber-600 text-slate-950" 
                      : "bg-white/10 text-slate-500 cursor-not-allowed"
                  )}
                >
                  Compare Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compare Modal */}
      <AnimatePresence>
        {showCompareModal && (
          <ComparisonModal 
            vehicleIds={compareList} 
            onClose={() => setShowCompareModal(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
