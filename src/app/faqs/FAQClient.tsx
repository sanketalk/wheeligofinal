"use client";

import { useState } from 'react';
import { Search, ChevronDown, MessageSquare } from 'lucide-react';
import { faqs, faqCategories, getFAQsByCategory, searchFAQs, type FAQCategory } from '@/data/faqs';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { generateWhatsAppUrl } from '@/lib/constants';

export default function FAQClient() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<FAQCategory | 'all'>('all');
  const [openIds, setOpenIds] = useState<string[]>([]);

  const toggleAccordion = (id: string) => {
    setOpenIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  let displayedFaqs = faqs;
  if (searchQuery) {
    displayedFaqs = searchFAQs(searchQuery);
  } else if (activeCategory !== 'all') {
    displayedFaqs = getFAQsByCategory(activeCategory);
  }

  const groupedFaqs = displayedFaqs.reduce((acc, faq) => {
    if (!acc[faq.category]) {
      acc[faq.category] = [];
    }
    acc[faq.category].push(faq);
    return acc;
  }, {} as Record<string, typeof faqs>);

  const waUrl = generateWhatsAppUrl("Hi Wheeligo team, I have a question about my booking.");

  return (
    <div className="space-y-8">
      {/* Search */}
      <div className="relative max-w-2xl mx-auto">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-11 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-lg"
          placeholder="Search for answers..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Category Pills */}
      {!searchQuery && (
        <div className="flex flex-wrap justify-center gap-2 py-4">
          <button
            onClick={() => setActiveCategory('all')}
            className={cn(
              "px-5 py-2 rounded-full text-sm font-medium transition-colors border",
              activeCategory === 'all' 
                ? "bg-blue-600 text-white border-blue-600" 
                : "bg-transparent text-slate-300 border-slate-700 hover:border-slate-500"
            )}
          >
            All Questions
          </button>
          {faqCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-medium transition-colors border",
                activeCategory === cat.id 
                  ? "bg-blue-600 text-white border-blue-600" 
                  : "bg-transparent text-slate-300 border-slate-700 hover:border-slate-500"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      )}

      {/* Accordion List */}
      <div className="space-y-12">
        {Object.keys(groupedFaqs).length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-400 text-lg">No questions found matching "{searchQuery}".</p>
          </div>
        ) : (
          Object.keys(groupedFaqs).map(categoryId => {
            const category = faqCategories.find(c => c.id === categoryId);
            const categoryQuestions = groupedFaqs[categoryId];
            
            return (
              <div key={categoryId} className="space-y-4">
                {(!searchQuery && activeCategory === 'all') && (
                  <h3 className="text-2xl font-bold mb-6 text-amber-500">{category?.label}</h3>
                )}
                
                <div className="space-y-3">
                  {categoryQuestions.map(faq => {
                    const isOpen = openIds.includes(faq.id);
                    return (
                      <div key={faq.id} className="bg-white/5 border border-white/10 rounded-xl overflow-hidden transition-colors hover:bg-white/10">
                        <button
                          onClick={() => toggleAccordion(faq.id)}
                          className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
                        >
                          <span className="font-semibold text-lg pr-8">{faq.question}</span>
                          <ChevronDown className={cn("w-5 h-5 text-slate-400 transition-transform duration-300 shrink-0", isOpen && "rotate-180")} />
                        </button>
                        
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              <div className="px-6 pb-5 pt-0 text-slate-300 leading-relaxed border-t border-white/5 mt-2 pt-4">
                                {faq.answer}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Still need help CTA */}
      <div className="mt-16 bg-gradient-to-r from-blue-900/30 to-slate-900 border border-blue-500/20 rounded-3xl p-8 text-center">
        <h3 className="text-2xl font-bold mb-4">Still have questions?</h3>
        <p className="text-slate-300 mb-8 max-w-lg mx-auto">
          Can't find the answer you're looking for? Our customer support team is ready to help you 24/7.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href="/contact" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full transition-colors">
            Contact Support
          </a>
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="bg-green-600/20 hover:bg-green-600/30 text-green-400 font-semibold py-3 px-8 rounded-full transition-colors border border-green-500/30 flex items-center justify-center gap-2">
            <MessageSquare className="w-5 h-5" /> Chat on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
