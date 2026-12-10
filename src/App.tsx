import React, { useState } from 'react';
import { Course } from './types';
import { Navbar } from './components/Navbar';
import { MarqueeTicker } from './components/MarqueeTicker';
import { Hero } from './components/Hero';
import { ContextSection } from './components/ContextSection';
import { CourseCatalog } from './components/CourseCatalog';
import { ComboOffer } from './components/ComboOffer';
import { RankingCalculator } from './components/RankingCalculator';
import { Instructor } from './components/Instructor';
import { TestimonialsMarquee } from './components/TestimonialsMarquee';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { CheckoutModal } from './components/CheckoutModal';
import { SyllabusModal } from './components/SyllabusModal';
import { VideoModal } from './components/VideoModal';
import { AuthModal } from './components/AuthModal';
import { BodyLanguageBanner } from './components/BodyLanguageBanner';

export default function App() {
  const [checkoutItem, setCheckoutItem] = useState<Course | 'combo' | null>(null);
  const [syllabusCourse, setSyllabusCourse] = useState<Course | null>(null);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCloseCheckout = async () => {
    // Asynchronous function to close checkout modal and scroll to "Quem conduz a Academy" (#sobre)
    await new Promise((resolve) => setTimeout(resolve, 50));
    setCheckoutItem(null);
    setTimeout(() => {
      const el = document.getElementById('sobre');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-black text-white font-['Libre_Caslon_Text',serif] selection:bg-purple-600 selection:text-white">
      {/* Sticky Header Container (Ticker + Navbar fixed together) */}
      <div className="sticky top-0 z-50 w-full shadow-2xl">
        <MarqueeTicker />
        <Navbar
          onOpenAuth={() => setAuthModalOpen(true)}
          onNavigate={handleNavigate}
        />
      </div>

      {/* Main Content Sections */}
      <main>
        <Hero
          onOpenVideo={() => setVideoModalOpen(true)}
          onExplore={() => handleNavigate('cursos')}
        />

        <ContextSection />

        <CourseCatalog
          onSelectCourse={(course) => setSyllabusCourse(course)}
          onBuyCourse={(course) => setCheckoutItem(course)}
        />

        <BodyLanguageBanner />

        <div id="combo">
          <ComboOffer
            onBuyCombo={() => setCheckoutItem('combo')}
          />
        </div>

        <div id="ranking">
          <RankingCalculator />
        </div>

        <div id="sobre">
          <Instructor />
        </div>

        <div id="depoimentos">
          <TestimonialsMarquee />
        </div>

        <div id="faq">
          <FAQ />
        </div>

        <FinalCTA
          onAction={() => setCheckoutItem('combo')}
        />
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenAuth={() => setAuthModalOpen(true)}
      />

      {/* Interactive Modals */}
      {checkoutItem && (
        <CheckoutModal
          item={checkoutItem}
          onClose={handleCloseCheckout}
        />
      )}

      {syllabusCourse && (
        <SyllabusModal
          course={syllabusCourse}
          onClose={() => setSyllabusCourse(null)}
          onBuy={(c) => setCheckoutItem(c)}
        />
      )}

      {videoModalOpen && (
        <VideoModal
          onClose={() => setVideoModalOpen(false)}
          onOpenCombo={() => setCheckoutItem('combo')}
        />
      )}

      {authModalOpen && (
        <AuthModal
          onClose={() => setAuthModalOpen(false)}
        />
      )}
    </div>
  );
}
