import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { ACADEMY_CONFIG } from '../../data/academyConfig';
import { ResilientImage } from '../ui/ResilientImage';
import { useEnquiryDrawer } from '../../context/EnquiryDrawerContext';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'For Schools', to: '/schools' },
  { label: 'AI Courses', to: '/courses' },
  { label: 'Projects', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Resources', to: '/resources' },
  { label: 'Contact', to: '/contact' },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openDrawer } = useEnquiryDrawer();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Creative Logo emblem symbolizing human intelligence + AI + Academy Name */}
        <Link
          to="/"
          className="flex items-center gap-3 text-[#0B1020] whitespace-nowrap shrink-0 group"
        >
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl overflow-hidden border border-slate-200 bg-[#F7F6F2] shadow-sm group-hover:scale-105 transition-transform p-0.5">
            <ResilientImage
              src={ACADEMY_CONFIG.assets.logoEmblem}
              alt="Anvid Academy Logo"
              fallbackTitle="AA"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="font-display text-xl sm:text-2xl font-extrabold tracking-tight">
            {ACADEMY_CONFIG.name}
          </span>
        </Link>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  isActive
                    ? 'text-[#0B1020] border-[#356BFF]'
                    : 'border-transparent hover:text-[#0B1020] hover:border-slate-300'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single primary action + Mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => openDrawer()}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#356BFF] rounded-lg hover:bg-[#2755D8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Enquire Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#182033] hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-1"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#356BFF]/10 text-[#356BFF]'
                    : 'text-[#182033] hover:bg-slate-50'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openDrawer();
              }}
              className="block w-full text-center px-4 py-3 text-sm font-semibold text-white bg-[#356BFF] rounded-lg hover:bg-[#2755D8] transition-colors cursor-pointer"
            >
              Enquire Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
