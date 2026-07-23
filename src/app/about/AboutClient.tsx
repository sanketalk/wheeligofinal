"use client";

import { motion } from 'motion/react';
import { Target, Lightbulb, Shield, Heart, Zap, Leaf, Award } from 'lucide-react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { fadeInUp, staggerContainer, fadeIn } from '@/lib/animations';

export default function AboutClient() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const timeline = [
    { year: '2020', event: 'Launch in Mumbai' },
    { year: '2021', event: 'Expanded to 5 cities' },
    { year: '2022', event: '500+ fleet milestone' },
    { year: '2023', event: 'EV fleet introduction' },
    { year: '2024', event: 'Present in 25+ cities' },
    { year: '2025', event: '50K+ successful trips' },
  ];

  const values = [
    { icon: Shield, title: 'Safety First', desc: 'Rigorous checks before every trip.' },
    { icon: Heart, title: 'Customer Obsession', desc: '24/7 dedicated support.' },
    { icon: Target, title: 'Transparency', desc: 'No hidden fees, ever.' },
    { icon: Lightbulb, title: 'Innovation', desc: 'Tech-driven seamless experience.' },
    { icon: Leaf, title: 'Sustainability', desc: 'Growing our EV fleet daily.' },
    { icon: Award, title: 'Excellence', desc: 'Premium vehicles, premium service.' },
  ];

  return (
    <motion.div 
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-24"
    >
      {/* Story */}
      <motion.section variants={fadeInUp} className="max-w-4xl mx-auto text-center space-y-6">
        <h2 className="text-3xl font-bold text-blue-500">Our Story</h2>
        <p className="text-lg text-slate-300 leading-relaxed">
          Founded in 2020, Wheeligo started with a simple vision: to make premium cars accessible to everyone. 
          We believe that the joy of driving a luxury vehicle shouldn't be restricted to ownership. 
          By combining cutting-edge technology with an impeccable fleet, we've revolutionized self-drive rentals in India.
        </p>
      </motion.section>

      {/* Mission & Vision */}
      <motion.section variants={fadeInUp} className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <div className="bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-white/20 p-8 rounded-2xl flex flex-col items-center text-center">
          <Target className="w-12 h-12 text-blue-500 mb-4" />
          <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
          <p className="text-slate-300">To provide seamless, tech-enabled access to premium mobility solutions, ensuring every journey is memorable, safe, and extraordinary.</p>
        </div>
        <div className="bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-white/20 p-8 rounded-2xl flex flex-col items-center text-center">
          <Lightbulb className="w-12 h-12 text-amber-500 mb-4" />
          <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
          <p className="text-slate-300">To be India's most trusted and sustainable premium mobility partner, leading the transition to experiential and eco-friendly travel.</p>
        </div>
      </motion.section>

      {/* Stats */}
      <motion.section 
        variants={fadeInUp} 
        ref={ref}
        className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-white/10"
      >
        {[
          { label: 'Cities', value: 25, suffix: '+' },
          { label: 'Premium Cars', value: 500, suffix: '+' },
          { label: 'Happy Customers', value: 50, suffix: 'K+' },
          { label: 'App Rating', value: 4.8, suffix: '/5' },
        ].map((stat, i) => (
          <div key={i} className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-blue-500 mb-2">
              {inView ? <CountUp end={stat.value} decimals={stat.value % 1 !== 0 ? 1 : 0} duration={2.5} /> : '0'}
              {stat.suffix}
            </div>
            <div className="text-slate-400 font-medium">{stat.label}</div>
          </div>
        ))}
      </motion.section>

      {/* Timeline */}
      <motion.section variants={fadeInUp} className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Our Journey</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {timeline.map((item, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-xl">
              <div className="text-2xl font-bold text-amber-500 mb-2">{item.year}</div>
              <div className="text-slate-300">{item.event}</div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Values */}
      <motion.section variants={fadeInUp}>
        <h2 className="text-3xl font-bold text-center mb-12">Core Values</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value, i) => (
            <div key={i} className="bg-slate-900/50 p-6 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-colors">
              <value.icon className="w-10 h-10 text-blue-400 mb-4" />
              <h3 className="text-xl font-bold mb-2">{value.title}</h3>
              <p className="text-slate-400">{value.desc}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* CTA */}
      <motion.section variants={fadeInUp} className="text-center bg-gradient-to-r from-blue-900/40 to-slate-900 border border-blue-500/20 rounded-3xl p-12">
        <h2 className="text-3xl font-bold mb-6">Ready to Experience Wheeligo?</h2>
        <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
          Join thousands of satisfied customers who have elevated their travel experience with our premium fleet.
        </p>
        <div className="flex justify-center gap-4">
          <a href="/fleet" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-colors">
            Browse Fleet
          </a>
          <a href="/contact" className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-full font-semibold transition-colors border border-white/20">
            Contact Us
          </a>
        </div>
      </motion.section>
    </motion.div>
  );
}
