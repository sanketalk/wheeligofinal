"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export default function CorporateForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-12 text-center"
      >
        <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold mb-2">Request Received Successfully</h3>
        <p className="text-slate-300 max-w-md mx-auto">
          Thank you for your interest in Wheeligo Corporate. Our dedicated account manager will contact you shortly.
        </p>
        <button 
          onClick={() => setIsSuccess(false)}
          className="mt-8 text-blue-400 hover:text-blue-300 underline"
        >
          Submit another request
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Company Name *</label>
          <input required type="text" className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors" placeholder="Acme Corp" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Contact Person *</label>
          <input required type="text" className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors" placeholder="John Doe" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Work Email *</label>
          <input required type="email" className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors" placeholder="john@acmecorp.com" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Phone Number *</label>
          <input required type="tel" className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors" placeholder="+91 XXXXXXXXXX" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Estimated Fleet Size</label>
          <select className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors appearance-none">
            <option>1-5 Vehicles</option>
            <option>6-20 Vehicles</option>
            <option>21-50 Vehicles</option>
            <option>50+ Vehicles</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Expected Rental Duration</label>
          <select className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors appearance-none">
            <option>Short-Term (1-6 days)</option>
            <option>Long-Term (1-6 months)</option>
            <option>Monthly Leasing (6+ months)</option>
          </select>
        </div>
      </div>
      
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-300">Additional Requirements / Message</label>
        <textarea rows={4} className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors" placeholder="Tell us about your specific mobility needs..."></textarea>
      </div>

      <button 
        type="submit" 
        disabled={isSubmitting}
        className={cn(
          "w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-lg flex items-center justify-center gap-2 transition-all",
          isSubmitting && "opacity-70 cursor-not-allowed"
        )}
      >
        {isSubmitting ? (
          <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            Submit Corporate Inquiry <Send className="w-5 h-5" />
          </>
        )}
      </button>
    </form>
  );
}
