import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

const Navbar = () => {
  return (
    <nav className="bg-primary/95 backdrop-blur-sm sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-4 hover:opacity-80 transition-opacity">
            <img src={logo} alt="L'Atelier des Ducs" className="w-16 h-16" />
            <span className="text-2xl font-bold text-primary-foreground">L'Atelier des Ducs</span>
          </Link>
          <div className="hidden md:flex space-x-8">
            <Link 
              to="/" 
              className="text-primary-foreground hover:text-accent transition-colors font-medium"
            >
              Accueil
            </Link>
            <Link 
              to="/produits" 
              className="text-primary-foreground hover:text-accent transition-colors font-medium"
            >
              Nos Produits
            </Link>
            <a 
              href="#contact" 
              className="text-primary-foreground hover:text-accent transition-colors font-medium"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
