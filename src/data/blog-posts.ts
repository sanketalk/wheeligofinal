export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: BlogCategory;
  author: BlogAuthor;
  publishedAt: string;
  readingTime: string;
  tags: string[];
  featured: boolean;
}

export type BlogCategory = "travel-guides" | "driving-tips" | "rental-info" | "road-trips";

export interface BlogAuthor {
  name: string;
  initials: string;
  role: string;
}

export const blogCategories: { id: BlogCategory; label: string }[] = [
  { id: "travel-guides", label: "Travel Guides" },
  { id: "driving-tips", label: "Driving Tips" },
  { id: "rental-info", label: "Rental Information" },
  { id: "road-trips", label: "Road Trip Inspiration" },
];

const defaultAuthor: BlogAuthor = {
  name: "Wheeligo Team",
  initials: "WT",
  role: "Content Team",
};

export const blogPosts: BlogPost[] = [
  {
    id: "blog-001",
    slug: "ultimate-goa-road-trip-guide",
    title: "The Ultimate Goa Road Trip Guide: Routes, Stops & Hidden Gems",
    excerpt: "Discover the best driving routes, secret beaches, and must-visit stops for your perfect Goa road trip. From Mumbai via the coastal highway to exploring North and South Goa like a local.",
    content: `
## Planning Your Goa Road Trip

Goa is undoubtedly India's most popular road trip destination, and for good reason. The journey itself — whether you're driving down the scenic Mumbai-Goa highway or taking the winding Western Ghats route — is half the adventure.

### Best Route: Mumbai to Goa

**Distance:** 590 km | **Duration:** 9-10 hours | **Best Vehicle:** SUV (Hyundai Creta or Mahindra Thar)

The NH66 coastal highway is the most popular route, offering stunning views of the Konkan coast. Key stops include:

1. **Chiplun** (4 hours from Mumbai) — Stop for breakfast at the famous Kamat Restaurant
2. **Ganpatipule** (6 hours) — Visit the beautiful Ganpatipule Beach and temple
3. **Malvan** (8 hours) — Try the legendary Malvani fish curry
4. **Goa Border** (9 hours) — Welcome to paradise!

### Must-Visit Places in Goa

- **Dudhsagar Falls** — India's tallest waterfall (best in monsoon)
- **Divar Island** — A hidden gem with Portuguese colonial architecture
- **Chapora Fort** — The famous "Dil Chahta Hai" fort
- **Palolem Beach** — Goa's most scenic crescent-shaped beach
- **Fontainhas** — The Latin Quarter of Panaji with colorful Portuguese houses

### Self-Drive Tips for Goa

- Rent an SUV if you plan to explore off-beat locations — many roads in South Goa are narrow
- Always carry your driving license and vehicle documents
- Fuel up before heading to remote beaches — petrol stations can be sparse
- Avoid driving on beach roads after dark — many are poorly lit
- The best time to visit is October to March for perfect driving weather

### Recommended Vehicles

For the ultimate Goa experience, we recommend the **Mahindra Thar** for adventure seekers or the **Hyundai Creta** for families. Both handle Goa's terrain beautifully while offering enough comfort for the long highway drive.

Book your Goa road trip vehicle with Wheeligo and get airport pickup at the new Mopa International Airport!
    `,
    coverImage: "/blog/goa-road-trip.jpg",
    category: "road-trips",
    author: defaultAuthor,
    publishedAt: "2025-12-10",
    readingTime: "8 min read",
    tags: ["Goa", "Road Trip", "Travel Guide", "Self Drive", "Beach"],
    featured: true,
  },
  {
    id: "blog-002",
    slug: "first-time-self-drive-rental-guide",
    title: "First Time Renting a Self-Drive Car? Here's Everything You Need to Know",
    excerpt: "A comprehensive beginner's guide to self-drive car rentals in India. Learn about documents, insurance, fuel policies, dos & don'ts, and tips to get the best rental experience.",
    content: `
## Your Complete Guide to Self-Drive Car Rentals

Self-drive car rentals are transforming how Indians travel. No more depending on unreliable taxi drivers or rigid bus schedules — you're in the driver's seat, literally! Here's everything a first-timer needs to know.

### Documents You'll Need

Before you book, make sure you have:
- **Valid Indian Driving License** (at least 1 year old)
- **Aadhaar Card** or **PAN Card** for identity verification
- **A selfie** for verification purposes

For luxury vehicles, you may also need your PAN Card and must be at least 25 years old.

### Understanding Rental Pricing

Rental pricing typically includes:
- ✅ Vehicle rental for selected duration
- ✅ Comprehensive insurance coverage
- ✅ Free kilometers (usually 250 km/day)
- ✅ 24/7 roadside assistance
- ✅ GST

**Not included:** Fuel, tolls, parking fees, traffic fines

### Pro Tips for First-Timers

1. **Inspect the car thoroughly** before driving away — note any existing scratches or dents
2. **Take photos** of the vehicle from all angles at pickup
3. **Check tire pressure and fluid levels** before starting your trip
4. **Keep emergency numbers handy** — roadside assistance, rental company, local police
5. **Don't exceed the speed limit** — many rental vehicles have GPS tracking
6. **Return on time** — late returns incur hourly charges that add up fast

### How to Choose the Right Vehicle

| Trip Type | Recommended Vehicle | Why |
|-----------|-------------------|-----|
| City commute | Hatchback (Swift, i20) | Fuel efficient, easy to park |
| Family trip | Compact SUV (Creta, Seltos) | Spacious, comfortable |
| Road trip | SUV (Fortuner, Thar) | Highway power, ground clearance |
| Business | Sedan (City, Verna) | Professional, comfortable |
| Special occasion | Luxury (Mercedes, BMW) | Premium experience |

### The Wheeligo Advantage

At Wheeligo, we've simplified the entire process. Book via WhatsApp, get doorstep delivery, and enjoy transparent pricing with no hidden charges. It's that simple!
    `,
    coverImage: "/blog/first-time-rental.jpg",
    category: "rental-info",
    author: defaultAuthor,
    publishedAt: "2025-11-25",
    readingTime: "6 min read",
    tags: ["Beginner Guide", "Self Drive", "Car Rental", "Tips", "Documents"],
    featured: true,
  },
  {
    id: "blog-003",
    slug: "night-driving-safety-tips-india",
    title: "10 Essential Night Driving Safety Tips for Indian Roads",
    excerpt: "Night driving in India comes with unique challenges. From dealing with high beams to navigating unmarked speed breakers, here are expert tips to keep you safe after dark.",
    content: `
## Stay Safe on Indian Roads After Dark

Night driving in India requires extra caution due to poor road lighting, unmarked speed breakers, and unpredictable traffic. Follow these expert tips for a safe journey.

### 1. Ensure Your Headlights Are Working Properly
Check both low and high beams before your trip. Clean your headlight lenses — dusty lenses reduce visibility by up to 40%.

### 2. Use High Beams Responsibly
Switch to low beam when you see oncoming traffic. High beam can blind other drivers and cause accidents.

### 3. Watch Out for Unmarked Speed Breakers
Indian roads are notorious for sudden speed breakers without warning signs. Drive at moderate speeds, especially on state highways.

### 4. Avoid Fatigued Driving
Take breaks every 2 hours. If you feel drowsy, pull over at a safe location. Many highway dhabas are open 24/7.

### 5. Keep Your Windshield Clean
A dirty windshield causes dangerous glare from oncoming headlights. Carry windshield cleaner fluid and check wipers before your trip.

### 6. Be Extra Cautious at Intersections
Many intersections in rural areas lack traffic signals. Slow down and honk to alert other road users.

### 7. Watch for Pedestrians and Animals
Stray animals and pedestrians in dark clothing are common on Indian highways at night. Stay alert and drive defensively.

### 8. Use GPS Navigation
A good GPS reduces the stress of finding your way in the dark. Wheeligo offers GPS add-ons with all rentals.

### 9. Keep Emergency Numbers Handy
Save numbers for: Highway Patrol (1033), Ambulance (108), and your rental company's emergency line.

### 10. Choose the Right Vehicle
For night highway driving, choose a vehicle with good headlights, high ground clearance, and safety features like ABS and ESP.
    `,
    coverImage: "/blog/night-driving.jpg",
    category: "driving-tips",
    author: defaultAuthor,
    publishedAt: "2025-11-15",
    readingTime: "5 min read",
    tags: ["Safety", "Night Driving", "Tips", "Highway", "India"],
    featured: false,
  },
  {
    id: "blog-004",
    slug: "bangalore-to-coorg-road-trip",
    title: "Bangalore to Coorg: The Perfect Weekend Road Trip Itinerary",
    excerpt: "Plan the ultimate Bangalore to Coorg self-drive adventure. Scenic routes through coffee plantations, misty hills, and waterfall stops for a refreshing weekend escape.",
    content: `
## Escape to Coorg: Karnataka's Scotland

Just 250 km from Bangalore, Coorg (Kodagu) is the perfect weekend escape for Bangaloreans. With its coffee plantations, misty hills, and aromatic cuisine, it's a drive worth taking.

### Route Overview

**Distance:** 250 km | **Duration:** 5-6 hours | **Best Vehicle:** SUV or Sedan

**Recommended Route:** Bangalore → Ramanagara → Channapatna → Mandya → Kushalnagar → Madikeri

### Day-by-Day Itinerary

#### Day 1: Bangalore to Coorg
- Start early (6 AM) to avoid Bangalore traffic
- Breakfast stop at **Kamat Lokaruchi** near Ramanagara
- Visit **Bylakuppe Tibetan Monastery** in Kushalnagar
- Check in at your resort by afternoon
- Evening: Explore **Madikeri town** and visit **Raja's Seat** for sunset

#### Day 2: Explore Coorg
- Morning: Visit **Abbey Falls** (a scenic 20-minute drive)
- **Talakaveri** — the origin of River Kaveri
- **Dubare Elephant Camp** — interact with elephants
- Evening: Coffee plantation tour and tasting

#### Day 3: Return to Bangalore
- Visit **Namdroling Monastery** if you missed it
- Drive back via **Mysore** for a longer scenic route
- Stop at **Srirangapatna** for historical sites

### Driving Tips for This Route
- The ghat section near Kushalnagar has sharp curves — drive carefully
- Mobile network is patchy in some areas — download offline maps
- Carry a light jacket — Coorg can be cool even in summer
- Speed limit on the highway is 100 km/h — radar cameras are active

### Best Vehicle Choice
We recommend the **Hyundai Creta** or **Kia Seltos** for this trip — great ground clearance for the ghat roads, comfortable for 4-5 passengers, and excellent fuel economy.
    `,
    coverImage: "/blog/coorg-trip.jpg",
    category: "road-trips",
    author: defaultAuthor,
    publishedAt: "2025-10-30",
    readingTime: "7 min read",
    tags: ["Coorg", "Bangalore", "Weekend Trip", "Karnataka", "Coffee Plantation"],
    featured: false,
  },
  {
    id: "blog-005",
    slug: "ev-rental-charging-guide-india",
    title: "Renting an Electric Vehicle? Your Complete EV Charging Guide for India",
    excerpt: "Everything you need to know about renting and driving an electric vehicle in India — charging stations, range tips, cost savings, and why EVs are the future of self-drive rentals.",
    content: `
## The EV Revolution in Indian Car Rentals

Electric vehicles are no longer the future — they're the present. With expanding charging infrastructure and impressive range, renting an EV is now a practical and exciting choice.

### Available EVs at Wheeligo

| Vehicle | Range | Charging Time (Fast) | Price/Day |
|---------|-------|---------------------|-----------|
| Tata Nexon EV | 325 km | 56 min (0-80%) | ₹2,800 |
| MG ZS EV | 461 km | 50 min (0-80%) | ₹3,200 |
| Hyundai IONIQ 5 | 631 km | 18 min (10-80%) | ₹7,500 |

### Finding Charging Stations

- **Tata Power EZ Charge** — Largest network with 3,000+ stations
- **EESL** — Government charging stations at metro stations and malls
- **Ather Grid** — Fast chargers in Bangalore, Chennai, Mumbai
- **ChargeZone** — Growing network across highways

**Pro Tip:** Download the **PlugShare** or **Tata Power EZ Charge** app for real-time station availability.

### EV Driving Tips

1. **Plan your route** around charging stations for long trips
2. **Use regenerative braking** — it adds 10-15% more range
3. **Pre-cool or pre-heat** the cabin while plugged in
4. **Drive in Eco mode** on highways for maximum range
5. **Keep speed below 100 km/h** — EVs are most efficient at 60-80 km/h

### Cost Comparison: EV vs Petrol

For a typical 150 km/day rental:
- **Petrol (Creta):** ~₹1,200 fuel cost
- **EV (Nexon EV):** ~₹200 charging cost

**That's 80% savings on fuel!**

### Why Try an EV Rental?

- Zero emissions — travel guilt-free
- Instant torque — incredibly fun to drive
- Silent cabin — reduced driver fatigue
- Lower running costs — charge for a fraction of fuel costs
- The future — experience it today!

Book a Nexon EV or IONIQ 5 with Wheeligo and we'll provide a charging station guide for your route!
    `,
    coverImage: "/blog/ev-charging.jpg",
    category: "rental-info",
    author: defaultAuthor,
    publishedAt: "2025-10-20",
    readingTime: "6 min read",
    tags: ["Electric Vehicle", "EV", "Charging", "Green Travel", "Sustainability"],
    featured: true,
  },
  {
    id: "blog-006",
    slug: "rajasthan-road-trip-circuit",
    title: "The Grand Rajasthan Road Trip: Jaipur-Jodhpur-Udaipur-Jaisalmer Circuit",
    excerpt: "Embark on the most epic self-drive road trip across Rajasthan. Visit royal palaces, desert forts, and lakeside cities in this comprehensive driving itinerary.",
    content: `
## The Royal Circuit: Rajasthan by Car

Rajasthan is best explored by car. The freedom to stop at desert dunes, visit hidden havelis, and chase sunsets over ancient forts — this is the quintessential Indian road trip.

### Route Overview

**Total Distance:** ~1,200 km | **Duration:** 7-10 days | **Best Vehicle:** Toyota Fortuner or Mahindra Thar

### The Circuit

**Delhi → Jaipur (270 km)** → **Pushkar (150 km)** → **Jodhpur (200 km)** → **Jaisalmer (285 km)** → **Udaipur (530 km via Jodhpur)** → **Delhi (660 km)**

### Highlights

#### Jaipur (2 Days)
- Amber Fort — arrive early for the light show
- City Palace and Hawa Mahal
- Nahargarh Fort at sunset
- Shopping at Johari Bazaar

#### Jodhpur (2 Days)
- Mehrangarh Fort — one of India's finest
- Blue City walking tour
- Umaid Bhawan Palace
- Zip-lining at the fort

#### Jaisalmer (2 Days)
- Sam Sand Dunes — desert camping
- Jaisalmer Fort — a living fort
- Patwon ki Haveli
- Desert safari on the Thar

#### Udaipur (2 Days)
- Lake Pichola boat ride
- City Palace
- Vintage car museum
- Sunset at Sajjangarh

### Driving Tips for Rajasthan
- Highway roads are excellent (NH48, NH15)
- Carry extra water — desert areas can be scorching
- Watch for camels on the road near Jaisalmer
- Best season: October to March
- The Fortuner's highway comfort is unbeatable for this distance

Book your Rajasthan road trip vehicle with doorstep delivery in Delhi!
    `,
    coverImage: "/blog/rajasthan-trip.jpg",
    category: "travel-guides",
    author: defaultAuthor,
    publishedAt: "2025-10-10",
    readingTime: "9 min read",
    tags: ["Rajasthan", "Road Trip", "Heritage", "Desert", "Self Drive"],
    featured: false,
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getBlogsByCategory(category: BlogCategory): BlogPost[] {
  return blogPosts.filter((p) => p.category === category);
}

export function getFeaturedPosts(): BlogPost[] {
  return blogPosts.filter((p) => p.featured);
}

export function getRelatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  return blogPosts
    .filter((p) => p.id !== post.id && (p.category === post.category || p.tags.some((t) => post.tags.includes(t))))
    .slice(0, limit);
}
