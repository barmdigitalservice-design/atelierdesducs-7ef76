import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

// Import product images
import dosCabillaud from "@/assets/dos-cabillaud.jpg";
import dosLieuNoir from "@/assets/dos-lieu-noir.jpg";
import dosMerlu from "@/assets/dos-merlu.jpg";
import filetBar from "@/assets/filet-bar.jpg";
import filetDorade from "@/assets/filet-dorade.jpg";
import paveSaumon from "@/assets/pave-saumon.jpg";
import coeurSaumonFume from "@/assets/coeur-saumon-fume.jpg";
import saumonFume from "@/assets/saumon-fume.jpg";
import thonFume from "@/assets/thon-fume.jpg";
import truiteFumee from "@/assets/truite-fumee.jpg";
import viandesImg from "@/assets/viandes.jpg";
import entrecoteFumee from "@/assets/entrecote-fumee.jpg";
import rotiBoeuf from "@/assets/roti-boeuf.jpg";
import jarretAgneau from "@/assets/jarret-agneau.jpg";

const Products = () => {
  const fishProducts = [
    { name: "Dos de Cabillaud", image: dosCabillaud },
    { name: "Dos de Lieu Noir", image: dosLieuNoir },
    { name: "Dos de Merlu", image: dosMerlu },
    { name: "Filet de Bar", image: filetBar },
    { name: "Filet de Dorade", image: filetDorade },
    { name: "Pavé de Saumon", image: paveSaumon },
  ];

  const smokedProducts = [
    { name: "Cœur de Saumon Fumé", image: coeurSaumonFume },
    { name: "Saumon Fumé", image: saumonFume },
    { name: "Thon Fumé", image: thonFume },
    { name: "Truite Fumée", image: truiteFumee },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Use Navbar component */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary via-primary/95 to-primary/90">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in">
            Nos Produits d'Exception
          </h1>
          <div className="h-1 w-32 mx-auto bg-gradient-to-r from-transparent via-accent to-transparent mb-6" />
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto animate-fade-in">
            Découvrez notre sélection de produits premium, préparés avec passion et savoir-faire
          </p>
        </div>
      </section>

      {/* Les Poissons Section */}
      <section className="py-20 px-6 bg-background">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Les Poissons
            </h2>
            <div className="h-1 w-24 mx-auto bg-gradient-to-r from-accent via-accent to-transparent mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Sélection rigoureuse de poissons frais, préparés avec expertise
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fishProducts.map((product, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 animate-fade-in bg-card border border-border"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl font-bold text-primary-foreground mb-2">{product.name}</h3>
                  <div className="h-1 w-16 bg-accent mb-3" />
                  <p className="text-primary-foreground/90 text-sm">
                    Qualité premium • Fraîcheur garantie
                  </p>
                </div>
                <div className="absolute top-6 left-6 bg-accent text-accent-foreground px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                  {product.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Les Fumés Section */}
      <section className="py-20 px-6 bg-secondary/30">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Les Fumés
            </h2>
            <div className="h-1 w-24 mx-auto bg-gradient-to-r from-accent via-accent to-transparent mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Fumage artisanal selon nos méthodes traditionnelles
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {smokedProducts.map((product, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 animate-fade-in bg-card border border-border"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl font-bold text-primary-foreground mb-2">{product.name}</h3>
                  <div className="h-1 w-16 bg-accent mb-3" />
                  <p className="text-primary-foreground/90 text-sm">
                    Fumage artisanal • Saveur incomparable
                  </p>
                </div>
                <div className="absolute top-6 left-6 bg-accent text-accent-foreground px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                  {product.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Les Viandes Section */}
      <section className="py-20 px-6 bg-background">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Les Viandes
            </h2>
            <div className="h-1 w-24 mx-auto bg-gradient-to-r from-accent via-accent to-transparent mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Sélection de viandes d'exception, travaillées avec soin
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Entrecôte Fumée */}
            <div className="group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 animate-fade-in bg-card border border-border">
              <div className="aspect-square overflow-hidden">
                <img
                  src={entrecoteFumee}
                  alt="Entrecôte Fumée"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-2xl font-bold text-primary-foreground mb-2">Entrecôte Fumée</h3>
                <div className="h-1 w-16 bg-accent mb-3" />
                <p className="text-primary-foreground/90 text-sm">
                  Qualité premium • Fumage artisanal
                </p>
              </div>
              <div className="absolute top-6 left-6 bg-accent text-accent-foreground px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                Entrecôte Fumée
              </div>
            </div>

            {/* Rôti de Boeuf */}
            <div className="group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 animate-fade-in bg-card border border-border" style={{ animationDelay: '0.1s' }}>
              <div className="aspect-square overflow-hidden">
                <img
                  src={rotiBoeuf}
                  alt="Rôti de Boeuf"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-2xl font-bold text-primary-foreground mb-2">Rôti de Boeuf</h3>
                <div className="h-1 w-16 bg-accent mb-3" />
                <p className="text-primary-foreground/90 text-sm">
                  Qualité premium • Fraîcheur garantie
                </p>
              </div>
              <div className="absolute top-6 left-6 bg-accent text-accent-foreground px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                Rôti de Boeuf
              </div>
            </div>

            {/* Jarret d'Agneau */}
            <div className="group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 animate-fade-in bg-card border border-border" style={{ animationDelay: '0.2s' }}>
              <div className="aspect-square overflow-hidden">
                <img
                  src={jarretAgneau}
                  alt="Jarret d'Agneau"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-2xl font-bold text-primary-foreground mb-2">Jarret d'Agneau</h3>
                <div className="h-1 w-16 bg-accent mb-3" />
                <p className="text-primary-foreground/90 text-sm">
                  Qualité premium • Fraîcheur garantie
                </p>
              </div>
              <div className="absolute top-6 left-6 bg-accent text-accent-foreground px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                Jarret d'Agneau
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-primary via-primary/95 to-primary/90">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6 animate-fade-in">
            Intéressé par nos produits ?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto animate-fade-in">
            Contactez-nous pour découvrir notre catalogue complet et nos services professionnels
          </p>
          <Link
            to="/"
            className="inline-block bg-accent hover:bg-accent/90 text-accent-foreground font-bold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-xl hover:scale-105 animate-fade-in"
          >
            Nous Contacter
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Products;
