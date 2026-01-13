import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ValuePropsSection } from "@/components/sections/ValuePropsSection";
import { AudiencesSection } from "@/components/sections/AudiencesSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { SustainabilitySection } from "@/components/sections/SustainabilitySection";
import { TrustSection } from "@/components/sections/TrustSection";
import { CareersCtaSection } from "@/components/sections/CareersCtaSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ValuePropsSection />
        <AudiencesSection />
        <CapabilitiesSection />
        <SustainabilitySection />
        <TrustSection />
        <CareersCtaSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
