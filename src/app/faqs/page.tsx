import { generatePageMetadata, generateFAQSchema } from '@/lib/seo';
import FAQClient from './FAQClient';
import { faqs } from '@/data/faqs';

export const metadata = generatePageMetadata({
  title: 'Frequently Asked Questions',
  description: 'Find answers to common questions about booking, driving, payments, and policies for Wheeligo car rentals.',
  path: '/faqs'
});

export default function FAQPage() {
  const schema = generateFAQSchema(faqs);

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-24 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-blue-500">Frequently Asked Questions</h1>
          <p className="text-xl text-slate-300">
            Everything you need to know about renting a car with Wheeligo.
          </p>
        </div>
        
        <FAQClient />
      </div>
    </div>
  );
}
