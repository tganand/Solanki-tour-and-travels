import { useCallback, useEffect, useState } from 'react';
import { CATEGORIES, type CategoryId, type ServiceItem } from './data/services';
import { toggleTripItem } from './utils/booking';
import { CategoryPage } from './components/CategoryPage';
import { CategoryPortalSection } from './components/CategoryPortalSection';
import { DesertGalleryShowcase } from './components/DesertGalleryShowcase';
import { Footer } from './components/Footer';
import { GoldenCityItinerary } from './components/GoldenCityItinerary';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { OpeningAnimation } from './components/OpeningAnimation';
import { PhotoLightbox, type LightboxState } from './components/PhotoLightbox';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { SignatureJourneys } from './components/SignatureJourneys';
import { TripPlannerForm } from './components/TripPlannerForm';
import { WhySolanki } from './components/WhySolanki';

const VALID_CATEGORY_IDS = new Set<string>(CATEGORIES.map((c) => c.id));

function parseCategoryFromHash(): CategoryId | null {
  if (typeof window === 'undefined') return null;
  const match = window.location.hash.match(/^#category\/([a-z-]+)$/);
  if (match && VALID_CATEGORY_IDS.has(match[1])) {
    return match[1] as CategoryId;
  }
  return null;
}

function shouldSkipIntro(): boolean {
  if (typeof window === 'undefined') return true;
  if (parseCategoryFromHash() !== null) return true;
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') return true;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return true;
  return false;
}

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => !shouldSkipIntro());
  const [activeCategoryPage, setActiveCategoryPage] = useState<CategoryId | null>(() =>
    parseCategoryFromHash()
  );
  const [inspectedService, setInspectedService] = useState<ServiceItem | null>(null);
  const [selectedTripItems, setSelectedTripItems] = useState<string[]>([]);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseCategoryFromHash();
      setActiveCategoryPage(parsed);
      if (parsed) {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleOpenCategory = useCallback((categoryId: CategoryId) => {
    setActiveCategoryPage(categoryId);
    const nextHash = `#category/${categoryId}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', `${window.location.pathname}${window.location.search}${nextHash}`);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleNavigateHome = useCallback((scrollToSectionId?: string) => {
    setActiveCategoryPage(null);
    const targetHash = scrollToSectionId ? `#${scrollToSectionId}` : '';
    window.history.pushState(null, '', `${window.location.pathname}${window.location.search}${targetHash}`);

    if (scrollToSectionId) {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          const el = document.getElementById(scrollToSectionId);
          el?.scrollIntoView({ behavior: 'smooth' });
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleToggleTripItem = useCallback((title: string) => {
    setSelectedTripItems((prev) => toggleTripItem(prev, title));
  }, []);

  const handleRemoveTripItem = useCallback((title: string) => {
    setSelectedTripItems((prev) => prev.filter((item) => item !== title));
  }, []);

  const handleClearTripItems = useCallback(() => {
    setSelectedTripItems([]);
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#1E1A16]">
      <OpeningAnimation visible={showIntro} onComplete={handleIntroComplete} />

      <Navbar onNavigateHome={handleNavigateHome} />

      <main>
        {activeCategoryPage ? (
          <CategoryPage
            key={activeCategoryPage}
            categoryId={activeCategoryPage}
            onSelectCategory={handleOpenCategory}
            onBackHome={handleNavigateHome}
            onInspectService={setInspectedService}
            selectedTripItems={selectedTripItems}
            onToggleTripItem={handleToggleTripItem}
            onOpenLightbox={setLightbox}
          />
        ) : (
          <>
            <Hero ready={!showIntro} onOpenCategory={handleOpenCategory} />

            <CategoryPortalSection
              onOpenCategory={handleOpenCategory}
              selectedTripCount={selectedTripItems.length}
            />

            <GoldenCityItinerary onOpenCategory={handleOpenCategory} />

            <SignatureJourneys
              selectedTripItems={selectedTripItems}
              onToggleTripItem={handleToggleTripItem}
            />

            <DesertGalleryShowcase
              onOpenCategory={handleOpenCategory}
              onOpenLightbox={setLightbox}
            />

            <WhySolanki />

            <TripPlannerForm
              selectedTripItems={selectedTripItems}
              onRemoveTripItem={handleRemoveTripItem}
              onClearTripItems={handleClearTripItems}
            />
          </>
        )}
      </main>

      <Footer
        onOpenCategory={handleOpenCategory}
        onNavigateHome={handleNavigateHome}
      />

      <ServiceDetailModal
        service={inspectedService}
        isIncluded={inspectedService ? selectedTripItems.includes(inspectedService.title) : false}
        onToggleTripItem={handleToggleTripItem}
        onClose={() => setInspectedService(null)}
      />

      <PhotoLightbox
        lightbox={lightbox}
        onClose={() => setLightbox(null)}
        onChangeIndex={(nextIndex) =>
          setLightbox((prev) => (prev ? { ...prev, index: nextIndex } : null))
        }
      />
    </div>
  );
}
