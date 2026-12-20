/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import AboutSection from './components/AboutSection';
import CertificatesSection from './components/CertificatesSection';
import ContactSection from './components/ContactSection';
import CursorGlow from './components/CursorGlow';
import CustomizeDrawer from './components/CustomizeDrawer';
import EducationSection from './components/EducationSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import SkillsSection from './components/SkillsSection';
import { defaultPortfolioData, type PortfolioData } from './data/portfolioData';

const STORAGE_KEY = 'btech_cse_portfolio_data_v1';

export default function App() {
  const [data, setData] = useState<PortfolioData>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<PortfolioData>;
        const savedPersonal = parsed.personal;
        const normalizedName =
          !savedPersonal?.name ||
          savedPersonal.name === '[YOUR NAME]' ||
          savedPersonal.name.toLowerCase() === 'khushboo kumari'
            ? defaultPortfolioData.personal.name
            : savedPersonal.name;
        const normalizedBrand =
          !savedPersonal?.shortBrand ||
          savedPersonal.shortBrand === '[YOUR NAME]' ||
          savedPersonal.shortBrand.toLowerCase() === 'khushboo kumari'
            ? defaultPortfolioData.personal.shortBrand
            : savedPersonal.shortBrand;

        return {
          ...defaultPortfolioData,
          ...parsed,
          personal: {
            ...defaultPortfolioData.personal,
            ...savedPersonal,
            name: normalizedName,
            shortBrand: normalizedBrand,
          },
          about: parsed.about
            ? {
                ...defaultPortfolioData.about,
                ...parsed.about,
                focusAreas: (parsed.about.focusAreas ?? defaultPortfolioData.about.focusAreas).filter(
                  (item) => item.label !== 'Availability'
                ),
              }
            : defaultPortfolioData.about,
          certificates: parsed.certificates ?? defaultPortfolioData.certificates,
        };
      }
    } catch {
      // Fallback to default data if storage is unavailable
    }
    return defaultPortfolioData;
  });

  const [toast, setToast] = useState<string | null>(null);
  const [customizeOpen, setCustomizeOpen] = useState(false);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleUpdateData = (updated: PortfolioData) => {
    setData(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      showToast('Storage full — use a smaller image/PDF or paste a certificate web link instead.');
    }
  };

  const handleResetData = () => {
    setData(defaultPortfolioData);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    showToast('Portfolio restored to default placeholders.');
  };

  return (
    <div className="relative min-h-screen bg-[#06080F] text-[#F1F5F9] overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-blue-600 focus:text-white focus:text-sm"
      >
        Skip to main content
      </a>

      <CursorGlow />
      <Navbar brandName={data.personal.shortBrand} />

      <main id="main-content" className="relative z-10">
        <HeroSection personal={data.personal} onNotify={showToast} />
        <AboutSection about={data.about} />
        <SkillsSection skills={data.skills} />
        <EducationSection education={data.education} />
        <CertificatesSection
          certificates={data.certificates}
          onChangeCertificates={(updated) =>
            handleUpdateData({ ...data, certificates: updated })
          }
          onNotify={showToast}
        />
        <ContactSection
          personal={data.personal}
          contact={data.contact}
          onNotify={showToast}
        />
      </main>

      <Footer
        personal={data.personal}
        onOpenCustomize={() => setCustomizeOpen(true)}
      />

      <ScrollToTop />

      <CustomizeDrawer
        open={customizeOpen}
        data={data}
        onChange={handleUpdateData}
        onReset={handleResetData}
        onClose={() => setCustomizeOpen(false)}
        onNotify={showToast}
      />

      {/* Non-intrusive Action Notification Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-md w-[calc(100%-2rem)] px-4 py-3 rounded-xl glass-surface border border-blue-400/35 text-xs sm:text-sm text-slate-100 shadow-2xl text-center"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
