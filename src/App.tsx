import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { OpeningArchive } from './components/OpeningArchive';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PhilosophySection } from './components/PhilosophySection';
import { JourneySection } from './components/JourneySection';
import { CommitteeSection } from './components/CommitteeSection';
import { BehindCurtainSection } from './components/BehindCurtainSection';
import { PerformanceSection } from './components/PerformanceSection';
import { GalleryArchiveSection } from './components/GalleryArchiveSection';
import { SponsorshipSection } from './components/SponsorshipSection';
import { Footer } from './components/Footer';
import { TicketModal } from './components/TicketModal';
import { TrailerModal } from './components/TrailerModal';
import { AudioPlayer } from './components/AudioPlayer';
import type { ShowCategoryData } from './types';

const SECTION_IDS = [
  'hero',
  'philosophy',
  'journey',
  'people',
  'curtain',
  'performance',
  'gallery',
  'sponsorship',
  'closing',
];

export function App() {
  const [showOpening, setShowOpening] = useState<boolean>(
    () => !sessionStorage.getItem('da5102-archive-opened')
  );
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isSponsorshipModalOpen, setIsSponsorshipModalOpen] = useState<boolean>(false);
  const [activeShow, setActiveShow] = useState<ShowCategoryData | null>(null);

  const handleEnterArchive = () => {
    sessionStorage.setItem('da5102-archive-opened', '1');
    setShowOpening(false);
  };

  const handleReplayOpening = () => {
    sessionStorage.removeItem('da5102-archive-opened');
    setShowOpening(true);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(SECTION_IDS[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#EDE8E2] text-[#053765] font-alverata relative">
        {/* SECTION 01 — THE OPENING / FIRST PAGE */}
        {showOpening && <OpeningArchive onEnter={handleEnterArchive} />}

        {/* GLOBAL ARCHIVE NAVIGATION */}
        <Header
          activeSection={activeSection}
          onOpenSponsorshipModal={() => setIsSponsorshipModalOpen(true)}
          onNavigate={handleNavigate}
        />

        {/* MAIN ARCHIVE FLOW (SECTIONS 02 – 09) */}
        <main>
          <HeroSection
            onOpenSponsorshipModal={() => setIsSponsorshipModalOpen(true)}
            onNavigate={handleNavigate}
          />
          <PhilosophySection />
          <JourneySection />
          <CommitteeSection onNavigate={handleNavigate} />
          <BehindCurtainSection />
          <PerformanceSection onOpenShowDetail={(show) => setActiveShow(show)} />
          <GalleryArchiveSection />
          <SponsorshipSection onOpenSponsorshipModal={() => setIsSponsorshipModalOpen(true)} />
        </main>

        {/* SECTION 10 — CLOSING / THE STORY CONTINUES */}
        <Footer
          onOpenSponsorshipModal={() => setIsSponsorshipModalOpen(true)}
          onNavigate={handleNavigate}
          onReplayOpening={handleReplayOpening}
        />

        {/* MODALS & OPTIONAL AUDIO */}
        <TicketModal
          isOpen={isSponsorshipModalOpen}
          onClose={() => setIsSponsorshipModalOpen(false)}
        />
        <TrailerModal
          show={activeShow}
          onClose={() => setActiveShow(null)}
        />
        <AudioPlayer />
      </div>
    </MotionConfig>
  );
}

export default App;
