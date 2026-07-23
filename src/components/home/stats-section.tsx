"use client";

import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";
import { STATS } from "@/lib/constants";

export default function StatsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  const statsArray = [
    { value: STATS.happyCustomers, label: "Happy Customers", suffix: "+" },
    { value: STATS.totalVehicles, label: "Vehicles", suffix: "+" },
    { value: STATS.citiesServed, label: "Cities", suffix: "+" },
    { value: STATS.totalTrips, label: "Total Trips", suffix: "+" },
  ];

  return (
    <section className="py-20 relative overflow-hidden bg-blue-900">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-0"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div 
          ref={ref}
          className="grid grid-cols-4 gap-2 md:gap-4 divide-x divide-white/10"
        >
          {statsArray.map((stat, index) => (
            <div key={index} className="text-center px-1 md:px-4 flex flex-col justify-center">
              <div className="text-xl sm:text-3xl md:text-5xl font-extrabold text-white mb-1 md:mb-2 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                {inView ? (
                  <CountUp 
                    end={stat.value} 
                    duration={2.5} 
                    separator="," 
                    suffix={stat.suffix} 
                  />
                ) : (
                  "0"
                )}
              </div>
              <p className="text-blue-200 text-[10px] sm:text-xs md:text-base font-medium uppercase tracking-wider leading-tight break-words">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
