import { motion } from "motion/react";

export default function BrandStory() {
  return (
    <section className="relative py-32 px-6 bg-merkhain-steel overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-merkhain-black/20 skew-x-12 translate-x-1/4" />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl flex flex-col md:flex-row items-center gap-16 z-10">
        <div className="flex-1">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="aspect-square w-full max-w-md mx-auto overflow-hidden bg-merkhain-black"
          >
            <img 
              src="https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=1200" 
              alt="Craftsmanship" 
              className="w-full h-full object-cover opacity-60 mix-blend-luminosity grayscale hover:grayscale-0 transition-all duration-700"
            />
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 flex flex-col gap-6"
        >
          <span className="text-merkhain-orange uppercase tracking-[0.2em] text-xs font-bold">
            The Protocol
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-tight text-white leading-tight">
            Not Just A Patch. <br />
            An Identifier.
          </h2>
          <div className="flex flex-col gap-4 text-merkhain-silver leading-relaxed max-w-lg mt-4">
            <p>
              Merkhain was forged for those who operate outside the standard grid. We believe that identity isn't given; it's earned and worn.
            </p>
            <p>
              Every stitched emblem and precision PVC mold represents a commitment to high-performance aesthetics. We utilize military-grade materials, combining underground luxury with industrial utility. 
            </p>
          </div>
          
          <div className="mt-8">
            <a href="/about" className="inline-flex items-center gap-2 border-b-2 border-merkhain-orange pb-1 font-bold uppercase tracking-widest text-sm text-white hover:text-merkhain-orange transition-colors">
              Read Our Manifesto
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
