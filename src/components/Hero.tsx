import bannerBg from "@/assets/banner-bg.png";
import logo from "@/assets/logo.png";

const Hero = () => {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: `url(${bannerBg})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/50 via-primary/40 to-primary/30" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="flex flex-col items-center text-center space-y-8">
          <img 
            src={logo} 
            alt="L'Atelier des Ducs Nantes" 
            className="w-48 h-48 md:w-64 md:h-64 animate-fade-in drop-shadow-2xl"
          />
          <div className="space-y-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground tracking-tight">
              Bienvenue à L'Atelier des Ducs
            </h1>
            <div className="h-1 w-32 mx-auto bg-gradient-to-r from-transparent via-accent to-transparent" />
            <p className="text-xl md:text-2xl text-primary-foreground/90 font-light leading-relaxed max-w-4xl mx-auto">
              Au cœur du Marché d'intérêt national de Nantes (Rezé), lieu incontournable de la gastronomie locale, la Maison Berjac, véritable référence dans les métiers de bouche, sélectionne et transforme des produits de qualité pour les professionnels depuis plus de 40 ans.
            </p>
          </div>
        </div>
      </div>
      
      {/* Bottom Wave Decoration */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="hsl(var(--background))"/>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
