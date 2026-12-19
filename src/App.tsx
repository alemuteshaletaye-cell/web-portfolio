import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import { type ProjectItem } from './data/portfolio';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { Footer } from './components/Footer';
import { ProjectPreviewModal } from './components/ProjectPreviewModal';
import { ContactModal } from './components/ContactModal';
import { LeadRadarModal } from './components/LeadRadarModal';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { BusinessCardQRModal } from './components/BusinessCardQRModal';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactTab, setContactTab] = useState<'contact' | 'pricing'>('contact');
  const [prefillProject, setPrefillProject] = useState<string | null>(null);
  const [leadRadarOpen, setLeadRadarOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);

  const openContact = (projectTitle?: string) => {
    setContactTab('contact');
    setPrefillProject(projectTitle || null);
    setContactOpen(true);
  };

  const openPricing = () => {
    setContactTab('pricing');
    setPrefillProject(null);
    setContactOpen(true);
  };

  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <main
          className="min-h-screen w-full bg-[#0C0C0C] text-[#D7E2EA]"
          style={{ overflowX: 'clip' }}
        >
          <ScrollProgressBar />
          <HeroSection
            onOpenContact={() => openContact()}
            onOpenPricing={openPricing}
          />

          <MarqueeSection />

          <AboutSection onOpenContact={() => openContact()} />

          <ServicesSection onOpenPricing={openPricing} />

          <ProjectsSection onSelectProject={setSelectedProject} />

          <Footer
            onOpenLeadRadar={() => setLeadRadarOpen(true)}
            onOpenContact={() => openContact()}
            onOpenPricing={openPricing}
            onOpenQR={() => setQrOpen(true)}
          />

          <ProjectPreviewModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onStartSimilar={(title) => {
              setSelectedProject(null);
              openContact(title);
            }}
          />

          <ContactModal
            isOpen={contactOpen}
            initialTab={contactTab}
            prefillProject={prefillProject}
            onClose={() => setContactOpen(false)}
            onOpenLeadRadar={() => setLeadRadarOpen(true)}
          />

          <LeadRadarModal
            isOpen={leadRadarOpen}
            onClose={() => setLeadRadarOpen(false)}
          />

          <BusinessCardQRModal
            isOpen={qrOpen}
            onClose={() => setQrOpen(false)}
          />
        </main>
      </MotionConfig>
    </LanguageProvider>
  );
}
