import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const collections = [
  {
    id: "tactical",
    title: "Operator Series",
    desc: "Built for endurance. Subdued tones.",
    image: "https://images.unsplash.com/photo-1585645609386-b51f0fcc6855?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "cyber",
    title: "Cyber Series",
    desc: "Neon highlights. High visibility.",
    image: "https://images.unsplash.com/photo-1510425463958-dcced2884803?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "limited",
    title: "Limited Drops",
    desc: "Once they are gone, they are gone.",
    image: "https://images.unsplash.com/photo-1550684376-efcbd6e3f031?auto=format&fit=crop&q=80&w=800",
  }
];

export default function FeaturedCollections() {
  return (
    <section id="collections" className="py-24 px-6 bg-merkhain-black">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="flex flex-col gap-2">
            <span className="text-merkhain-orange uppercase tracking-[0.2em] text-xs font-bold">Categories</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-tight text-white">
              Signal Categories
            </h2>
          </div>
          <a href="/collections" className="text-sm font-medium uppercase tracking-widest text-merkhain-silver hover:text-white transition-colors flex items-center gap-2">
            View All Intel <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {collections.map((col, i) => (
            <motion.a
              key={col.id}
              href={`/collections/${col.id}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative block aspect-[4/5] overflow-hidden bg-merkhain-graphite"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-merkhain-black via-merkhain-black/20 to-transparent z-10 transition-opacity duration-300 group-hover:opacity-80" />
              <img 
                src={col.image} 
                alt={col.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute bottom-0 left-0 right-0 p-8 z-20 flex flex-col items-start">
                <span className="text-xs uppercase tracking-[0.2em] text-merkhain-orange font-bold mb-2">
                  0{i + 1}
                </span>
                <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white mb-2">
                  {col.title}
                </h3>
                <p className="text-sm text-merkhain-silver font-medium max-w-[200px] mb-6 transform opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  {col.desc}
                </p>
                <div className="h-10 w-10 flex items-center justify-center bg-white text-merkhain-black rounded-none group-hover:bg-merkhain-orange group-hover:text-white transition-colors">
                  <ArrowUpRight className="h-5 w-5" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
