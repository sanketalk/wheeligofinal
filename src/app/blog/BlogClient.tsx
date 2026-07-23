"use client";

import { useState } from 'react';
import { blogPosts, blogCategories } from '@/data/blog-posts';
import { cn } from '@/lib/utils';
import { Clock, User } from 'lucide-react';
import { motion } from 'motion/react';

export default function BlogClient() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredPosts = activeCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  // Skip first post if viewing all (it's in the hero)
  const displayPosts = activeCategory === 'all' ? filteredPosts.slice(1) : filteredPosts;

  return (
    <div>
      {/* Categories */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        <button
          onClick={() => setActiveCategory('all')}
          className={cn(
            "px-6 py-2.5 rounded-full text-sm font-medium transition-all",
            activeCategory === 'all' 
              ? "bg-white text-slate-950" 
              : "bg-white/5 text-slate-300 hover:bg-white/10"
          )}
        >
          All Posts
        </button>
        {blogCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={cn(
              "px-6 py-2.5 rounded-full text-sm font-medium transition-all",
              activeCategory === cat.id 
                ? "bg-white text-slate-950" 
                : "bg-white/5 text-slate-300 hover:bg-white/10"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {displayPosts.map((post, i) => (
          <motion.a 
            href={`/blog/${post.slug}`} 
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-colors flex flex-col h-full"
          >
            <div className="aspect-video relative bg-slate-800 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 to-amber-900/40 group-hover:scale-105 transition-transform duration-500"></div>
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-white">
                {post.category}
              </div>
            </div>
            
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-bold mb-3 group-hover:text-blue-400 transition-colors line-clamp-2">
                {post.title}
              </h3>
              <p className="text-slate-400 text-sm mb-6 line-clamp-3 flex-grow">
                {post.excerpt}
              </p>
              
              <div className="flex items-center justify-between text-xs text-slate-500 pt-4 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <User className="w-3.5 h-3.5" />
                  <span>{post.author.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{post.readingTime}</span>
                </div>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
      
      {displayPosts.length === 0 && (
        <div className="text-center py-20">
          <p className="text-slate-400 text-lg">No posts found in this category.</p>
        </div>
      )}
    </div>
  );
}
