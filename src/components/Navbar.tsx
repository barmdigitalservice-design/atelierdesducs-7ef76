import { Link } from "react-router-dom";
import { useState } from "react";
import logo from "@/assets/logo.png";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const currentPath = window.location.pathname;
    
    if (currentPath !== '/') {
      // Si on n'est pas sur la page d'accueil, on navigue vers l'accueil puis on scroll
      window.location.href = '/#contact';
    } else {
      // Si on est déjà sur la page d'accueil, on scroll directement
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className="bg-primary/95 backdrop-blur-sm sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-4 hover:opacity-80 transition-opacity">
            <img src={logo} alt="L'Atelier des Ducs" className="w-16 h-16" />
            <span className="text-2xl font-bold text-primary-foreground">L'Atelier des Ducs</span>
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="text-primary-foreground hover:text-accent transition-colors font-medium">
              Accueil
            </Link>
            <Link to="/produits" className="text-primary-foreground hover:text-accent transition-colors font-medium">
              Nos Produits
            </Link>
            <Link to="/#contact" onClick={scrollToContact} className="text-primary-foreground hover:text-accent transition-colors font-medium">
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-primary-foreground p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 py-4 space-y-4 border-t border-primary-foreground/20">
            <Link 
              to="/" 
              className="block text-primary-foreground hover:text-accent transition-colors font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Accueil
            </Link>
            <Link 
              to="/produits" 
              className="block text-primary-foreground hover:text-accent transition-colors font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Nos Produits
            </Link>
            <Link 
              to="/#contact" 
              onClick={(e) => {
                scrollToContact(e);
                setMobileMenuOpen(false);
              }}
              className="block text-primary-foreground hover:text-accent transition-colors font-medium"
            >
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;