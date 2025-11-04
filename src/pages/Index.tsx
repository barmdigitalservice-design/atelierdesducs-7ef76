import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Welcome from "@/components/Welcome";
import StoreLocator from "@/components/StoreLocator";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Welcome />
      <StoreLocator />
      <ContactForm />
      <Footer />
    </div>
  );
};

export default Index;
