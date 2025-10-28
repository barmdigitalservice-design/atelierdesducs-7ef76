import productImage from "@/assets/product-viande.jpg";

const Welcome = () => {
  return (
    <section className="py-20 px-6 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-6 animate-fade-in mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary">
            Bienvenue chez L'Atelier des Ducs
          </h2>
          <div className="h-1 w-24 mx-auto bg-gradient-to-r from-accent via-accent to-transparent" />
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Au cœur du Marché d'intérêt national de Nantes (Rezé), et incontournable de la gastronomie locale, la Maison Berjac, 
            véritable référence dans ses métiers de bouche, sélectionne et transforme des produits de qualité pour les professionnels 
            depuis plus de 40 ans.
          </p>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Une expérience professionnelle que nous souhaitons mettre aujourd'hui au service des particuliers.
          </p>
        </div>

        {/* Nos Engagements Section */}
        <div className="mb-20">
          <h3 className="text-3xl md:text-4xl font-bold text-primary text-center mb-12">
            Nos Engagements
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group p-8 rounded-xl bg-card border border-border hover:border-accent transition-all duration-300 hover:shadow-xl">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-primary mb-3 text-center">Excellence à la portée de tous</h4>
              <p className="text-muted-foreground text-center">
                Des produits professionnels de haute qualité désormais accessibles aux particuliers
              </p>
            </div>

            <div className="group p-8 rounded-xl bg-card border border-border hover:border-accent transition-all duration-300 hover:shadow-xl">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-primary mb-3 text-center">Formats adaptés au grand public</h4>
              <p className="text-muted-foreground text-center">
                Conditionnement pensé pour répondre aux besoins des particuliers
              </p>
            </div>

            <div className="group p-8 rounded-xl bg-card border border-border hover:border-accent transition-all duration-300 hover:shadow-xl">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-primary mb-3 text-center">Fraîcheur garantie</h4>
              <p className="text-muted-foreground text-center">
                Un conditionnement garantissant fraîcheur et préservation du goût
              </p>
            </div>
          </div>
        </div>

        {/* Product Showcase */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <img 
              src={productImage} 
              alt="Produits de charcuterie artisanale" 
              className="rounded-2xl shadow-2xl w-full h-auto object-cover"
            />
          </div>
          <div className="order-1 md:order-2 space-y-6">
            <h3 className="text-3xl md:text-4xl font-bold text-primary">
              Nos Spécialités
            </h3>
            <div className="space-y-4">
              <div className="p-6 bg-card rounded-xl border border-border">
                <h4 className="text-xl font-semibold text-primary mb-2">Les Viandes</h4>
                <p className="text-muted-foreground">
                  Toutes nos viandes sont travaillées à façon, piécées et transformées à Nantes par une équipe de bouchers professionnels.
                </p>
              </div>
              <div className="p-6 bg-card rounded-xl border border-border">
                <h4 className="text-xl font-semibold text-primary mb-2">Les Poissons</h4>
                <p className="text-muted-foreground">
                  Nos poissons proviennent d'achats effectués directement en criée. Sélectionnés et travaillés par nos équipes de poissonniers à Nantes.
                </p>
              </div>
              <div className="p-6 bg-card rounded-xl border border-border">
                <h4 className="text-xl font-semibold text-primary mb-2">Les Fumés</h4>
                <p className="text-muted-foreground">
                  Tous nos produits sont fumés au bois de hêtre dans notre atelier à Nantes. Méthode artisanale de salage à la main au sel de Guérande.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Welcome;
