/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { DemoPage } from './pages/DemoPage';
import { PolicyPage } from './pages/PolicyPage';
import { TermsModal } from './components/TermsModal';
import { PageSwitcher } from './components/PageSwitcher';

export type AppPage = 'home' | 'demo' | 'policy';

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash === 'demo' || hash === 'tour') return 'demo';
    if (hash === 'policy' || hash === 'privacy') return 'policy';
    return 'home';
  });

  const [isTermsOpen, setIsTermsOpen] = useState(false);

  // Sync state with URL hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'demo' || hash === 'tour') {
        setCurrentPage('demo');
      } else if (hash === 'policy' || hash === 'privacy') {
        setCurrentPage('policy');
      } else {
        setCurrentPage('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: AppPage) => {
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 antialiased selection:bg-blue-100 selection:text-blue-900">
      {/* Top Main Navigation */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'demo' && <DemoPage />}
        {currentPage === 'policy' && <PolicyPage />}
      </main>

      {/* Footer across all 3 pages */}
      <Footer
        onNavigate={handleNavigate}
        onOpenTerms={() => setIsTermsOpen(true)}
      />

      {/* Terms & Conditions Modal */}
      <TermsModal
        isOpen={isTermsOpen}
        onClose={() => setIsTermsOpen(false)}
      />

      {/* Quick Prototype Page Switcher in bottom right */}
      <PageSwitcher
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
