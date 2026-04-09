import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import FounderSection from "@/components/FounderSection";
import ObjectivesSection from "@/components/ObjectivesSection";
import FocusAreasSection from "@/components/FocusAreasSection";
import DonateSection from "@/components/DonateSection";
import { ContactSection, Footer } from "@/components/ContactFooter";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <FounderSection />
      <ObjectivesSection />
      <FocusAreasSection />
      <DonateSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
