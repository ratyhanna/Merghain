import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingCart } from "lucide-react";

const allPatches = [
  {
    id: 1,
    name: "Lihava ",
    price: "4.00 €",
    image: "lihavapm_rm.png",
  },
  {
    id: 2,
    name: "Ratakana",
    price: "3.50 €",
    image: "ratakanarm.png",
  },
  {
    id: 3,
    name: "Köyhät",
    price: "4.50 €",
    image: "köyhätrm.png",
  },
  {
    id: 4,
    name: "ASAP",
    price: "5.00 €",
    image: "ASAPrm.png",
  },
  {
    id: 5,
    name: "Mäykky",
    price: "5.00 €",
    image: "maykky.png",
  },
  {
    id: 6,
    name: "Leville",
    price: "4.00 €",
    image: "Leville.png",
  }
];

export default function Patches() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <div className="pt-24 pb-24 px-6 min-h-screen bg-bg-light">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-text-dark mb-2">
            Merkit
          </h1>
          <p className="text-text-muted text-lg max-w-2xl">
            Selaa laadukasta valikoimaamme ja koristele haalarisi. Erotu joukosta ja näytä opiskelijahenkesi!
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
          {allPatches.map((patch) => (
            <div 
              key={patch.id} 
              className="group flex flex-col cursor-pointer bg-bg-white border border-white/5 rounded-2xl overflow-hidden shadow-none hover:border-white/20 transition-all duration-300"
              onMouseEnter={() => setHoveredId(patch.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative aspect-square w-full overflow-hidden bg-bg-light flex items-center justify-center p-8">
                <img 
                  src={patch.image} 
                  alt={patch.name} 
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
                />
                
                <AnimatePresence>
                  {hoveredId === patch.id && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute bottom-6 inset-x-6 z-20"
                    >
                      <button className="w-full bg-primary text-black rounded-full px-6 py-4 font-bold text-sm uppercase tracking-wide flex items-center justify-center gap-2 hover:bg-primary-hover shadow-lg shadow-black/50 transition-colors">
                        <ShoppingCart className="h-5 w-5" /> Lisää ostoskoriin
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex flex-col gap-2 items-center text-center p-6 border-t border-white/5">
                <h3 className="text-xl font-bold text-text-dark">{patch.name}</h3>
                <span className="text-primary font-bold text-lg">{patch.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
