import React, { useState } from 'react';
import { Menu, Play, X } from 'lucide-react';
import { AppRoute } from '../types/navigation';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, hash?: string) => void;
  onPlayNow: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  onPlayNow,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
    hash?: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(route, hash);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#09090f]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-white hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
        >
          Fruit Slice Arcade
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
          aria-label="Primary navigation"
        >
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-white hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded ${
              currentRoute === '/' ? 'text-amber-300' : ''
            }`}
          >
            Home
          </a>
          <a
            href="/#games"
            onClick={(e) => handleLinkClick(e, '/', 'games')}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-white hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
          >
            Games
          </a>
          <a
            href="/about"
            onClick={(e) => handleLinkClick(e, '/about')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-white hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded ${
              currentRoute === '/about' ? 'text-amber-300' : ''
            }`}
          >
            About
          </a>
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-white hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded ${
              currentRoute === '/contact' ? 'text-amber-300' : ''
            }`}
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: 1 primary CTA action (+ mobile menu trigger below md) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onPlayNow();
            }}
            className="min-h-[44px] px-4 sm:px-5 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 active:scale-[0.98] text-[#09090f] font-display text-sm font-bold tracking-tight transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
          >
            <Play className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
            <span>Play Now</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-[#141521] hover:bg-[#1c1e2e] border border-white/10 text-slate-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          className="md:hidden border-t border-white/10 bg-[#0d0e17] px-4 py-3 flex flex-col gap-1"
          aria-label="Mobile navigation"
        >
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className={`min-h-[44px] px-3 flex items-center rounded-lg text-sm font-medium transition-colors ${
              currentRoute === '/'
                ? 'bg-white/8 text-amber-300'
                : 'text-slate-200 hover:bg-white/5'
            }`}
          >
            Home
          </a>
          <a
            href="/#games"
            onClick={(e) => handleLinkClick(e, '/', 'games')}
            className="min-h-[44px] px-3 flex items-center rounded-lg text-sm font-medium text-slate-200 hover:bg-white/5 transition-colors"
          >
            Games
          </a>
          <a
            href="/about"
            onClick={(e) => handleLinkClick(e, '/about')}
            className={`min-h-[44px] px-3 flex items-center rounded-lg text-sm font-medium transition-colors ${
              currentRoute === '/about'
                ? 'bg-white/8 text-amber-300'
                : 'text-slate-200 hover:bg-white/5'
            }`}
          >
            About Us
          </a>
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className={`min-h-[44px] px-3 flex items-center rounded-lg text-sm font-medium transition-colors ${
              currentRoute === '/contact'
                ? 'bg-white/8 text-amber-300'
                : 'text-slate-200 hover:bg-white/5'
            }`}
          >
            Contact Us
          </a>
          <a
            href="/privacy"
            onClick={(e) => handleLinkClick(e, '/privacy')}
            className={`min-h-[44px] px-3 flex items-center rounded-lg text-sm font-medium transition-colors ${
              currentRoute === '/privacy'
                ? 'bg-white/8 text-amber-300'
                : 'text-slate-200 hover:bg-white/5'
            }`}
          >
            Privacy Policy
          </a>
          <a
            href="/terms"
            onClick={(e) => handleLinkClick(e, '/terms')}
            className={`min-h-[44px] px-3 flex items-center rounded-lg text-sm font-medium transition-colors ${
              currentRoute === '/terms'
                ? 'bg-white/8 text-amber-300'
                : 'text-slate-200 hover:bg-white/5'
            }`}
          >
            Terms and Conditions
          </a>
        </nav>
      )}
    </header>
  );
};
