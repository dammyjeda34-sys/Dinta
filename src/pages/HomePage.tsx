import React, { useState } from 'react';
import { DintaLogo } from '../components/DintaLogo';
import { ArrowRight, CheckCircle2, ChevronRight, Sparkles, Building2, ShoppingBag, Landmark, Paintbrush, X } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: 'home' | 'demo' | 'policy') => void;
}

interface SectorDetail {
  id: string;
  badge: string;
  image: string;
  description: string;
  highlights: string[];
  metrics: string;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [selectedSector, setSelectedSector] = useState<SectorDetail | null>(null);

  const sectors: SectorDetail[] = [
    {
      id: 'banking',
      badge: 'Banking & fintech',
      image: '/images/sector_banking.jpg',
      description:
        'Account-opening drives, agent onboarding and POS deployment, tracked by branch and agent',
      highlights: [
        'Live POS terminal distribution telemetry and merchant geofencing',
        'Tier-1/Tier-2 KYC onboarding audit trail with fraud prevention',
        'Agent commission tracking and regional performance leaderboards',
      ],
      metrics: '3.4x Faster Merchant Activation',
    },
    {
      id: 'fmcg',
      badge: 'FMCG & retail',
      image: '/images/sector_fmcg.jpg',
      description:
        "Sampling, shelf audits and trade promotions across every outlet tier, with promo lists in each agent's app.",
      highlights: [
        'Share-of-shelf (SOS) photo capture with automatic sku recognition',
        'Direct store delivery (DSD) order booking with distributor auto-dispatch',
        'Out-of-stock (OOS) alerts and trade price compliance monitoring',
      ],
      metrics: '88% Reduction in Stock-Outs',
    },
    {
      id: 'realestate',
      badge: 'Real estate',
      image: '/images/sector_realestate.jpg',
      description:
        'Site open days, lead capture and sales team tracking for each development.',
      highlights: [
        'Geo-verified on-site visitor check-in and instantaneous CRM sync',
        'Sales executive perimeter route tracking during site visits',
        'Dynamic unit availability and installment plan quoting on mobile',
      ],
      metrics: '42% Higher Site Visit Conversion',
    },
    {
      id: 'cement',
      badge: 'Cement & paints',
      image: '/images/sector_cement.jpg',
      description:
        'Dealer and retailer drives, contractor and painter programmes, merchandising checks.',
      highlights: [
        'Contractor loyalty QR voucher scanning and instant airtime rewards',
        'Bulk distributor depot inventory audit and bag replenishment',
        'Hardware store branding and color tinting machine uptime checks',
      ],
      metrics: '99.2% Verified Contractor Reach',
    },
  ];

  const rtmPillars = [
    {
      title: 'Robust Distributor Management System to Boost Secondary Sales',
      detail:
        'Connect Tier-1 national distributors down to sub-wholesalers with automated replenishment, credit terms, and real-time inventory visibility.',
    },
    {
      title: 'Access Secondary Sales Data without Change Management',
      detail:
        'Zero disruption to existing legacy accounting setups. Ingest orders, van sales, and retail invoices effortlessly across any distributor ERP.',
    },
    {
      title: 'Multi-Company Distributor Management System for all Distributors',
      detail:
        'Empower multi-principal distributors to manage multiple FMCG brands within one secure, partition-isolated console.',
    },
    {
      title: 'AI-Powered Analytics for Smarter Sales Decisions & Business Insights',
      detail:
        'Predictive demand forecasting, heatmaps of high-margin retail zones, and automated route recommendations for field sales reps.',
    },
  ];

  return (
    <div className="w-full bg-white selection:bg-blue-100 selection:text-blue-900">
      {/* ========================================================
          1. HERO SECTION (Command Center)
          ======================================================== */}
      <section className="relative w-full bg-[#031527] text-white overflow-hidden">
        {/* Large screen layout using the original backdrop */}
        <div className="relative min-h-[580px] sm:min-h-[640px] lg:min-h-[720px] flex items-center">
          {/* Hero background image */}
          <div className="absolute inset-0">
            <img
              src="/images/hero_bg.jpg?v=field-ground"
              alt="Aerial view of African commercial field operations and urban distribution"
              className="w-full h-full object-cover object-center"
            />
            {/* Dark gradient overlay ensuring pristine contrast for text while showcasing the field environment */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#031527] via-[#031527]/85 to-[#031527]/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#031527] via-transparent to-[#031527]/40 lg:hidden" />
          </div>

          {/* Interactive content layer */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              {/* Left Content Column */}
              <div className="lg:col-span-7 space-y-6 sm:space-y-8">
                <h1 className="text-[28px] sm:text-4xl md:text-[44px] lg:text-[46px] xl:text-[54px] font-extrabold tracking-tight text-white leading-[1.12]">
                  <span className="block whitespace-nowrap">One Command Center</span>
                  <span className="block whitespace-nowrap">For Every Campaign</span>
                </h1>

                <p className="text-base sm:text-lg lg:text-xl text-slate-100/95 font-normal leading-relaxed max-w-xl">
                  Plan activations, run enumerations and collect consumer surveys from one command center. Every visit is verified and reported live.
                </p>

                <div className="pt-1">
                  <button
                    onClick={() => {
                      onNavigate('demo');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2.5 bg-[#0066cc] hover:bg-[#0055aa] text-white font-semibold text-lg px-8 py-4 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-200 active:scale-95 group cursor-pointer"
                  >
                    <span>Take a Product Tour</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
                  </button>
                </div>

                {/* Verified Trust Badges */}
                <div className="pt-2 flex flex-wrap items-center gap-3.5 text-xs sm:text-sm text-slate-200 font-medium">
                  <div className="flex items-center gap-2 bg-black/50 backdrop-blur-xs px-3.5 py-1.5 rounded-full border border-white/15">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Live Agent Telemetry</span>
                  </div>
                  <div className="flex items-center gap-2 bg-black/50 backdrop-blur-xs px-3.5 py-1.5 rounded-full border border-white/15">
                    <CheckCircle2 className="w-4 h-4 text-blue-400" />
                    <span>100% Geo-Fenced Proof-of-Visit</span>
                  </div>
                </div>
              </div>

              {/* Right Device Mockup Column */}
              <div className="lg:col-span-5 flex items-center justify-center lg:justify-end mt-6 lg:mt-0">
                <div className="relative w-full max-w-lg lg:max-w-none lg:scale-110 xl:scale-115 lg:translate-x-3 transition-all duration-300">
                  {/* Layered atmospheric stage lighting */}
                  <div className="absolute -top-10 -right-6 w-72 h-72 bg-blue-500/25 rounded-full blur-3xl -z-10 pointer-events-none" />
                  <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-cyan-500/15 rounded-full blur-3xl -z-10 pointer-events-none" />
                  
                  {/* Perspective floor shadow & glow grounding the devices */}
                  <div className="absolute -bottom-6 inset-x-8 h-14 bg-gradient-to-t from-blue-500/20 via-[#031527]/60 to-transparent rounded-full blur-xl -z-10 pointer-events-none" />
                  <div className="absolute -bottom-4 inset-x-14 h-8 bg-black/70 rounded-full blur-lg -z-10 pointer-events-none" />

                  {/* Floating Telemetry Badge: Live Status */}
                  <div className="absolute -top-4 -right-2 sm:-right-4 bg-[#021f3f]/90 backdrop-blur-md border border-white/20 px-3.5 py-2 rounded-xl shadow-2xl flex items-center gap-2.5 text-white z-20 transition-transform duration-300 hover:scale-105">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                    <div>
                      <p className="text-[10px] text-slate-300 font-medium leading-none uppercase tracking-wider">Live Ground Sync</p>
                      <p className="text-xs font-bold text-white mt-0.5">1,420 Active Agents</p>
                    </div>
                  </div>

                  {/* Floating Telemetry Badge: Geo-Verification */}
                  <div className="absolute -bottom-3 -left-2 sm:-left-4 bg-[#021f3f]/90 backdrop-blur-md border border-white/20 px-3.5 py-2 rounded-xl shadow-2xl flex items-center gap-2.5 text-white z-20 transition-transform duration-300 hover:scale-105">
                    <div className="w-7 h-7 rounded-lg bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-300">
                      <CheckCircle2 className="w-4 h-4 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-300 font-medium leading-none uppercase tracking-wider">Telemetry Proof</p>
                      <p className="text-xs font-bold text-emerald-400 mt-0.5">99.8% Geo-Fenced</p>
                    </div>
                  </div>

                  {/* Multi-Device Mockup Image */}
                  <img
                    src="/images/hero_devices.png"
                    alt="Dinta Platform on Desktop, Laptop, Tablet and Mobile"
                    className="w-full h-auto object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.65)] transition-transform duration-500 ease-out hover:scale-[1.02]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. BUILT FOR SECTORS SECTION
          ======================================================== */}
      <section
        id="sectors-section"
        className="w-full bg-[#edf4ff] py-16 sm:py-20 lg:py-24 border-b border-blue-100/60"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-extrabold text-[#022956] tracking-tight leading-tight">
              Built for sectors that sell through<br className="hidden sm:inline" />
              field campaigns
            </h2>
          </div>

          {/* 4 Sector Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6">
            {sectors.map((sec) => (
              <div
                key={sec.id}
                onClick={() => setSelectedSector(sec)}
                className="group flex flex-col items-center text-center cursor-pointer transition-all duration-200 hover:-translate-y-1"
              >
                {/* Sector Pill Button */}
                <div className="mb-4">
                  <span className="inline-block bg-[#0066cc] text-white text-xs sm:text-sm font-semibold px-5 py-2 rounded-lg shadow-xs group-hover:bg-[#0055aa] transition-colors">
                    {sec.badge}
                  </span>
                </div>

                {/* Card Container with Image */}
                <div className="w-full bg-white rounded-2xl p-2 shadow-xs border border-blue-100/60 group-hover:shadow-md transition-shadow">
                  <div className="w-full aspect-[16/10] overflow-hidden rounded-xl bg-slate-100">
                    <img
                      src={sec.image}
                      alt={sec.badge}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </div>

                {/* Sector Description */}
                <p className="mt-4 text-xs sm:text-[13px] text-slate-700 font-normal leading-relaxed px-2 text-center">
                  {sec.description}
                </p>

                <div className="mt-2 text-xs font-semibold text-[#0066cc] opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                  <span>View capabilities</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          3. RTM PLATFORM FOR RETAIL EXCELLENCE SECTION
          ======================================================== */}
      <section
        id="rtm-platform"
        className="w-full bg-white py-16 sm:py-24 border-b border-slate-100"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center space-y-2 mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-slate-900 tracking-tight">
              Your Go-to RTM Platform for Reatil Excellence
            </h2>
            <p className="text-base sm:text-lg font-semibold text-[#0066cc] tracking-wide">
              Delivering Impact &bull; Powering Sales &bull; Expanding Reach
            </p>
          </div>

          {/* 4 Feature Points (2x2 Grid) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {rtmPillars.map((pillar, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors"
              >
                {/* Target / Bullseye Circle Icon */}
                <div className="flex-shrink-0 mt-0.5">
                  <div className="w-8 h-8 rounded-full border-[3.5px] border-[#0066cc] flex items-center justify-center bg-white shadow-2xs">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#0066cc]" />
                  </div>
                </div>

                {/* Pillar Copy */}
                <div className="space-y-1.5">
                  <h3 className="text-base sm:text-lg font-bold text-slate-800 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {pillar.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Integration pill row */}
          <div className="mt-14 pt-8 border-t border-slate-100 text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Seamlessly integrates with Enterprise Distributor Workflows
            </span>
            <div className="mt-4 flex flex-wrap justify-center items-center gap-6 text-xs text-slate-500 font-medium">
              <span className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-md">SAP ERP &amp; Business One</span>
              <span className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-md">Oracle NetSuite</span>
              <span className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-md">Microsoft Dynamics 365</span>
              <span className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-md">Sage 300 / Evolution</span>
              <span className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-md">Offline-First Mobile Sync</span>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          4. BOTTOM CTA BANNER: ARE YOU READY TO EXPERIENCE
          ======================================================== */}
      <section className="relative w-full bg-[#021f3f] text-white py-16 sm:py-24 overflow-hidden">
        {/* Background photo */}
        <div className="absolute inset-0">
          <img
            src="/images/cta_bg.jpg?v=clean"
            alt="Retail supermarket aisles representing distribution depth"
            className="w-full h-full object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#021b36]/70 via-[#021b36]/55 to-[#021b36]/75" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-7">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white drop-shadow-sm">
            Are you Ready to Experience
          </h2>

          <div className="flex justify-center py-2">
            <DintaLogo variant="white" size="lg" />
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                onNavigate('demo');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-block bg-[#0066cc] hover:bg-[#0055aa] text-white font-semibold text-base px-8 py-3.5 rounded-lg shadow-xl hover:shadow-2xl transition-all duration-150 active:scale-95 cursor-pointer"
            >
              Book Demo
            </button>
          </div>

          <p className="text-xs text-slate-300 max-w-md mx-auto pt-2">
            Join Africa&apos;s leading consumer brands optimizing their route-to-market.
          </p>
        </div>
      </section>

      {/* ========================================================
          Interactive Sector Breakdown Modal
          ======================================================== */}
      {selectedSector && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="relative bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="relative h-48 bg-slate-900">
              <img
                src={selectedSector.image}
                alt={selectedSector.badge}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <button
                onClick={() => setSelectedSector(null)}
                className="absolute top-3 right-3 p-1.5 rounded-full bg-black/50 text-white hover:bg-black/80 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-3 left-4">
                <span className="bg-[#0066cc] text-white text-xs font-semibold px-3 py-1 rounded-md">
                  {selectedSector.badge}
                </span>
                <p className="text-white text-xs font-medium mt-1">
                  Proven Field Benchmark: <span className="text-emerald-400 font-bold">{selectedSector.metrics}</span>
                </p>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-sm text-slate-700 leading-relaxed font-normal">
                {selectedSector.description}
              </p>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Key Field Capabilities
                </h4>
                <ul className="space-y-2">
                  {selectedSector.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-[#0066cc] flex-shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex items-center justify-between gap-3">
                <button
                  onClick={() => setSelectedSector(null)}
                  className="px-4 py-2 border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-50 transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setSelectedSector(null);
                    onNavigate('demo');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-5 py-2 bg-[#0066cc] text-white rounded-lg text-xs font-semibold hover:bg-[#0055aa] transition-colors flex items-center gap-1.5"
                >
                  <span>Book {selectedSector.badge} Demo</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
