import vehiclesData from './vehicles.json';
export interface Vehicle {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: VehicleCategory;
  tagline: string;
  description: string;
  images: string[];
  specs: VehicleSpecs;
  features: VehicleFeatures;
  pricing: VehiclePricing;
  policies: VehiclePolicies;
  rating: number;
  reviewCount: number;
  isPopular: boolean;
  isNew: boolean;
  year: number;
}

export type VehicleCategory = "suv" | "sedan" | "hatchback" | "luxury" | "ev";

export interface VehicleSpecs {
  seatingCapacity: number;
  transmission: "Manual" | "Automatic" | "iMT";
  fuelType: "Petrol" | "Diesel" | "Electric" | "Hybrid";
  engineCapacity: string;
  power: string;
  mileage: string;
  bootSpace: string;
  airbags: number;
  groundClearance: string;
  driveType: string;
}

export interface VehicleFeatures {
  safety: string[];
  comfort: string[];
  technology: string[];
  exterior: string[];
}

export interface VehiclePricing {
  perDay: number;
  perWeek: number;
  perMonth: number;
  securityDeposit: number;
  excessKmCharge: number;
  freeKmPerDay: number;
}

export interface VehiclePolicies {
  fuelPolicy: string;
  insuranceIncluded: boolean;
  insuranceDetails: string;
  cancellationPolicy: string;
  lateFeePerHour: number;
  minimumAge: number;
  documentsRequired: string[];
}

export const vehicleCategories: { id: VehicleCategory; label: string; icon: string; description: string }[] = [
  { id: "suv", label: "SUVs", icon: "🚙", description: "Spacious & powerful for every terrain" },
  { id: "sedan", label: "Sedans", icon: "🚗", description: "Comfort & elegance on the road" },
  { id: "hatchback", label: "Hatchbacks", icon: "🚘", description: "Compact & fuel-efficient city cars" },
  { id: "luxury", label: "Luxury Cars", icon: "✨", description: "Premium experience, unmatched class" },
  { id: "ev", label: "Electric Vehicles", icon: "⚡", description: "Zero emissions, maximum thrill" },
];

export const vehicles: Vehicle[] = vehiclesData as Vehicle[];

// Helper functions
export function getVehicleBySlug(slug: string): Vehicle | undefined {
  return vehicles.find((v) => v.slug === slug);
}

export function getVehiclesByCategory(category: VehicleCategory): Vehicle[] {
  return vehicles.filter((v) => v.category === category);
}

export function getPopularVehicles(): Vehicle[] {
  return vehicles.filter((v) => v.isPopular);
}

export function getSimilarVehicles(vehicle: Vehicle, limit = 4): Vehicle[] {
  return vehicles
    .filter((v) => v.id !== vehicle.id && v.category === vehicle.category)
    .slice(0, limit);
}

export function getAllBrands(): string[] {
  return [...new Set(vehicles.map((v) => v.brand))].sort();
}

export function getPriceRange(): { min: number; max: number } {
  const prices = vehicles.map((v) => v.pricing.perDay);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}
