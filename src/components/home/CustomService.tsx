import { ArrowRight, Layers, PenTool, Factory } from "lucide-react";

export default function CustomService() {
  const steps = [
    { icon: PenTool, title: "01. Intel", desc: "Submit your artwork or transmit a concept to our design sector." },
    { icon: Layers, title: "02. Blueprint", desc: "We finalize a digital prototype utilizing premium materials." },
    { icon: Factory, title: "03. Execution", desc: "Small-batch or mass deployment scale, engineered with precision." }
  ];

  return (
    <section id="custom" className="py-24 px-6 bg-merkhain-graphite text-white">
      <div className="mx-auto max-w-7xl flex flex-col lg:flex-row gap-16 lg:items-center">
        
        <div className="flex-1 flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-merkhain-orange uppercase tracking-[0.2em] text-xs font-bold">B2B & Custom Execution</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-tight text-white leading-tight">
              Scale Your <br /> Identifiers
            </h2>
          </div>
          
          <p className="text-merkhain-silver max-w-md text-sm leading-relaxed">
            From tactical units to elite streetwear brands, we manufacture high-fidelity woven, PVC, and embroidered patches at scale with premium accuracy.
          </p>

          <div className="flex flex-col gap-8 mt-4">
            {steps.map((step, idx) => (
              <div key={idx} className="flex items-start gap-6">
                <div className="mt-1 h-10 w-10 shrink-0 flex items-center justify-center border border-white/10 bg-merkhain-black text-merkhain-silver">
                  <step.icon className="h-4 w-4" />
                </div>
                <div className="flex flex-col gap-1">
                  <h4 className="font-bold uppercase tracking-wider text-sm">{step.title}</h4>
                  <p className="text-merkhain-silver text-sm">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <a href="/custom-builder" className="group inline-flex items-center gap-3 bg-white text-merkhain-black px-8 py-4 font-bold uppercase tracking-wider text-sm hover:bg-merkhain-orange transition-colors">
              Initialize Custom Specs
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        <div className="flex-1 relative">
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1612444530582-fc66183b16f7?auto=format&fit=crop&q=80&w=1200" 
              alt="Custom Embroidery Process" 
              className="w-full h-full object-cover mix-blend-luminosity grayscale opacity-60"
            />
            {/* Grid overlay */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
            <div className="absolute bottom-6 right-6 border border-white/20 bg-merkhain-black/80 backdrop-blur px-6 py-4">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-[0.2em] text-merkhain-silver font-bold mb-1">MOQ Status</span>
                <span className="font-display font-medium text-lg text-white">50 Units</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
