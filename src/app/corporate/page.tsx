import { generatePageMetadata } from '@/lib/seo';
import CorporateForm from './CorporateForm';
import { Briefcase, Clock, Calendar, CheckCircle, Headphones, PieChart, Shield, Zap } from 'lucide-react';

export const metadata = generatePageMetadata({
  title: 'Corporate Car Rentals & Leasing',
  description: 'Premium corporate car rentals, long-term leasing, and business travel solutions tailored for your company.',
  path: '/corporate'
});

export default function CorporatePage() {
  const tiers = [
    {
      icon: Clock,
      title: 'Short-Term Rentals',
      duration: '1-6 days',
      desc: 'Perfect for executive airport transfers, client meetings, and short business trips.',
    },
    {
      icon: Calendar,
      title: 'Long-Term Rentals',
      duration: '1-6 months',
      desc: 'Ideal for temporary assignments, project-based work, and flexible employee mobility.',
    },
    {
      icon: Briefcase,
      title: 'Monthly Leasing',
      duration: '6+ months',
      desc: 'Cost-effective alternative to ownership for employee transportation and executive fleets.',
    }
  ];

  const benefits = [
    { icon: Headphones, title: 'Dedicated Account Manager', desc: 'Single point of contact for all your corporate mobility needs.' },
    { icon: Zap, title: 'Priority Booking', desc: 'Skip the queue with priority access to our premium fleet.' },
    { icon: PieChart, title: 'Volume Discounts', desc: 'Customized pricing tiers based on your company usage.' },
    { icon: CheckCircle, title: 'Flexible Billing', desc: 'Centralized invoicing and corporate credit facilities.' },
    { icon: Briefcase, title: 'Fleet Customization', desc: 'Choose vehicles that align with your corporate brand image.' },
    { icon: Shield, title: '24/7 Support', desc: 'Round-the-clock roadside assistance and customer support.' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Hero */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-blue-500">Corporate Rental Solutions</h1>
          <p className="text-xl text-slate-300">
            Elevate your business mobility with our premium fleet, flexible terms, and dedicated corporate support.
          </p>
        </div>

        {/* Tiers */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {tiers.map((tier, i) => (
            <div key={i} className="bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-white/20 p-8 rounded-2xl flex flex-col">
              <tier.icon className="w-12 h-12 text-amber-500 mb-6" />
              <h3 className="text-2xl font-bold mb-2">{tier.title}</h3>
              <div className="text-blue-400 font-medium mb-4">{tier.duration}</div>
              <p className="text-slate-300 flex-grow">{tier.desc}</p>
            </div>
          ))}
        </div>

        {/* Benefits */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold text-center mb-12">The Corporate Advantage</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, i) => (
              <div key={i} className="bg-slate-900/50 p-6 rounded-xl border border-white/5 flex gap-4">
                <benefit.icon className="w-8 h-8 text-blue-400 shrink-0" />
                <div>
                  <h4 className="text-lg font-bold mb-2">{benefit.title}</h4>
                  <p className="text-sm text-slate-400">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Client Logos Placeholder */}
        <div className="mb-24 text-center">
          <h2 className="text-2xl font-bold text-slate-400 mb-8">Trusted by Industry Leaders</h2>
          <div className="flex flex-wrap justify-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-32 h-16 rounded bg-gradient-to-r from-slate-800 to-slate-900 flex items-center justify-center font-bold text-slate-500">
                COMPANY {i}
              </div>
            ))}
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="max-w-4xl mx-auto bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-white/20 p-8 md:p-12 rounded-3xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-4">Partner With Us</h2>
            <p className="text-slate-300">Fill out the form below and our corporate team will get back to you within 24 hours.</p>
          </div>
          <CorporateForm />
        </div>
      </div>
    </div>
  );
}
