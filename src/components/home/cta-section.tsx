import Link from "next/link";
import { MessageCircle, ArrowRight } from "lucide-react";
import { generateWhatsAppUrl } from "@/lib/constants";

export default function CtaSection() {
  return (
    <section className="relative py-24 overflow-hidden bg-slate-950">
      {/* Background elements */}
      <div className="absolute inset-0 bg-blue-900/20"></div>
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-600/30 rounded-full blur-[100px]"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-amber-600/20 rounded-full blur-[100px]"></div>
      
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-10 md:p-16 text-center max-w-5xl mx-auto shadow-2xl">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Ready to Hit the Road?</h2>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Book your perfect ride in under 2 minutes. Transparent pricing, premium vehicles, zero hassle.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/fleet"
              className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)]"
            >
              Explore Fleet <ArrowRight className="w-5 h-5" />
            </Link>
            <a 
              href={generateWhatsAppUrl("Hi, I want to rent a car from Wheeligo.")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(22,163,74,0.4)]"
            >
              <MessageCircle className="w-5 h-5" /> Book via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
