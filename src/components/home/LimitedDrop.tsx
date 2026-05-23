import { useState, useEffect } from "react";
import { motion } from "motion/react";

export default function LimitedDrop() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 12,
    minutes: 45,
    seconds: 30,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="drops" className="py-24 px-6 bg-merkhain-black border-y border-white/5 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-merkhain-red/20 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="relative mx-auto max-w-7xl flex flex-col items-center text-center z-10">
        <div className="inline-flex items-center justify-center gap-3 px-4 py-1.5 border border-merkhain-red/50 bg-merkhain-red/10 text-merkhain-red uppercase tracking-[0.2em] font-bold text-xs mb-8">
          <span className="w-2 h-2 rounded-full bg-merkhain-red animate-pulse" />
          Incoming Transmission
        </div>

        <h2 className="font-display text-5xl md:text-7xl font-black uppercase tracking-tighter text-white mb-6">
          Protocol: <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30">Crimson</span>
        </h2>
        
        <p className="text-merkhain-silver max-w-lg mb-12 text-sm md:text-base">
          A highly classified capsule collection featuring thermo-reactive threads and classified geometry. Access is strictly limited to 100 units globally.
        </p>

        {/* Global Timer */}
        <div className="flex gap-4 md:gap-8 mb-12">
          {Object.entries(timeLeft).map(([unit, value]) => (
            <div key={unit} className="flex flex-col items-center gap-2">
              <div className="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center bg-merkhain-graphite border border-white/10 text-3xl md:text-4xl font-display font-medium text-white shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                {value.toString().padStart(2, '0')}
              </div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-merkhain-silver font-bold">
                {unit}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center w-full max-w-md gap-4">
          <div className="w-full flex justify-between text-xs font-bold uppercase tracking-widest text-merkhain-silver mb-2">
            <span>Grid Capacity</span>
            <span className="text-merkhain-red">87% Reserved</span>
          </div>
          <div className="w-full h-1 bg-white/10 relative overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "87%" }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="absolute top-0 left-0 bottom-0 bg-merkhain-red" 
            />
          </div>
          
          <button className="w-full mt-6 bg-merkhain-red text-white px-8 py-4 font-bold uppercase tracking-wider text-sm hover:bg-white hover:text-merkhain-black transition-colors">
            Request Clearance
          </button>
        </div>

      </div>
    </section>
  );
}
