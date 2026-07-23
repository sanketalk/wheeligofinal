"use client";

import { motion } from "motion/react";
import { useInView } from "react-intersection-observer";
import { HOW_IT_WORKS } from "@/lib/constants";
import * as Icons from "lucide-react";

export default function HowItWorks() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-24 bg-slate-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">How It Works</h2>
          <p className="text-slate-400">Book your ride in 4 simple steps and get ready to hit the road.</p>
        </div>

        <div ref={ref} className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-blue-900 via-blue-500 to-amber-500 opacity-30 z-0"></div>
          
          {/* Connector Line (Mobile) */}
          <div className="md:hidden absolute top-12 bottom-12 left-1/2 -translate-x-1/2 w-0.5 bg-gradient-to-b from-blue-900 via-blue-500 to-amber-500 opacity-30 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
            {HOW_IT_WORKS.map((step, index) => {
              const IconComponent = (Icons as any)[step.icon] || Icons.CheckCircle;
              
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="flex flex-col items-center text-center relative px-6 md:px-0"
                >
                  <div className="w-24 h-24 rounded-full bg-slate-900 border-2 border-white/10 flex items-center justify-center mb-6 shadow-xl relative z-10 group hover:border-blue-500 transition-colors duration-300">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <IconComponent className="w-10 h-10 text-white group-hover:text-blue-400 transition-colors" />
                    <div className="absolute top-0 right-0 w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-sm shadow-lg border-2 border-slate-900">
                      {step.step}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
