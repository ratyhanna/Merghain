import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { cn } from "../../lib/utils";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-merkhain-black via-merkhain-black/40 to-merkhain-black/80 z-10" />
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1616423640778-28d1b50228de?auto=format&fit=crop&q=80&w=2600" 
            alt="Tactical Texture Background" 
            className="w-full h-full object-cover opacity-30"
          />
        </motion.div>
      </div>

      <div className="relative z-20 mx-auto px-6 max-w-7xl w-full flex flex-col items-center sm:items-start text-center sm:text-left pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col gap-6"
        >
          <div className="flex items-center gap-3 sm:justify-start justify-center">
            <img src="/logo2.png" alt="Needles" className="h-6 w-auto invert opacity-80" />
            <span className="text-merkhain-orange uppercase tracking-[0.3em] text-xs font-bold">Project 01 / Initiated</span>
          </div>
          
          <h1 className="font-display text-5xl sm:text-6xl md:text-8xl font-black uppercase tracking-tight text-white leading-[0.9]">
            Wear<br className="hidden sm:block"/> The Signal.
          </h1>
          
          <p className="max-w-md text-merkhain-silver md:text-lg leading-relaxed mt-2 mx-auto sm:mx-0">
            Identity in every stitch. Premium utilitarian patches and gear engineered for the unaligned.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-8">
            <a 
              href="#collections" 
              className="group flex items-center gap-3 bg-white text-merkhain-black px-8 py-4 font-bold uppercase tracking-wider text-sm hover:bg-merkhain-orange transition-colors w-full sm:w-auto justify-center"
            >
              Shop The Drop
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a 
              href="#custom" 
              className="group flex items-center gap-3 border border-white/20 bg-transparent px-8 py-4 font-bold uppercase tracking-wider text-white text-sm hover:border-white transition-colors w-full sm:w-auto justify-center"
            >
              Build Your Patch
            </a>
          </div>
        </motion.div>
      </div>

      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20 hidden md:block">
        <div className="absolute top-0 bottom-0 left-[10%] border-l border-white/20" />
        <div className="absolute top-0 bottom-0 left-[50%] border-l border-white/20" />
        <div className="absolute top-0 bottom-0 right-[10%] border-l border-white/20" />
        <div className="absolute left-0 right-0 top-[50%] border-t border-white/20" />
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-merkhain-silver z-20"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] font-medium">Scroll to encrypt</span>
        <div className="h-12 w-[1px] bg-white/20 overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48, 48] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="w-full h-1/2 bg-white" 
          />
        </div>
      </motion.div>
    </section>
  );
}
