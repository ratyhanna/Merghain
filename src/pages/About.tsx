export default function About() {
  return (
    <div className="pt-24 pb-24 px-6 min-h-screen bg-bg-light">
      <div className="mx-auto max-w-4xl flex flex-col gap-12">
        <div className="text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold text-sm mb-4">Tarinamme</span>
          <h1 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-text-dark mb-6">
            Meistä
          </h1>
        </div>

        <div className="aspect-video w-full overflow-hidden rounded-3xl border border-white/5 bg-bg-white">
          <img 
            src="https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=1600" 
            alt="Craftsmanship" 
            className="w-full h-full object-cover opacity-80"
          />
        </div>

        <div className="flex flex-col text-text-muted leading-relaxed text-lg mt-12 text-center items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-text-dark mb-4">Keitä olemme</h2>
            <p>
              Oululainen Merghain sai alkunsa opiskelijan aidosta innostuksesta haalarimerkkien suunnitteluun ja toteutukseen. Ensimmäisten merkkien saama loistava palaute rohkaisi meitä viemään toiminnan seuraavalle tasolle ja tuomaan malliston laajempaan julkiseen myyntiin. Merghainin ydinajatus on alusta asti ollut selkeä: luomme laadukkaita ja hauskoja merkkejä suoraan opiskelijalta opiskelijalle.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
