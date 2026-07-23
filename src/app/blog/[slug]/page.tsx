import { notFound } from 'next/navigation';
import { getBlogBySlug, getRelatedPosts } from '@/data/blog-posts';
import { generatePageMetadata } from '@/lib/seo';
import { Clock, User, Calendar, Share2, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  
  if (!post) return { title: 'Post Not Found' };
  
  return generatePageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: 'article'
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  
  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post);
  const formattedDate = new Date(post.publishedAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-slate-400 mb-8">
          <Link href="/" className="hover:text-blue-400 transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/blog" className="hover:text-blue-400 transition-colors">Blog</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-slate-200">{post.category}</span>
        </div>

        {/* Header */}
        <header className="mb-12 text-center">
          <div className="inline-block bg-blue-500/20 text-blue-400 font-semibold px-4 py-1.5 rounded-full mb-6">
            {post.category}
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
            {post.title}
          </h1>
          
          <div className="flex flex-wrap justify-center items-center gap-6 text-slate-400 text-sm">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>{post.author.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{formattedDate}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{post.readingTime} min read</span>
            </div>
          </div>
        </header>

        {/* Cover Image Placeholder */}
        <div className="aspect-video w-full rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 mb-12 shadow-2xl overflow-hidden relative">
          <div className="absolute inset-0 flex items-center justify-center opacity-10">
            <Share2 className="w-32 h-32 text-white" />
          </div>
        </div>

        {/* Content */}
        <article className="prose prose-invert prose-lg prose-blue max-w-none mb-16">
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </article>

        {/* Author & Share */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 py-8 border-y border-white/10 mb-16">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center border border-white/10">
              <User className="w-6 h-6 text-slate-400" />
            </div>
            <div>
              <div className="font-bold">{post.author.name}</div>
              <div className="text-sm text-slate-400">{post.author.role}</div>
            </div>
          </div>
          <div className="flex gap-4">
            {/* Share buttons would go here - using simple placeholders for now */}
            <button className="bg-white/5 hover:bg-white/10 p-3 rounded-full transition-colors border border-white/10">
              <Share2 className="w-5 h-5 text-slate-300" />
            </button>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-900/40 to-slate-900 border border-blue-500/20 rounded-3xl p-8 text-center mb-16">
          <h3 className="text-2xl font-bold mb-4">Ready for your next adventure?</h3>
          <p className="text-slate-300 mb-6">Browse our premium fleet and find the perfect car for your journey.</p>
          <Link href="/fleet" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full transition-colors">
            Browse Fleet
          </Link>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section>
            <h3 className="text-2xl font-bold mb-8">Related Articles</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {relatedPosts.map(related => (
                <Link href={`/blog/${related.slug}`} key={related.id} className="group bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
                  <div className="text-xs text-blue-400 font-bold mb-2 uppercase">{related.category}</div>
                  <h4 className="text-lg font-bold mb-3 group-hover:text-blue-400 transition-colors line-clamp-2">{related.title}</h4>
                  <div className="flex items-center text-xs text-slate-500 gap-4">
                    <span>{new Date(related.publishedAt).toLocaleDateString()}</span>
                    <span>{related.readingTime}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
