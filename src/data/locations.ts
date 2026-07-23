export interface Location {
  id: string;
  name: string;
  city: string;
  state: string;
  address: string;
  landmark: string;
  coordinates: { lat: number; lng: number };
  isAirport: boolean;
  isHub: boolean;
  operatingHours: string;
}

export const locations: Location[] = [
  {
    id: "loc-001",
    name: "Wheeligo Head Office",
    city: "Kolkata",
    state: "West Bengal",
    address: "42, Vivekananda Road, Near Girish Park Metro, Kolkata, West Bengal 700007",
    landmark: "Near Girish Park Metro",
    coordinates: { lat: 22.5855, lng: 88.3591 },
    isAirport: false,
    isHub: true,
    operatingHours: "8:00 AM - 10:00 PM",
  }
];

export function getLocationsByCity(city: string): Location[] {
  return locations.filter((l) => l.city.toLowerCase() === city.toLowerCase());
}

export function getAirportLocations(): Location[] {
  return locations.filter((l) => l.isAirport);
}

export function getHubLocations(): Location[] {
  return locations.filter((l) => l.isHub);
}

export function getAllCities(): string[] {
  return [...new Set(locations.map((l) => l.city))].sort();
}
