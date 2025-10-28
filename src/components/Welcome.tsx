import viandesImage from "@/assets/viandes.jpg";
import poissonsImage from "@/assets/poissons.jpg";
import fumesImage from "@/assets/fumes.jpg";
import engagement1 from "@/assets/engagement-1.jpg";
import engagement2 from "@/assets/engagement-2.jpg";
import engagement3 from "@/assets/engagement-3.jpg";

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
            {/* Engagement 1 */}
            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500">
              <div className="aspect-[4/5] overflow-hidden">
                <img 
                  src={engagement1} 
                  alt="Excellence à la portée de tous" 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/60 to-transparent flex items-end">
                <div className="p-6 w-full">
                  <h4 className="text-xl font-semibold text-white mb-3">Excellence à la portée de tous</h4>
                  <p className="text-white/90">
                    Des produits professionnels de haute qualité désormais accessibles aux particuliers
                  </p>
                </div>
              </div>
            </div>

            {/* Engagement 2 */}
            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500">
              <div className="aspect-[4/5] overflow-hidden">
                <img 
                  src={engagement2} 
                  alt="Formats adaptés au grand public" 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/60 to-transparent flex items-end">
                <div className="p-6 w-full">
                  <h4 className="text-xl font-semibold text-white mb-3">Formats adaptés au grand public</h4>
                  <p className="text-white/90">
                    Conditionnement pensé pour répondre aux besoins des particuliers
                  </p>
                </div>
              </div>
            </div>

            {/* Engagement 3 */}
            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500">
              <div className="aspect-[4/5] overflow-hidden">
                <img 
                  src={engagement3} 
                  alt="Fraîcheur garantie" 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/60 to-transparent flex items-end">
                <div className="p-6 w-full">
                  <h4 className="text-xl font-semibold text-white mb-3">Fraîcheur garantie</h4>
                  <p className="text-white/90">
                    Un conditionnement garantissant fraîcheur et préservation du goût
                  </p>
                </div>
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
