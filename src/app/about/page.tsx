import { generatePageMetadata } from '@/lib/seo';
import AboutClient from './AboutClient';

export const metadata = generatePageMetadata({
  title: 'About Us',
  description: 'Learn about Wheeligo, our mission to democratize premium car access, and our journey since 2020.',
  path: '/about'
});

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white pt-24 pb-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-center">About Wheeligo</h1>
        <p className="text-xl text-slate-300 text-center mb-16 max-w-2xl mx-auto">
          Democratizing premium mobility, one drive at a time.
        </p>
        
        <AboutClient />
      </div>
    </div>
  );
}
