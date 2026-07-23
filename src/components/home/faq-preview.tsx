"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { getTopFAQs } from "@/data/faqs";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

export default function FaqPreview() {
  const faqs = getTopFAQs(5);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          
          <div className="lg:w-1/3">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Frequently Asked Questions</h2>
            <p className="text-slate-400 mb-8">Got questions? We've got answers. Everything you need to know about renting a car with Wheeligo.</p>
          </div>

          <div className="lg:w-2/3 space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div 
                  key={index}
                  className={cn(
                    "border border-white/10 rounded-2xl overflow-hidden transition-colors duration-300",
                    isOpen ? "bg-white/10" : "bg-white/5 hover:bg-white/[0.07]"
                  )}
                >
                  <button
                    onClick={() => toggle(index)}
                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span className="text-lg font-medium text-white">{faq.question}</span>
                    <span className={cn(
                      "ml-4 flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors",
                      isOpen ? "bg-blue-600 text-white" : "bg-slate-800 text-slate-400"
                    )}>
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 text-slate-300 leading-relaxed">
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
      </div>
    </section>
  );
}
