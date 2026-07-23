import { generatePageMetadata } from '@/lib/seo';
import BlogClient from './BlogClient';
import { getFeaturedPosts } from '@/data/blog-posts';

export const metadata = generatePageMetadata({
  title: 'Blog - Travel Guides & Tips',
  description: 'Read the latest travel guides, driving tips, and road trip inspiration from Wheeligo.',
  path: '/blog'
});

export default function BlogPage() {
  const featuredPosts = getFeaturedPosts();
  const heroPost = featuredPosts[0];

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-blue-500">Wheeligo Blog</h1>
          <p className="text-xl text-slate-300">
            Travel guides, tips & road trip inspiration
          </p>
        </div>
        
        {heroPost && (
          <a href={`/blog/${heroPost.slug}`} className="block mb-16 group">
            <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-white/10 aspect-[2/1] md:aspect-[3/1]">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 to-slate-900/80 z-0"></div>
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10"></div>
              
              <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 md:p-12">
                <div className="flex items-center gap-4 mb-4">
                  <span className="bg-amber-500 text-slate-950 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Featured
                  </span>
                  <span className="bg-blue-600/80 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm">
                    {heroPost.category}
                  </span>
                </div>
                <h2 className="text-3xl md:text-5xl font-bold mb-4 max-w-4xl group-hover:text-blue-400 transition-colors">
                  {heroPost.title}
                </h2>
                <p className="text-lg text-slate-200 max-w-2xl mb-6 line-clamp-2 md:line-clamp-none">
                  {heroPost.excerpt}
                </p>
                <div className="flex items-center text-sm text-slate-300 gap-4">
                  <span>{new Date(heroPost.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  <span>•</span>
                  <span>{heroPost.readingTime}</span>
                </div>
              </div>
            </div>
          </a>
        )}

        <BlogClient />
      </div>
    </div>
  );
}
