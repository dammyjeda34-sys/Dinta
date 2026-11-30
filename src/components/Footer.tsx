import React from 'react';
import { DintaLogo } from './DintaLogo';

interface FooterProps {
  onNavigate: (page: 'home' | 'demo' | 'policy') => void;
  onOpenTerms: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenTerms }) => {
  return (
    <footer className="w-full">
      {/* Upper Footer section */}
      <div className="bg-[#e4efff] border-t border-blue-100 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 md:gap-16">
            {/* Left Brand Column */}
            <div className="space-y-4 max-w-sm">
              <div
                onClick={() => {
                  onNavigate('home');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="cursor-pointer inline-block"
              >
                <DintaLogo variant="dark" size="md" />
              </div>
              <p className="text-slate-600 text-sm md:text-base font-normal leading-relaxed">
                Enterprise field operations platform for Africa.
              </p>
            </div>

            {/* Right Links Columns */}
            <div className="flex flex-wrap gap-12 sm:gap-16 md:gap-24">
              {/* Product */}
              <div className="space-y-3">
                <h4 className="text-slate-900 font-bold text-sm tracking-wide">
                  Product
                </h4>
                <ul className="space-y-2 text-xs md:text-sm text-slate-600">
                  <li>
                    <button
                      onClick={() => {
                        onNavigate('demo');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="hover:text-[#0066cc] transition-colors text-left font-medium"
                    >
                      Get Started
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => {
                        onNavigate('demo');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="hover:text-[#0066cc] transition-colors text-left"
                    >
                      Book Tour
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => {
                        onNavigate('home');
                        setTimeout(() => {
                          document.getElementById('sectors-section')?.scrollIntoView({ behavior: 'smooth' });
                        }, 50);
                      }}
                      className="hover:text-[#0066cc] transition-colors text-left"
                    >
                      Sectors
                    </button>
                  </li>
                </ul>
              </div>

              {/* Legal */}
              <div className="space-y-3">
                <h4 className="text-slate-900 font-bold text-sm tracking-wide">
                  Legal
                </h4>
                <ul className="space-y-2 text-xs md:text-sm text-slate-600">
                  <li>
                    <button
                      onClick={() => {
                        onNavigate('policy');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="hover:text-[#0066cc] transition-colors text-left"
                    >
                      Privacy Policy
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={onOpenTerms}
                      className="hover:text-[#0066cc] transition-colors text-left"
                    >
                      Terms &amp; Condition
                    </button>
                  </li>
                  <li>
                    <a
                      href="mailto:info@excitepanacea.com"
                      className="hover:text-[#0066cc] transition-colors text-left block"
                    >
                      Compliance Desk
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Deep Blue Bottom Copyright Bar */}
      <div className="bg-[#005fb8] text-white py-3.5 px-4 text-center text-xs md:text-sm font-medium tracking-wide">
        &copy; Copyright 2026. All Rights Reserved
      </div>
    </footer>
  );
};
