import { useCallback, useState } from 'react';
import { type CategoryId, type ServiceItem } from './data/services';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { OpeningAnimation } from './components/OpeningAnimation';
import { ServiceCatalog } from './components/ServiceCatalog';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { SignatureJourneys } from './components/SignatureJourneys';
import { TripPlannerForm } from './components/TripPlannerForm';
import { WhySolanki } from './components/WhySolanki';

function shouldSkipIntro(): boolean {
  if (typeof window === 'undefined') return true;
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') return true;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return true;
  return false;
}

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => !shouldSkipIntro());
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'all'>('camel-safari');
  const [inspectedService, setInspectedService] = useState<ServiceItem | null>(null);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#1E1A16]">
      <OpeningAnimation visible={showIntro} onComplete={handleIntroComplete} />

      <Navbar />

      <main>
        <Hero ready={!showIntro} onSelectCategory={setActiveCategory} />

        <ServiceCatalog
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onInspectService={setInspectedService}
        />

        <SignatureJourneys />

        <WhySolanki />

        <TripPlannerForm />
      </main>

      <Footer onSelectCategory={setActiveCategory} />

      <ServiceDetailModal
        service={inspectedService}
        onClose={() => setInspectedService(null)}
      />
    </div>
  );
}
