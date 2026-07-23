export interface AddOn {
  id: string;
  name: string;
  description: string;
  pricePerDay: number;
  icon: string;
  popular: boolean;
}

export const addOns: AddOn[] = [
  {
    id: "addon-001",
    name: "GPS Navigation",
    description: "Portable GPS unit with India maps, offline navigation, and live traffic updates",
    pricePerDay: 200,
    icon: "Navigation",
    popular: true,
  },
  {
    id: "addon-002",
    name: "Child Seat",
    description: "ISOFIX-compatible child safety seat suitable for children aged 6 months to 4 years",
    pricePerDay: 250,
    icon: "Baby",
    popular: true,
  },
  {
    id: "addon-003",
    name: "Additional Driver",
    description: "Add a second authorized driver to your rental. Must provide valid KYC documents",
    pricePerDay: 300,
    icon: "UserPlus",
    popular: true,
  },
  {
    id: "addon-004",
    name: "Dashcam",
    description: "Front and rear dashcam with loop recording, night vision, and G-sensor for trip documentation",
    pricePerDay: 150,
    icon: "Camera",
    popular: false,
  },
  {
    id: "addon-005",
    name: "Mobile Charger",
    description: "Multi-port fast charger with USB-C and Lightning cables for all your devices",
    pricePerDay: 50,
    icon: "BatteryCharging",
    popular: false,
  },
  {
    id: "addon-006",
    name: "Wi-Fi Hotspot",
    description: "4G LTE portable Wi-Fi device with 2GB/day data allowance, connects up to 5 devices",
    pricePerDay: 200,
    icon: "Wifi",
    popular: true,
  },
  {
    id: "addon-007",
    name: "Premium Insurance",
    description: "Zero excess insurance — eliminates your deductible completely for total peace of mind",
    pricePerDay: 400,
    icon: "ShieldCheck",
    popular: true,
  },
  {
    id: "addon-008",
    name: "Roadside Assistance Plus",
    description: "Enhanced 24/7 roadside assistance with guaranteed 30-minute response time and free towing up to 100 km",
    pricePerDay: 150,
    icon: "Wrench",
    popular: false,
  },
];

export function getPopularAddOns(): AddOn[] {
  return addOns.filter((a) => a.popular);
}

export function getAddOnById(id: string): AddOn | undefined {
  return addOns.find((a) => a.id === id);
}

export function calculateAddOnsCost(selectedIds: string[], days: number): number {
  return selectedIds.reduce((total, id) => {
    const addon = getAddOnById(id);
    return total + (addon ? addon.pricePerDay * days : 0);
  }, 0);
}
