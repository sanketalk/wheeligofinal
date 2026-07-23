import { generatePageMetadata } from '@/lib/seo';
import ContactClient from './ContactClient';

export const metadata = generatePageMetadata({
  title: 'Contact Us',
  description: 'Get in touch with Wheeligo for premium car rentals, support, or general inquiries.',
  path: '/contact'
});

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-blue-500">Contact Us</h1>
          <p className="text-xl text-slate-300">
            We're here to help you drive your dreams.
          </p>
        </div>
        
        <ContactClient />
      </div>
    </div>
  );
}
