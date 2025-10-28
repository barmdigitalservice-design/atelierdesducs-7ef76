import Hero from "@/components/Hero";
import Welcome from "@/components/Welcome";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <Welcome />
      <ContactForm />
      <Footer />
    </div>
  );
};

export default Index;
