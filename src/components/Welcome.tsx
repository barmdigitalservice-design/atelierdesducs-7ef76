import viandesImage from "@/assets/viandes.jpg";
import poissonsImage from "@/assets/poissons.jpg";
import fumesImage from "@/assets/fumes.jpg";
import engagementBg from "@/assets/engagement-bg.png";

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
        <div className="mb-20 relative rounded-2xl overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${engagementBg})` }}
          />
          <div className="absolute inset-0 bg-primary/70" />
          <div className="relative z-10 py-16 px-8">
            <h3 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
              Nos Engagements
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="group p-8 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-white mb-3 text-center">Excellence à la portée de tous</h4>
                <p className="text-white/90 text-center">
                  Des produits professionnels de haute qualité désormais accessibles aux particuliers
                </p>
              </div>

              <div className="group p-8 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-white mb-3 text-center">Formats adaptés au grand public</h4>
                <p className="text-white/90 text-center">
                  Conditionnement pensé pour répondre aux besoins des particuliers
                </p>
              </div>

              <div className="group p-8 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-white mb-3 text-center">Fraîcheur garantie</h4>
                <p className="text-white/90 text-center">
                  Un conditionnement garantissant fraîcheur et préservation du goût
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Product Showcase */}
        <div className="space-y-16">
          <h3 className="text-3xl md:text-4xl font-bold text-primary text-center">
            Nos Spécialités
          </h3>
          
          {/* Les Viandes */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <img 
                src={viandesImage} 
                alt="Viandes de qualité professionnelle" 
                className="rounded-2xl shadow-2xl w-full h-auto object-cover"
              />
            </div>
            <div className="order-1 md:order-2 space-y-4">
              <h4 className="text-2xl font-semibold text-primary">Les Viandes</h4>
              <p className="text-muted-foreground text-lg">
                Toutes nos viandes sont travaillées à façon, piécées et transformées à Nantes par une équipe de bouchers professionnels.
              </p>
            </div>
          </div>

          {/* Les Poissons */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-1 space-y-4">
              <h4 className="text-2xl font-semibold text-primary">Les Poissons</h4>
              <p className="text-muted-foreground text-lg">
                Nos poissons proviennent d'achats effectués directement en criée. Sélectionnés et travaillés par nos équipes de poissonniers à Nantes.
              </p>
            </div>
            <div className="order-2">
              <img 
                src={poissonsImage} 
                alt="Poissons frais de criée" 
                className="rounded-2xl shadow-2xl w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Les Fumés */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <img 
                src={fumesImage} 
                alt="Produits fumés artisanaux" 
                className="rounded-2xl shadow-2xl w-full h-auto object-cover"
              />
            </div>
            <div className="order-1 md:order-2 space-y-4">
              <h4 className="text-2xl font-semibold text-primary">Les Fumés</h4>
              <p className="text-muted-foreground text-lg">
                Tous nos produits sont fumés au bois de hêtre dans notre atelier à Nantes. Méthode artisanale de salage à la main au sel de Guérande.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Welcome;
