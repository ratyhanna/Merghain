import { ArrowRight } from "lucide-react";

export default function Contact() {
  return (
    <div className="pt-24 pb-24 px-6 min-h-screen bg-bg-light">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row gap-16">
        
        <div className="flex-1 flex flex-col gap-8">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold text-sm mb-4">Ole yhteydessä</span>
            <h1 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-text-dark mb-6">
              Ota Yhteyttä
            </h1>
            <p className="text-text-muted max-w-md text-lg leading-relaxed">
              Tarvitsetko apua merkkeihin liittyen, tai onko sinulla ideoita millaisia merkkejä haluaisit myyntiin? Ota yhteyttä lomakkeella, tai suoraan sähköpostilla.
            </p>
          </div>

          <div className="flex flex-col gap-6 mt-4">
            <div className="bg-bg-white border border-white/5 p-6 rounded-2xl">
              <h4 className="font-bold uppercase tracking-wide text-text-dark mb-1">Yleiset tiedustelut</h4>
              <p className="text-primary font-medium">hei@merghain.fi</p>
            </div>
            <div className="bg-bg-white border border-white/5 p-6 rounded-2xl">
              <h4 className="font-bold uppercase tracking-wide text-text-dark mb-1">Puhelin</h4>
              <p className="text-text-muted">+358 40 123 4567</p>
            </div>
          </div>
        </div>

        <div className="flex-1 bg-bg-white p-8 md:p-12 rounded-3xl border border-white/5">
          <form className="flex flex-col gap-8" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-text-dark">Nimesi</label>
              <input 
                type="text" 
                placeholder="Matti Meikäläinen"
                className="w-full border border-white/10 rounded-xl bg-bg-light px-4 py-3 outline-none transition-all focus:border-primary text-text-dark"
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-text-dark">Sähköpostisi</label>
              <input 
                type="email" 
                placeholder="matti@esimerkki.fi"
                className="w-full border border-white/10 rounded-xl bg-bg-light px-4 py-3 outline-none transition-all focus:border-primary text-text-dark"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-text-dark">Viesti</label>
              <textarea 
                rows={5}
                placeholder="Kuinka voimme auttaa?"
                className="w-full border border-white/10 rounded-xl bg-bg-light px-4 py-3 outline-none transition-all focus:border-primary text-text-dark resize-none"
              ></textarea>
            </div>

            <button type="submit" className="group flex items-center justify-center bg-primary text-black rounded-full px-8 py-4 font-bold text-lg hover:bg-primary-hover shadow-lg shadow-black/50 transition-all mt-4 w-full">
              Lähetä viesti
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
