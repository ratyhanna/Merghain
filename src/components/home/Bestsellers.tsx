import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingCart } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Nightstalker PVC",
    price: "$24.00",
    category: "Tactical",
    tag: "Best Seller",
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    name: "Neon Protocol",
    price: "$28.00",
    category: "Cyber",
    tag: "Low Stock",
    image: "https://images.unsplash.com/photo-1580136608260-4ebf15fac652?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    name: "Ghost Division",
    price: "$22.00",
    category: "Operator",
    image: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 4,
    name: "Killswitch Gen II",
    price: "$32.00",
    category: "Limited",
    tag: "Drop 04",
    image: "https://images.unsplash.com/photo-1634834845423-a63e9f4a08af?auto=format&fit=crop&q=80&w=800",
  }
];

export default function Bestsellers() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section className="py-24 px-6 bg-merkhain-black">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="text-merkhain-orange uppercase tracking-[0.2em] text-xs font-bold">Standard Issue</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-tight text-white mb-2">
            Top Requisitions
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="group flex flex-col cursor-pointer"
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative aspect-square overflow-hidden bg-merkhain-graphite mb-4">
                {product.tag && (
                  <div className="absolute top-4 left-4 z-20 bg-white text-merkhain-black text-[10px] font-bold uppercase tracking-widest px-2 py-1">
                    {product.tag}
                  </div>
                )}
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 mix-blend-luminosity grayscale group-hover:grayscale-0 group-hover:mix-blend-normal"
                />
                
                <AnimatePresence>
                  {hoveredId === product.id && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute bottom-4 left-4 right-4 z-20"
                    >
                      <button className="w-full bg-merkhain-orange text-white py-3 font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-white hover:text-merkhain-black transition-colors">
                        <ShoppingCart className="h-4 w-4" /> Quick Secure
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-merkhain-silver text-[10px] uppercase tracking-[0.2em]">{product.category}</span>
                <div className="flex justify-between items-center">
                  <h3 className="font-display text-lg font-bold text-white uppercase tracking-wide">{product.name}</h3>
                  <span className="text-white font-medium">{product.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex justify-center mt-16">
          <a href="/shop" className="border border-white/20 bg-transparent px-8 py-4 font-bold uppercase tracking-wider text-white text-sm hover:border-white hover:bg-white hover:text-merkhain-black transition-colors">
            View Full Arsenal
          </a>
        </div>
      </div>
    </section>
  );
}
