export interface Review {
  id: string;
  customerName: string;
  customerInitials: string;
  customerImage?: string;
  vehicleName: string;
  vehicleSlug: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  city: string;
  tripType: string;
  verified: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  initials: string;
  role: string;
  company?: string;
  image?: string;
  rating: number;
  quote: string;
  vehicleUsed: string;
  city: string;
}

export const reviews: Review[] = [
  {
    id: "r001",
    customerName: "Rajesh Sharma",
    customerInitials: "RS",
    vehicleName: "Mahindra Thar",
    vehicleSlug: "mahindra-thar-4x4",
    rating: 5,
    title: "Best road trip experience ever!",
    comment: "Rented the Thar for a Ladakh trip. The vehicle was spotless, well-maintained, and delivered on time at Delhi airport. Wheeligo's team was incredibly helpful with route suggestions. The 4x4 handled every terrain like a champ. Will definitely rent again!",
    date: "2025-12-15",
    city: "New Delhi",
    tripType: "Road Trip",
    verified: true,
  },
  {
    id: "r002",
    customerName: "Priya Menon",
    customerInitials: "PM",
    vehicleName: "Hyundai Creta",
    vehicleSlug: "hyundai-creta",
    rating: 5,
    title: "Perfect family vacation car",
    comment: "We rented the Creta for our Goa vacation. The car was brand new, super clean, and came with all the features mentioned. Pickup from the airport was seamless. The pricing was transparent with no hidden charges. Highly recommended!",
    date: "2025-11-28",
    city: "Goa",
    tripType: "Family Vacation",
    verified: true,
  },
  {
    id: "r003",
    customerName: "Arun Patel",
    customerInitials: "AP",
    vehicleName: "Mercedes-Benz C-Class",
    vehicleSlug: "mercedes-c-class",
    rating: 5,
    title: "Luxury experience worth every penny",
    comment: "Rented the C-Class for a client meeting in Mumbai. The car was immaculate, and the Wheeligo team even arranged a professional chauffeur on short notice. The entire experience felt premium from booking to return. Outstanding service!",
    date: "2025-12-20",
    city: "Mumbai",
    tripType: "Business",
    verified: true,
  },
  {
    id: "r004",
    customerName: "Sneha Reddy",
    customerInitials: "SR",
    vehicleName: "Maruti Swift",
    vehicleSlug: "maruti-swift",
    rating: 4,
    title: "Great for city drives",
    comment: "Affordable and efficient! Used the Swift for 3 days of Bangalore city driving. Easy to maneuver in traffic, great mileage, and the WhatsApp booking was super convenient. Only minor point — the pickup took 20 mins longer than expected.",
    date: "2025-11-10",
    city: "Bangalore",
    tripType: "City Commute",
    verified: true,
  },
  {
    id: "r005",
    customerName: "Vikram Singh",
    customerInitials: "VS",
    vehicleName: "Toyota Fortuner",
    vehicleSlug: "toyota-fortuner",
    rating: 5,
    title: "Power-packed highway machine",
    comment: "Drove the Fortuner from Mumbai to Lonavala and back. The diesel engine is a beast on highways, and the 4x4 handled the ghats effortlessly. Clean interiors, full tank at pickup, and friendly staff. Wheeligo has earned a loyal customer!",
    date: "2025-12-05",
    city: "Mumbai",
    tripType: "Weekend Getaway",
    verified: true,
  },
  {
    id: "r006",
    customerName: "Meera Joshi",
    customerInitials: "MJ",
    vehicleName: "Tata Nexon EV",
    vehicleSlug: "tata-nexon-ev",
    rating: 5,
    title: "My first EV experience - amazing!",
    comment: "I was curious about EVs and Wheeligo made it easy to try one. The Nexon EV was so fun to drive — instant torque, silent cabin, and zero fuel costs! They even briefed me on charging stations en route. Converting to EV thanks to this experience!",
    date: "2025-11-22",
    city: "Pune",
    tripType: "City Commute",
    verified: true,
  },
  {
    id: "r007",
    customerName: "Ankit Gupta",
    customerInitials: "AG",
    vehicleName: "BMW 3 Series",
    vehicleSlug: "bmw-3-series",
    rating: 5,
    title: "Dream car for a weekend",
    comment: "Always wanted to drive a BMW and Wheeligo made it possible. The 3 Series was in showroom condition. The driving dynamics are incredible — the steering feel, the engine note, everything was perfect. Made my anniversary weekend truly special!",
    date: "2025-12-25",
    city: "Bangalore",
    tripType: "Special Occasion",
    verified: true,
  },
  {
    id: "r008",
    customerName: "Kavitha Nair",
    customerInitials: "KN",
    vehicleName: "Hyundai i20",
    vehicleSlug: "hyundai-i20",
    rating: 4,
    title: "Feature-rich and comfortable",
    comment: "Rented the i20 for a week-long work trip in Chennai. The sunroof was a bonus I didn't expect! Great infotainment system, comfortable seats for long drives, and excellent fuel efficiency. The WhatsApp support was responsive throughout.",
    date: "2025-10-30",
    city: "Chennai",
    tripType: "Business",
    verified: true,
  },
  {
    id: "r009",
    customerName: "Rohit Malhotra",
    customerInitials: "RM",
    vehicleName: "Kia Seltos",
    vehicleSlug: "kia-seltos",
    rating: 5,
    title: "Perfect balance of everything",
    comment: "The Seltos is the ideal rental car. Spacious enough for 4 adults, great ground clearance for Indian roads, loaded with features, and affordable pricing. Wheeligo's no-hidden-cost policy is refreshing. Booked again for next month!",
    date: "2025-11-15",
    city: "Hyderabad",
    tripType: "Road Trip",
    verified: true,
  },
  {
    id: "r010",
    customerName: "Deepa Krishnamurthy",
    customerInitials: "DK",
    vehicleName: "Hyundai IONIQ 5",
    vehicleSlug: "hyundai-ioniq-5",
    rating: 5,
    title: "The future is here!",
    comment: "The IONIQ 5 is absolutely stunning. The interior feels like a spaceship, the acceleration is unreal, and the 800V fast charging meant I never had range anxiety. This is hands down the best vehicle I've ever rented. Premium experience!",
    date: "2025-12-18",
    city: "Bangalore",
    tripType: "Leisure",
    verified: true,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t001",
    name: "Amit Deshmukh",
    initials: "AD",
    role: "CEO",
    company: "TechVista Solutions",
    rating: 5,
    quote: "Wheeligo has been our go-to car rental partner for all corporate travel. Their fleet is impeccable, the booking process via WhatsApp is lightning fast, and they understand the needs of business travelers. We've been using them for over 2 years now.",
    vehicleUsed: "Toyota Fortuner",
    city: "Mumbai",
  },
  {
    id: "t002",
    name: "Sakshi Agarwal",
    initials: "SA",
    role: "Travel Blogger",
    company: "Wanderlust India",
    rating: 5,
    quote: "As someone who travels extensively across India, I need reliable vehicles and hassle-free rentals. Wheeligo delivers on both. Their cars are always in top condition, and the self-drive freedom lets me explore at my own pace. Absolutely love their service!",
    vehicleUsed: "Mahindra Thar",
    city: "Goa",
  },
  {
    id: "t003",
    name: "Dr. Ravi Kumar",
    initials: "RK",
    role: "Surgeon",
    company: "Apollo Hospitals",
    rating: 5,
    quote: "I rent luxury cars from Wheeligo for special occasions and weekend drives. The Mercedes C-Class and BMW 3 Series are maintained to perfection. It's like driving a brand new car every time. The premium experience matches the premium vehicles.",
    vehicleUsed: "Mercedes-Benz C-Class",
    city: "Bangalore",
  },
  {
    id: "t004",
    name: "Nisha Kapoor",
    initials: "NK",
    role: "Marketing Director",
    company: "Creative Works",
    rating: 5,
    quote: "What sets Wheeligo apart is their customer service. When our plans changed last minute during a Rajasthan trip, they arranged a different pickup location within hours. The flexibility and care they show is unmatched. Genuine 5-star experience!",
    vehicleUsed: "Hyundai Creta",
    city: "New Delhi",
  },
  {
    id: "t005",
    name: "Suresh Iyer",
    initials: "SI",
    role: "Startup Founder",
    company: "GreenCommute",
    rating: 5,
    quote: "I specifically chose Wheeligo to try their EV fleet. The Nexon EV was perfect for my needs, and they even provided a charging guide for my route. This is the future of car rentals, and Wheeligo is leading the way. Truly impressed!",
    vehicleUsed: "Tata Nexon EV",
    city: "Pune",
  },
  {
    id: "t006",
    name: "Pooja Verma",
    initials: "PV",
    role: "Software Engineer",
    company: "Google",
    rating: 5,
    quote: "Rented from Wheeligo for the first time for a family trip to Coorg. The entire process was smooth — from WhatsApp booking to returning the car. No hidden charges, transparent pricing, and the car was in excellent condition. Made a lifelong customer!",
    vehicleUsed: "Kia Seltos",
    city: "Bangalore",
  },
];

export const googleReviewStats = {
  averageRating: 4.8,
  totalReviews: 2847,
  platform: "Google",
  breakdown: {
    5: 78,
    4: 16,
    3: 4,
    2: 1,
    1: 1,
  },
};

export function getReviewsByVehicle(vehicleSlug: string): Review[] {
  return reviews.filter((r) => r.vehicleSlug === vehicleSlug);
}

export function getRecentReviews(limit = 5): Review[] {
  return [...reviews].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, limit);
}
