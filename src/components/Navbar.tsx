import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  ArrowUpRight,
  HelpCircle,
  Home,
  Menu,
  PlaySquare,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { DownloadPwAppButton } from './DownloadPwAppButton';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/playlists', label: 'Learn' },
  { to: '/results', label: 'Results' },
  { to: '/faqs', label: 'FAQs' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/90 bg-black/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo />

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1.5 md:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  isActive
                    ? 'border border-[#5A4BDA]/50 bg-[#5A4BDA]/20 text-[#D2CCFF]'
                    : 'text-zinc-400 hover:bg-[#1B2124] hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <DownloadPwAppButton className="px-4 py-2 text-xs lg:text-sm" />
          <Link
            to="/start"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#5A4BDA] px-5 py-2 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(90,75,218,0.35)] transition-all hover:bg-[#4938C8]"
          >
            Free UPSC Counseling
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 text-zinc-300 hover:bg-zinc-900 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-zinc-800 bg-black/95 px-4 py-4 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                    isActive ? 'bg-zinc-900 text-white' : 'text-zinc-400 active:bg-zinc-900/60'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/start"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#5A4BDA] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(90,75,218,0.35)] active:bg-[#312596]"
            >
              Free UPSC Counseling
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <DownloadPwAppButton className="min-h-[44px] w-full py-2.5" />
          </div>
        </div>
      )}
    </header>
  );
}

const MOBILE_TABS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/playlists', label: 'Learn', icon: PlaySquare, end: false },
  { to: '/results', label: 'Results', icon: Trophy, end: false },
  { to: '/faqs', label: 'FAQs', icon: HelpCircle, end: false },
  { to: '/start', label: 'Roadmap', icon: Sparkles, end: false },
];

export function MobileBottomNav() {
  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-zinc-800/90 bg-black/92 backdrop-blur-xl pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="grid h-16 grid-cols-5">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#D2CCFF]'
                    : 'text-zinc-500 active:text-zinc-200'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`flex h-7 w-11 items-center justify-center rounded-full transition-colors ${
                      isActive ? 'bg-[#5A4BDA] text-white shadow-[0_2px_12px_rgba(90,75,218,0.45)]' : ''
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span>{tab.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
