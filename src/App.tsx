import { AccessSection } from '@/components/AccessSection';
import { FeaturesSection } from '@/components/FeaturesSection';
import { FooterSection } from '@/components/FooterSection';
import { FaqSection } from '@/components/FaqSection';
import { HeroSection } from '@/components/HeroSection';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { MetaSection } from '@/components/MetaSection';
import { PricingSection } from '@/components/PricingSection';
import { SiteHeader } from '@/components/SiteHeader';

export default function App() {
  return (
    <div className="app-shell" id="top">
      <a className="skip-link" href="#main-content">
        Ga naar inhoud
      </a>

      <SiteHeader />

      <main id="main-content">
        <HeroSection />
        <HowItWorksSection />
        <FeaturesSection />
        <PricingSection />
        <AccessSection />
        <FaqSection />
        <MetaSection />
      </main>

      <FooterSection />
    </div>
  );
}

