import Hero from "@/components/home/hero";
import SearchWidget from "@/components/home/search-widget";
import FeaturedFleet from "@/components/home/featured-fleet";
import WhyChooseUs from "@/components/home/why-choose-us";
import HowItWorks from "@/components/home/how-it-works";
import Testimonials from "@/components/home/testimonials";
import GoogleReviews from "@/components/home/google-reviews";
import StatsSection from "@/components/home/stats-section";
import FaqPreview from "@/components/home/faq-preview";
import CtaSection from "@/components/home/cta-section";
import ContactSection from "@/components/home/contact-section";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-slate-950">
      <Hero />
      <SearchWidget />
      <FeaturedFleet />
      <WhyChooseUs />
      <HowItWorks />
      <StatsSection />
      <Testimonials />
      <GoogleReviews />
      <FaqPreview />
      <CtaSection />
      <ContactSection />
    </main>
  );
}
