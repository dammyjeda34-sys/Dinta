import React, { useState } from 'react';
import { Layout, Calendar, ShieldCheck, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';

interface PageSwitcherProps {
  currentPage: 'home' | 'demo' | 'policy';
  onNavigate: (page: 'home' | 'demo' | 'policy') => void;
}

export const PageSwitcher: React.FC<PageSwitcherProps> = ({
  currentPage,
  onNavigate,
}) => {
  const [collapsed, setCollapsed] = useState(false);

  const pages = [
    {
      id: 'home' as const,
      name: '1. Home Landing Page',
      icon: Layout,
      desc: 'Command Center & Sectors',
    },
    {
      id: 'demo' as const,
      name: '2. Book Demo Page',
      icon: Calendar,
      desc: '30-Min Tour & Form',
    },
    {
      id: 'policy' as const,
      name: '3. Privacy Policy Page',
      icon: ShieldCheck,
      desc: 'Legal & Compliance',
    },
  ];

  return (
    <aside
      aria-label="Design Page Switcher"
      className="fixed bottom-4 right-4 z-40 print:hidden select-none"
    >
      <div className="bg-[#022956]/95 backdrop-blur-md text-white rounded-2xl shadow-2xl border border-blue-400/30 overflow-hidden text-xs max-w-sm transition-all duration-200">
        <header className="px-3.5 py-2.5 bg-[#011e40] flex items-center justify-between gap-3 border-b border-blue-900/50">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-bold tracking-wide uppercase text-[10px] text-blue-200">
              Dinta Prototype (3 Pages)
            </span>
          </div>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1 hover:bg-blue-800/50 rounded text-blue-300 hover:text-white transition-colors"
            title={collapsed ? 'Expand page switcher' : 'Collapse page switcher'}
            aria-label={collapsed ? 'Expand page switcher' : 'Collapse page switcher'}
          >
            {collapsed ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </header>

        {!collapsed && (
          <nav aria-label="Quick page navigation" className="p-2 space-y-1">
            {pages.map((p) => {
              const Icon = p.icon;
              const isActive = currentPage === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => {
                    onNavigate(p.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-all ${
                    isActive
                      ? 'bg-[#0066cc] text-white font-semibold shadow-xs'
                      : 'hover:bg-blue-900/40 text-blue-100 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-blue-300'}`} />
                    <div>
                      <div className="text-xs">{p.name}</div>
                      <div className={`text-[10px] ${isActive ? 'text-blue-100' : 'text-blue-300/80'}`}>
                        {p.desc}
                      </div>
                    </div>
                  </div>
                  {isActive && (
                    <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-bold">
                      Active
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </aside>
  );
};
