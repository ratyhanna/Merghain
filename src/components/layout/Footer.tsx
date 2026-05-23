import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-bg-white px-6 py-16 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          
          <div className="flex flex-col gap-6">
            <Link to="/">
               <img src="/logo.png" alt="MERGHAIN" className="h-8 object-contain invert brightness-0" />
            </Link>
            <p className="text-text-muted text-sm max-w-xs leading-relaxed">
              Tarjoamme markkinoiden parhaan valikoiman haalarimerkkejä ja kustomoituja ratkaisuja. Erotu joukosta Merghainin kanssa.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="font-bold uppercase tracking-wide text-text-dark">Tutustu</h3>
            <ul className="flex flex-col gap-4 text-sm text-text-muted">
              <li><Link to="/" className="hover:text-primary transition-colors">Etusivu</Link></li>
              <li><Link to="/patches" className="hover:text-primary transition-colors">Merkit</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">Meistä</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Yhteystiedot</Link></li>
            </ul>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="font-bold uppercase tracking-wide text-text-dark">Tuki</h3>
            <ul className="flex flex-col gap-4 text-sm text-text-muted">
              <li><a href="#" className="hover:text-primary transition-colors">Toimitus</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Palautukset</a></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Merkkiehdotukset</Link></li>
            </ul>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="font-bold uppercase tracking-wide text-text-dark">Uutiskirje</h3>
            <p className="text-text-muted text-sm">Liity sähköpostilistallemme ja saat opiskelija-alennuksia!</p>
            <form className="relative flex items-center" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="SÄHKÖPOSTISI" 
                className="w-full border-b border-white/20 bg-transparent py-3 pr-10 text-sm outline-none transition-colors focus:border-primary placeholder:text-text-muted text-text-dark"
              />
              <button type="submit" className="absolute right-0 text-text-muted hover:text-primary transition-colors">
                <ArrowRight className="h-5 w-5" />
              </button>
            </form>
          </div>

        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-white/5 pt-8 md:flex-row text-sm text-text-muted font-medium">
          <p>&copy; {new Date().getFullYear()} MERGHAIN. Kaikki oikeudet pidätetään.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-primary transition-colors">Käyttöehdot</a>
            <a href="#" className="hover:text-primary transition-colors">Tietosuoja</a>
            <a href="#" className="hover:text-primary transition-colors">Instagram</a>
            <a href="#" className="hover:text-primary transition-colors">Facebook</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
