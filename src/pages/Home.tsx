import { ArrowRight, Sparkles, Truck, Lightbulb, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  const featuredPatches = [
    {
      id: 1,
      image: "ASAP.png",
      alt: "ASAP Haalarimerkki",
      wrapperClass: "p-8"
    },
    {
      id: 2,
      image: "maykkyrm.png",
      alt: "Mäyris Haalarimerkki",
      wrapperClass: "p-2 scale-110"
    },
    {
      id: 3,
      image: "köyhätrm.png",
      alt: "Köyhät Haalarimerkki",
      wrapperClass: "p-0 scale-125 md:scale-[1.35]"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-bg-light">
      {/* Hero Section */}
      <section className="bg-bg-white relative overflow-hidden py-32 px-6 border-b border-white/5 flex flex-col items-center justify-center min-h-[70vh]">
        {/* Background Layer */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&q=80&w=2500"
            alt="Taustamaisema"
            className="w-full h-full object-cover opacity-25 object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-white via-bg-white/80 to-bg-white/20"></div>
          <div className="absolute inset-0 bg-bg-light/40 mix-blend-multiply"></div>
        </div>

        <div className="mx-auto max-w-4xl flex flex-col items-center text-center relative z-10">
          <div className="flex flex-col items-center">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold text-sm mb-6">
              Opiskelijoiden ykkösvalinta
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-text-dark leading-[1.1] mb-6">
              Koristele <br className="hidden md:block"/>
              opiskelijahaalarisi.
            </h1>
            <p className="text-text-muted text-lg max-w-lg mb-8">
              Myymme uniikkeja haalarimerkkejä täysin oman huumorintajumme siivittämänä! Jos merkki naurattaa meitä ja näyttää hyvältä haalareissa, se päätyy valikoimaamme. Kaikki merkit suunnitellaan paikallisesti Oulussa – opiskelijalta opiskelijalle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/patches" 
                className="bg-primary hover:bg-primary-hover text-black rounded-full px-8 py-4 font-bold text-lg transition-colors flex items-center justify-center gap-2"
              >
                Osta Merkkejä <ArrowRight className="h-5 w-5" />
              </Link>
              <Link 
                to="/about" 
                className="bg-bg-light hover:bg-[#222] text-text-dark border border-white/5 rounded-full px-8 py-4 font-bold text-lg transition-colors flex items-center justify-center"
              >
                Lue lisää
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-primary text-black">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8 text-center">
            <div className="flex flex-col items-center gap-4">
              <Sparkles className="h-10 w-10 opacity-90 mb-2" />
              <div className="flex flex-col gap-1">
                <span className="text-2xl font-extrabold uppercase tracking-tight">Kasvava Valikoima</span>
                <span className="text-sm font-medium opacity-80 leading-relaxed">Ainutlaatuisia merkkejä, joita et löydä muualta.</span>
              </div>
            </div>
            <div className="flex flex-col items-center gap-4">
              <Truck className="h-10 w-10 opacity-90 mb-2" />
              <div className="flex flex-col gap-1">
                <span className="text-2xl font-extrabold uppercase tracking-tight">Nopea Toimitus</span>
                <span className="text-sm font-medium opacity-80 leading-relaxed">Kotimainen toimitus suoraan postilaatikkoon.</span>
              </div>
            </div>
            <div className="flex flex-col items-center gap-4">
              <Lightbulb className="h-10 w-10 opacity-90 mb-2" />
              <div className="flex flex-col gap-1">
                <span className="text-2xl font-extrabold uppercase tracking-tight">Ideoita?</span>
                <span className="text-sm font-medium opacity-80 leading-relaxed">Kuuntelemme toiveita. Ota yhteyttä!</span>
              </div>
            </div>
            <div className="flex flex-col items-center gap-4">
              <MapPin className="h-10 w-10 opacity-90 mb-2" />
              <div className="flex flex-col gap-1">
                <span className="text-2xl font-extrabold uppercase tracking-tight">Oulusta</span>
                <span className="text-sm font-medium opacity-80 leading-relaxed">Opiskelijalta opiskelijalle suunniteltu.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Patches Gallery */}
      <section className="py-24 px-6 bg-bg-light">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-text-dark mb-4">
              Poimintoja valikoimasta
            </h2>
            <p className="text-text-muted text-lg max-w-2xl mx-auto">
              Kurkistus uusimpiin ja suosituimpiin merkkeihimme. Lisäämme kuukausittain uusia malleja!
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 mt-8">
            {featuredPatches.map((patch) => (
              <div 
                key={patch.id} 
                className={`group relative aspect-square flex items-center justify-center ${patch.wrapperClass || ""}`}
              >
                <img 
                  src={patch.image} 
                  alt={patch.alt} 
                  className="w-full h-full object-contain filter drop-shadow-xl group-hover:scale-[1.15] transition-transform duration-500 ease-in-out"
                />
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link 
              to="/patches" 
              className="inline-flex items-center gap-2 text-primary font-bold text-lg hover:text-primary-hover transition-colors"
            >
              Katso kaikki merkit <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
