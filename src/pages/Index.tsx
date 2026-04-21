import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import FounderSection from "@/components/FounderSection";
import ObjectivesSection from "@/components/ObjectivesSection";
import GoalsSection from "@/components/GoalsSection";
import FocusAreasSection from "@/components/FocusAreasSection";
import GallerySection from "@/components/GallerySection";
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
      <GoalsSection />
      <FocusAreasSection />
      <GallerySection />
      <DonateSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
