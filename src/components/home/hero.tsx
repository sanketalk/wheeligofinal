"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { heroTextReveal, staggerContainer, fadeInUp } from "@/lib/animations";
import { generateWhatsAppUrl, generateInquiryMessage } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 pt-20 pb-32">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950"></div>
      
      {/* Decorative Orbs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.5, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-3xl"
      />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div variants={fadeInUp} className="mb-4">
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-blue-400 text-sm font-medium tracking-wide">
              Premium Self-Drive Experience
            </span>
          </motion.div>
          
          <motion.h1 
            variants={heroTextReveal}
            className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6"
          >
            Drive Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-amber-400">Dreams</span>
          </motion.h1>
          
          <motion.p 
            variants={fadeInUp}
            className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto"
          >
            Premium self-drive car rentals across India. Experience the freedom of the open road with our meticulously maintained fleet of luxury and everyday vehicles.
          </motion.p>
          
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link 
              href="/fleet"
              className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]"
            >
              Explore Fleet <ArrowRight className="w-5 h-5" />
            </Link>
            <a 
              href={generateWhatsAppUrl(generateInquiryMessage("Car Rental"))}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white rounded-full font-semibold transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5 text-green-400" /> Book via WhatsApp
            </a>
          </motion.div>

          <motion.div 
            variants={fadeInUp}
            className="grid grid-cols-3 gap-4 md:gap-8 pt-8 border-t border-white/10"
          >
            <div>
              <div className="text-2xl md:text-4xl font-bold text-white mb-1">15,000+</div>
              <div className="text-sm md:text-base text-slate-400">Happy Customers</div>
            </div>
            <div>
              <div className="text-2xl md:text-4xl font-bold text-white mb-1">500+</div>
              <div className="text-sm md:text-base text-slate-400">Vehicles</div>
            </div>
            <div>
              <div className="text-2xl md:text-4xl font-bold text-white mb-1">25+</div>
              <div className="text-sm md:text-base text-slate-400">Cities</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
