"use client";

import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG, BUSINESS_HOURS, OFFICE_ADDRESS, generateWhatsAppUrl } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';

export default function ContactClient() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [callbackSuccess, setCallbackSuccess] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("General Inquiry");
  const [message, setMessage] = useState("");
  
  const [callbackPhone, setCallbackPhone] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    let waMessage = `*New Contact Inquiry*\n\n`;
    waMessage += `👤 Name: ${name}\n`;
    waMessage += `📞 Phone: ${phone}\n`;
    if (email) waMessage += `✉️ Email: ${email}\n`;
    waMessage += `📌 Subject: ${subject}\n`;
    waMessage += `\n💬 Message:\n${message}`;

    const url = generateWhatsAppUrl(waMessage);
    window.open(url, "_blank");

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setName("");
      setEmail("");
      setPhone("");
      setSubject("General Inquiry");
      setMessage("");
    }, 1500);
  };

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const waMessage = `*Callback Request*\n\nPlease call me back at: ${callbackPhone}`;
    const url = generateWhatsAppUrl(waMessage);
    window.open(url, "_blank");

    setCallbackSuccess(true);
    setTimeout(() => {
      setCallbackSuccess(false);
      setCallbackPhone("");
    }, 5000);
  };

  const waUrl = generateWhatsAppUrl("Hi Wheeligo team, I have an inquiry.");

  return (
    <div className="grid lg:grid-cols-2 gap-12">
      {/* Left Column: Form & Callback */}
      <div className="space-y-12">
        <div className="bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-white/20 p-8 rounded-3xl">
          <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
          
          {isSuccess ? (
            <motion.div initial={{opacity:0}} animate={{opacity:1}} className="text-center py-8">
              <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Message Sent Successfully!</h3>
              <p className="text-slate-300 mb-6">We'll get back to you within 24 hours.</p>
              <button onClick={() => setIsSuccess(false)} className="text-blue-400 underline hover:text-blue-300">
                Send another message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
                  <input required type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                  <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Phone Number</label>
                <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Subject</label>
                <select value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors appearance-none">
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Booking Assistance">Booking Assistance</option>
                  <option value="Corporate Rentals">Corporate Rentals</option>
                  <option value="Feedback / Complaints">Feedback / Complaints</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                <textarea required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"></textarea>
              </div>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className={cn("w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg transition-all flex items-center justify-center gap-2", isSubmitting && "opacity-70")}
              >
                {isSubmitting ? <span className="animate-spin border-2 border-white/30 border-t-white rounded-full w-5 h-5"></span> : "Send Message"}
              </button>
            </form>
          )}
        </div>

        <div className="bg-slate-900/50 border border-white/10 p-8 rounded-3xl">
          <h2 className="text-xl font-bold mb-4">Request a Callback</h2>
          {callbackSuccess ? (
            <div className="text-green-400 flex items-center gap-2 bg-green-500/10 p-4 rounded-lg">
              <CheckCircle2 className="w-5 h-5" /> Callback requested successfully!
            </div>
          ) : (
            <form onSubmit={handleCallbackSubmit} className="flex flex-col sm:flex-row gap-4">
              <input required type="tel" value={callbackPhone} onChange={(e) => setCallbackPhone(e.target.value)} placeholder="Your Phone Number" className="flex-grow bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500" />
              <button type="submit" className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 px-6 rounded-lg transition-colors whitespace-nowrap">
                Call Me Back
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Right Column: Contact Info & Map */}
      <div className="space-y-8">
        <div className="grid sm:grid-cols-2 gap-4">
          <a href={`tel:${SITE_CONFIG.phone}`} className="bg-white/5 hover:bg-white/10 border border-white/10 p-6 rounded-2xl flex flex-col items-center text-center transition-colors group">
            <div className="w-12 h-12 bg-blue-500/20 text-blue-400 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="font-bold mb-1">Call Us</h3>
            <p className="text-slate-400 text-sm">{SITE_CONFIG.phone}</p>
          </a>
          
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-white/10 border border-white/10 p-6 rounded-2xl flex flex-col items-center text-center transition-colors group">
            <div className="w-12 h-12 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="font-bold mb-1">WhatsApp</h3>
            <p className="text-slate-400 text-sm">Quick chat response</p>
          </a>
          
          <a href={`mailto:${SITE_CONFIG.email}`} className="bg-white/5 hover:bg-white/10 border border-white/10 p-6 rounded-2xl flex flex-col items-center text-center transition-colors group">
            <div className="w-12 h-12 bg-amber-500/20 text-amber-400 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Mail className="w-6 h-6" />
            </div>
            <h3 className="font-bold mb-1">Email</h3>
            <p className="text-slate-400 text-sm">{SITE_CONFIG.email}</p>
          </a>
          
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-purple-500/20 text-purple-400 rounded-full flex items-center justify-center mb-4">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="font-bold mb-1">Business Hours</h3>
            <p className="text-slate-400 text-sm">Weekdays: {BUSINESS_HOURS.weekdays}<br/>Sat: {BUSINESS_HOURS.saturday} | Sun: {BUSINESS_HOURS.sunday}</p>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
          <div className="flex items-start gap-4 mb-6">
            <MapPin className="w-6 h-6 text-blue-500 shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-lg">Head Office</h3>
              <p className="text-slate-400 leading-relaxed">{OFFICE_ADDRESS.full}</p>
            </div>
          </div>
          
          <div className="w-full h-64 bg-slate-800 rounded-2xl overflow-hidden relative border border-white/10">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120638.06452271813!2d72.82580004999999!3d19.113645!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
              title="Office Location"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
