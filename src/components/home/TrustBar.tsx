import { ShieldCheck, Zap, Globe, Cpu } from "lucide-react";

export default function TrustBar() {
  const metrics = [
    { icon: ShieldCheck, label: "Military-Grade", value: "Materials" },
    { icon: Zap, label: "Precision", value: "Laser Cut PVC" },
    { icon: Globe, label: "Deployed In", value: "40+ Countries" },
    { icon: Cpu, label: "Limited", value: "Batch Execution" },
  ];

  return (
    <section className="bg-merkhain-graphite border-y border-white/5 py-12 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x divide-white/5">
          {metrics.map((metric, i) => (
            <div key={i} className="flex flex-col items-center justify-center gap-3 text-center px-4">
              <metric.icon className="h-6 w-6 text-merkhain-orange opacity-80" />
              <div className="flex flex-col">
                <span className="font-display font-bold uppercase tracking-wider text-white text-sm">
                  {metric.value}
                </span>
                <span className="text-xs uppercase tracking-widest text-merkhain-silver font-medium mt-1">
                  {metric.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
