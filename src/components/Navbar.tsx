import React, { useState } from 'react';
import { DintaLogo } from './DintaLogo';
import { Menu, X, ArrowLeft, ShieldCheck, CalendarCheck, Home } from 'lucide-react';

interface NavbarProps {
  currentPage: 'home' | 'demo' | 'policy';
  onNavigate: (page: 'home' | 'demo' | 'policy') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isDarkNavbar = currentPage === 'demo' || currentPage === 'policy';

  const handleNav = (page: 'home' | 'demo' | 'policy') => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`w-full transition-colors duration-200 z-40 sticky top-0 ${
        isDarkNavbar
          ? 'bg-[#022956] text-white shadow-md'
          : 'bg-white text-slate-800 border-b border-slate-100 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div
            onClick={() => handleNav('home')}
            className="cursor-pointer flex items-center group py-2"
          >
            <DintaLogo
              variant={isDarkNavbar ? 'white' : 'dark'}
              size="md"
            />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => handleNav('home')}
              className={`text-sm font-semibold tracking-wide transition-colors ${
                currentPage === 'home'
                  ? isDarkNavbar
                    ? 'text-white border-b-2 border-white pb-1'
                    : 'text-[#0066cc] border-b-2 border-[#0066cc] pb-1'
                  : isDarkNavbar
                  ? 'text-blue-100 hover:text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Home
            </button>

            <button
              onClick={() => {
                const el = document.getElementById('sectors-section');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  handleNav('home');
                  setTimeout(() => {
                    document.getElementById('sectors-section')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }
              }}
              className={`text-sm font-medium transition-colors ${
                isDarkNavbar
                  ? 'text-blue-100 hover:text-white'
                  : 'text-slate-600 hover:text-[#0066cc]'
              }`}
            >
              Sectors
            </button>

            <button
              onClick={() => {
                const el = document.getElementById('rtm-platform');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  handleNav('home');
                  setTimeout(() => {
                    document.getElementById('rtm-platform')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }
              }}
              className={`text-sm font-medium transition-colors ${
                isDarkNavbar
                  ? 'text-blue-100 hover:text-white'
                  : 'text-slate-600 hover:text-[#0066cc]'
              }`}
            >
              RTM Platform
            </button>

            <button
              onClick={() => handleNav('policy')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'policy'
                  ? isDarkNavbar
                    ? 'text-white border-b-2 border-white pb-1 font-semibold'
                    : 'text-[#0066cc] border-b-2 border-[#0066cc] pb-1'
                  : isDarkNavbar
                  ? 'text-blue-100 hover:text-white'
                  : 'text-slate-600 hover:text-[#0066cc]'
              }`}
            >
              Privacy Policy
            </button>

            {/* CTA Book Demo Button */}
            {currentPage === 'demo' ? (
              <button
                onClick={() => handleNav('home')}
                className="flex items-center gap-2 bg-white text-[#022956] font-semibold text-sm px-6 py-2.5 rounded-lg shadow-sm hover:bg-slate-100 transition-all active:scale-95"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </button>
            ) : isDarkNavbar ? (
              <button
                onClick={() => handleNav('demo')}
                className="bg-white text-[#022956] font-semibold text-sm px-6 py-2.5 rounded-lg shadow-sm hover:bg-slate-100 transition-all active:scale-95"
              >
                Book Demo
              </button>
            ) : (
              <button
                onClick={() => handleNav('demo')}
                className="bg-[#0066cc] text-white font-medium text-sm px-6 py-2.5 rounded-lg shadow-sm hover:bg-[#0055aa] transition-all active:scale-95 hover:shadow-md"
              >
                Book Demo
              </button>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-3">
            <button
              onClick={() => handleNav(currentPage === 'demo' ? 'home' : 'demo')}
              className={`text-xs font-semibold px-3 py-1.5 rounded-md ${
                isDarkNavbar
                  ? 'bg-white text-[#022956]'
                  : 'bg-[#0066cc] text-white'
              }`}
            >
              {currentPage === 'demo' ? 'Home' : 'Book Demo'}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg ${
                isDarkNavbar
                  ? 'text-white hover:bg-blue-900/50'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden px-4 pt-2 pb-6 space-y-3 border-t ${
            isDarkNavbar
              ? 'bg-[#022956] border-blue-800 text-white'
              : 'bg-white border-slate-100 text-slate-800'
          }`}
        >
          <button
            onClick={() => handleNav('home')}
            className="flex items-center w-full px-3 py-2.5 rounded-lg text-base font-medium hover:bg-blue-500/10"
          >
            <Home className="w-5 h-5 mr-3 text-blue-400" />
            Home Page
          </button>
          <button
            onClick={() => handleNav('demo')}
            className="flex items-center w-full px-3 py-2.5 rounded-lg text-base font-medium hover:bg-blue-500/10"
          >
            <CalendarCheck className="w-5 h-5 mr-3 text-blue-400" />
            Book 30-Min Demo Tour
          </button>
          <button
            onClick={() => handleNav('policy')}
            className="flex items-center w-full px-3 py-2.5 rounded-lg text-base font-medium hover:bg-blue-500/10"
          >
            <ShieldCheck className="w-5 h-5 mr-3 text-blue-400" />
            Privacy Policy
          </button>
        </div>
      )}
    </header>
  );
};
