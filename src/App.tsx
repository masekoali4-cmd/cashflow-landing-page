import { useEffect, useState } from 'react';
import { AnalyticsDevDrawer } from './components/AnalyticsDevDrawer';
import { AuthorSection } from './components/AuthorSection';
import { CheckoutSection } from './components/CheckoutSection';
import { Footer } from './components/Footer';
import { FreeSampleSection } from './components/FreeSampleSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProblemSection } from './components/ProblemSection';
import { SamplePreviewModal } from './components/SamplePreviewModal';
import { SolutionSection } from './components/SolutionSection';
import { trackVisit } from './services/analytics';

export function App() {
  const [sampleModalOpen, setSampleModalOpen] = useState(false);

  useEffect(() => {
    void trackVisit();
  }, []);

  return (
    <div className="min-h-screen bg-stone-50 text-slate-900">
      <Navbar />

      <main>
        <HeroSection onOpenSampleModal={() => setSampleModalOpen(true)} />
        <ProblemSection />
        <SolutionSection />
        <FreeSampleSection onOpenSampleModal={() => setSampleModalOpen(true)} />
        <CheckoutSection />
        <AuthorSection />
      </main>

      <Footer />

      <SamplePreviewModal
        isOpen={sampleModalOpen}
        onClose={() => setSampleModalOpen(false)}
      />

      <AnalyticsDevDrawer />
    </div>
  );
}

export default App;
