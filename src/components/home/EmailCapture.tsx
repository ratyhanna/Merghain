import { ArrowRight } from "lucide-react";

export default function EmailCapture() {
  return (
    <section className="bg-merkhain-black border-t border-white/5 py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
      
      <div className="relative z-10 mx-auto max-w-3xl flex flex-col items-center text-center">
        <span className="text-merkhain-orange uppercase tracking-[0.2em] text-xs font-bold mb-4">
          Encrypted Channel
        </span>
        
        <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-tight text-white mb-6">
          Access The Intel
        </h2>
        
        <p className="text-merkhain-silver max-w-md mx-auto mb-10 text-sm">
          Join the inner circle. Receive priority transmissions on limited drops, classified concepts, and exclusive tactical restocks before public deployment.
        </p>

        <form className="w-full max-w-md relative flex items-center" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="ENTER CLEARANCE EMAIL" 
            required
            className="w-full border-b border-white/20 bg-transparent py-4 pr-12 text-sm outline-none transition-all focus:border-merkhain-orange placeholder:text-white/20 text-white font-medium uppercase tracking-wider text-center"
          />
          <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-merkhain-silver hover:text-merkhain-orange transition-colors">
            <ArrowRight className="h-5 w-5" />
          </button>
        </form>
        <p className="text-[10px] uppercase tracking-[0.2em] text-merkhain-silver/40 font-bold mt-6">
          Secure Transmission. No spam interference.
        </p>
      </div>
    </section>
  );
}
