export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: FAQCategory;
}

export type FAQCategory = "booking" | "pricing" | "documents" | "insurance" | "cancellation" | "general";

export const faqCategories: { id: FAQCategory; label: string; icon: string }[] = [
  { id: "booking", label: "Booking & Reservation", icon: "Calendar" },
  { id: "pricing", label: "Pricing & Payment", icon: "IndianRupee" },
  { id: "documents", label: "Documents & KYC", icon: "FileText" },
  { id: "insurance", label: "Insurance & Safety", icon: "Shield" },
  { id: "cancellation", label: "Cancellation & Refund", icon: "XCircle" },
  { id: "general", label: "General", icon: "HelpCircle" },
];

export const faqs: FAQItem[] = [
  // BOOKING
  {
    id: "faq-001",
    question: "How do I book a self-drive car from Wheeligo?",
    answer: "Booking is simple! Browse our fleet, select your preferred vehicle, choose your pickup/drop-off locations and dates, and click 'Book via WhatsApp'. A pre-filled message with your booking details will open in WhatsApp. Our team will confirm availability and complete your booking within minutes.",
    category: "booking",
  },
  {
    id: "faq-002",
    question: "What is the minimum rental duration?",
    answer: "The minimum rental duration is 24 hours (1 day). For shorter durations, please contact us via WhatsApp and we'll try our best to accommodate your needs.",
    category: "booking",
  },
  {
    id: "faq-003",
    question: "Can I pick up the car from the airport?",
    answer: "Absolutely! We offer airport pickup and drop-off services at all major airports including Mumbai (BOM), Delhi (DEL), Bangalore (BLR), Goa (GOI), Pune (PNQ), Hyderabad (HYD), and Chennai (MAA). Airport delivery is available 24/7.",
    category: "booking",
  },
  {
    id: "faq-004",
    question: "Can I extend my rental period?",
    answer: "Yes! You can extend your rental by simply messaging us on WhatsApp at least 4 hours before your scheduled return time. Extension is subject to vehicle availability and will be charged at the standard daily rate.",
    category: "booking",
  },
  {
    id: "faq-005",
    question: "Is one-way rental available?",
    answer: "Yes, we offer one-way rentals between select cities. A one-way fee applies based on the distance. Please contact us on WhatsApp with your pickup and drop-off locations for a quote.",
    category: "booking",
  },

  // PRICING
  {
    id: "faq-006",
    question: "What's included in the rental price?",
    answer: "Our rental price includes: the vehicle rental for the selected duration, comprehensive insurance, 250 km/day free kilometers (200 km for luxury/EVs), 24/7 roadside assistance, and GST. Fuel, tolls, parking, and traffic fines are the renter's responsibility.",
    category: "pricing",
  },
  {
    id: "faq-007",
    question: "How much is the security deposit?",
    answer: "Security deposit varies by vehicle category: Hatchbacks (₹4,000–5,000), Sedans (₹5,000–7,000), SUVs (₹8,000–20,000), Luxury (₹35,000–50,000), EVs (₹10,000–35,000). The deposit is fully refundable within 3-5 business days after inspection.",
    category: "pricing",
  },
  {
    id: "faq-008",
    question: "Are there any hidden charges?",
    answer: "Absolutely not! We believe in 100% transparent pricing. All charges including rental fee, insurance, free kilometers, excess km charges, and late return fees are clearly displayed before you book. What you see is what you pay.",
    category: "pricing",
  },
  {
    id: "faq-009",
    question: "What happens if I exceed the free kilometer limit?",
    answer: "Each rental includes a generous free kilometer allowance (typically 250 km/day). If you exceed this limit, excess kilometers are charged at a per-km rate specific to your vehicle (₹7–30/km depending on the category). You can check the exact rate on each vehicle's detail page.",
    category: "pricing",
  },
  {
    id: "faq-010",
    question: "What payment methods do you accept?",
    answer: "We accept UPI (GPay, PhonePe, Paytm), bank transfer (NEFT/IMPS), credit/debit cards, and cash for the security deposit. Rental payments are made directly to our team — no online payment gateway hassles!",
    category: "pricing",
  },

  // DOCUMENTS
  {
    id: "faq-011",
    question: "What documents are required for renting?",
    answer: "You'll need: (1) Valid Indian Driving License (original), (2) Government ID proof — Aadhaar Card or PAN Card (original), (3) Selfie verification. For luxury vehicles, a PAN Card is mandatory. International customers need a valid passport and International Driving Permit (IDP).",
    category: "documents",
  },
  {
    id: "faq-012",
    question: "What is the minimum age requirement?",
    answer: "You must be at least 21 years old with a valid driving license to rent standard vehicles (hatchbacks, sedans, SUVs). For luxury and high-performance vehicles, the minimum age is 25 years with at least 3 years of driving experience.",
    category: "documents",
  },
  {
    id: "faq-013",
    question: "Can I upload my documents online?",
    answer: "Yes! You can complete KYC verification by uploading your documents through our platform before pickup. This saves time during vehicle handover. Simply share your documents via WhatsApp or our website after booking.",
    category: "documents",
  },

  // INSURANCE
  {
    id: "faq-014",
    question: "Is insurance included in the rental?",
    answer: "Yes, comprehensive insurance is included in every rental. This covers third-party liability and own damage with a reasonable excess (deductible). The excess amount varies by vehicle category and is clearly mentioned on each vehicle's detail page.",
    category: "insurance",
  },
  {
    id: "faq-015",
    question: "What happens in case of an accident or breakdown?",
    answer: "In case of any accident or breakdown, immediately call our 24/7 emergency helpline. We'll arrange for a replacement vehicle or tow service at the earliest. For minor breakdowns, our roadside assistance will reach you within 60 minutes in metro cities.",
    category: "insurance",
  },
  {
    id: "faq-016",
    question: "Am I liable for damages?",
    answer: "You are responsible for the excess (deductible) amount in case of damage. This amount is deducted from your security deposit. Normal wear and tear (minor scratches, stone chips) is covered. Major damages due to negligence, drunk driving, or off-road use are not covered by insurance.",
    category: "insurance",
  },

  // CANCELLATION
  {
    id: "faq-017",
    question: "What is your cancellation policy?",
    answer: "Standard vehicles: Free cancellation up to 24 hours before pickup, 50% charge within 24 hours. Luxury vehicles: Free cancellation up to 72 hours before pickup, 50% charge within 72 hours. No-shows are charged the full first day's rental.",
    category: "cancellation",
  },
  {
    id: "faq-018",
    question: "How long does the refund take?",
    answer: "Cancellation refunds are processed within 3-5 business days to your original payment method. Security deposit refunds are processed within 3-5 business days after the vehicle is inspected and returned in good condition.",
    category: "cancellation",
  },
  {
    id: "faq-019",
    question: "Can I modify my booking?",
    answer: "Yes! You can modify your booking (dates, vehicle, location) by contacting us on WhatsApp at least 12 hours before the scheduled pickup. Changes are subject to availability and price differences may apply.",
    category: "cancellation",
  },

  // GENERAL
  {
    id: "faq-020",
    question: "Can I take the car outside the city or state?",
    answer: "Yes, you can drive anywhere within India! Just inform us of your planned route during booking. Interstate permits are included for most vehicles. For specific routes or international borders, please check with us in advance.",
    category: "general",
  },
  {
    id: "faq-021",
    question: "What is your fuel policy?",
    answer: "We follow a 'same-to-same' fuel policy. You receive the car with a certain fuel level and must return it at the same level. For EVs, we ask you to return with at least 20% battery charge. Fuel/charging costs are borne by the renter.",
    category: "general",
  },
  {
    id: "faq-022",
    question: "Do you offer doorstep delivery?",
    answer: "Yes! We offer doorstep delivery and pickup within city limits for a nominal fee (₹500–1,500 depending on location). Airport delivery is available at most locations at no extra charge.",
    category: "general",
  },
  {
    id: "faq-023",
    question: "Can someone else drive the rented car?",
    answer: "Only the registered renter can drive the vehicle. If you need an additional driver, you can add one during booking for ₹300/day. The additional driver must also provide valid KYC documents and meet age requirements.",
    category: "general",
  },
  {
    id: "faq-024",
    question: "What add-on services do you offer?",
    answer: "We offer: GPS Navigation (₹200/day), Child Seat (₹250/day), Additional Driver (₹300/day), Dashcam (₹150/day), Mobile Charger (₹50/day), Wi-Fi Hotspot (₹200/day), Premium Insurance (₹400/day), and 24/7 Roadside Assistance (included free).",
    category: "general",
  },
];

export function getFAQsByCategory(category: FAQCategory): FAQItem[] {
  return faqs.filter((f) => f.category === category);
}

export function getTopFAQs(limit = 5): FAQItem[] {
  return faqs.slice(0, limit);
}

export function searchFAQs(query: string): FAQItem[] {
  const q = query.toLowerCase();
  return faqs.filter(
    (f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)
  );
}
