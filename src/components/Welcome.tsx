const Welcome = () => {
  return (
    <section className="py-20 px-6 bg-background">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center space-y-6 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary">
            Bienvenue chez ADD NANTES
          </h2>
          <div className="h-1 w-24 mx-auto bg-gradient-to-r from-accent via-accent to-transparent" />
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Spécialistes en charcuterie artisanale et produits de qualité supérieure.
          </p>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Nous mettons notre expertise et notre passion au service de nos clients professionnels et particuliers. 
            Chaque produit est élaboré avec soin dans le respect des traditions et du savoir-faire artisanal.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="group p-8 rounded-xl bg-card border border-border hover:border-accent transition-all duration-300 hover:shadow-xl">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-primary mb-3 text-center">Qualité Premium</h3>
            <p className="text-muted-foreground text-center">
              Sélection rigoureuse des matières premières pour une qualité irréprochable
            </p>
          </div>

          <div className="group p-8 rounded-xl bg-card border border-border hover:border-accent transition-all duration-300 hover:shadow-xl">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-primary mb-3 text-center">Savoir-Faire</h3>
            <p className="text-muted-foreground text-center">
              Techniques traditionnelles transmises et perfectionnées au fil des années
            </p>
          </div>

          <div className="group p-8 rounded-xl bg-card border border-border hover:border-accent transition-all duration-300 hover:shadow-xl">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-primary mb-3 text-center">Service Client</h3>
            <p className="text-muted-foreground text-center">
              Accompagnement personnalisé pour professionnels et particuliers
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Welcome;
