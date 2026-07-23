export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Fleet', href: '/fleet' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const FOOTER_LINKS = {
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Blog', href: '/blog' },
  ],
  fleet: [
    { label: 'SUVs', href: '/fleet?category=suv' },
    { label: 'Sedans', href: '/fleet?category=sedan' },
    { label: 'Luxury', href: '/fleet?category=luxury' },
  ],
  support: [
    { label: 'FAQ', href: '/faq' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Privacy Policy', href: '/privacy' },
  ],
  cities: [
    { label: 'Mumbai', href: '/cities/mumbai' },
    { label: 'Delhi', href: '/cities/delhi' },
    { label: 'Bangalore', href: '/cities/bangalore' },
  ],
};

export const SITE_CONFIG = {
  name: "Wheeligo",
  tagline: "Self-Drive Car Rentals",
  description: "Premium self-drive car rental service in India. Rent SUVs, sedans, luxury cars, and EVs with transparent pricing, comprehensive insurance, and hassle-free WhatsApp booking.",
  url: "https://wheeligo.in",
  logo: "/logo.svg",
  ogImage: "/og-image.jpg",
  founder: "Wheeligo Team",
  foundedYear: 2020,
  whatsapp: "+917439497628",
  whatsappDisplay: "+91 74394 97628",
  phone: "+91 74394 97628",
  email: "contact.wheeligo@gmail.com",
  address: "42, Vivekananda Road, Near Girish Park Metro, Kolkata, West Bengal 700007",
};

export const SOCIAL_LINKS = {
  instagram: "https://instagram.com/wheeligo",
  facebook: "https://facebook.com/wheeligo",
  twitter: "https://twitter.com/wheeligo",
  youtube: "https://youtube.com/@wheeligo",
  linkedin: "https://linkedin.com/company/wheeligo",
};

export const STATS = {
  happyCustomers: 15000,
  totalVehicles: 500,
  citiesServed: 25,
  yearsInBusiness: 5,
  googleRating: 4.8,
  totalTrips: 50000,
};

export const BUSINESS_HOURS = {
  weekdays: "8:00 AM - 10:00 PM",
  saturday: "8:00 AM - 10:00 PM",
  sunday: "9:00 AM - 8:00 PM",
  airportPickup: "24/7",
  customerSupport: "24/7",
};

export const OFFICE_ADDRESS = {
  line1: "Wheeligo Self-Drive Car Rentals",
  line2: "42, Vivekananda Road, Near Girish Park Metro",
  city: "Kolkata",
  state: "West Bengal",
  pincode: "700007",
  country: "India",
  full: "42, Vivekananda Road, Near Girish Park Metro, Kolkata, West Bengal 700007",
  mapUrl: "https://maps.google.com/?q=22.5852,88.3615",
  coordinates: { lat: 22.5852, lng: 88.3615 },
};

export const POPULAR_DESTINATIONS = [
  { name: "Goa", description: "Beaches, nightlife & adventure", image: "/destinations/goa.jpg", slug: "goa" },
  { name: "Rajasthan", description: "Royal forts & desert safari", image: "/destinations/rajasthan.jpg", slug: "rajasthan" },
  { name: "Coorg", description: "Coffee plantations & misty hills", image: "/destinations/coorg.jpg", slug: "coorg" },
  { name: "Lonavala", description: "Scenic ghats & waterfalls", image: "/destinations/lonavala.jpg", slug: "lonavala" },
  { name: "Manali", description: "Snow-capped mountains & valleys", image: "/destinations/manali.jpg", slug: "manali" },
  { name: "Pondicherry", description: "French quarters & serene beaches", image: "/destinations/pondicherry.jpg", slug: "pondicherry" },
];

export const WHY_CHOOSE_US = [
  { icon: "ShieldCheck", title: "Fully Insured", description: "Every vehicle comes with comprehensive insurance coverage for complete peace of mind." },
  { icon: "IndianRupee", title: "Transparent Pricing", description: "No hidden charges, no surprises. What you see is what you pay — guaranteed." },
  { icon: "Car", title: "Well-Maintained Fleet", description: "Every car undergoes a 150-point inspection before handover. Drive with confidence." },
  { icon: "Clock", title: "24/7 Support", description: "Round-the-clock roadside assistance and customer support — just a call away." },
  { icon: "MapPin", title: "Doorstep Delivery", description: "We deliver the car to your doorstep, airport, or any location of your choice." },
  { icon: "Sparkles", title: "Sanitized & Clean", description: "Every vehicle is deep-cleaned and sanitized before each rental for your safety." },
];

export const HOW_IT_WORKS = [
  { step: 1, title: "Browse & Select", description: "Explore our premium fleet and pick the perfect car for your journey.", icon: "Search" },
  { step: 2, title: "Book via WhatsApp", description: "Send your booking request through WhatsApp with just one tap.", icon: "MessageCircle" },
  { step: 3, title: "Quick Verification", description: "Complete a simple KYC verification with your driving license and ID.", icon: "CheckCircle" },
  { step: 4, title: "Hit the Road!", description: "Pick up your car or get doorstep delivery and enjoy the drive!", icon: "Car" },
];

// WhatsApp message templates
export function generateWhatsAppUrl(message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodedMessage}`;
}

export function generateBookingMessage({
  vehicleName,
  pickupLocation,
  dropoffLocation,
  pickupDate,
  returnDate,
  duration,
  estimatedPrice,
  addOns,
  customerName,
}: {
  vehicleName: string;
  pickupLocation: string;
  dropoffLocation: string;
  pickupDate: string;
  returnDate: string;
  duration: number;
  estimatedPrice: number;
  addOns?: string[];
  customerName?: string;
}): string {
  const priceFormatted = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(estimatedPrice);

  let message = `🚗 *Wheeligo Booking Request*\n\n`;
  if (customerName) message += `👤 Name: ${customerName}\n`;
  message += `🚘 Vehicle: ${vehicleName}\n`;
  message += `📍 Pickup: ${pickupLocation}\n`;
  message += `📍 Drop-off: ${dropoffLocation}\n`;
  message += `📅 Pickup Date: ${pickupDate}\n`;
  message += `📅 Return Date: ${returnDate}\n`;
  message += `⏱️ Duration: ${duration} day${duration > 1 ? "s" : ""}\n`;
  if (addOns && addOns.length > 0) {
    message += `➕ Add-ons: ${addOns.join(", ")}\n`;
  }
  message += `💰 Estimated Price: ${priceFormatted}\n\n`;
  message += `Please confirm availability and share payment details. Thank you! 🙏`;

  return message;
}

export function generateInquiryMessage(subject: string): string {
  return `Hi Wheeligo! 👋\n\nI'd like to inquire about: ${subject}\n\nPlease share more details. Thank you!`;
}
