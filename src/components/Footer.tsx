import React from 'react';
import { AppRoute } from '../types/navigation';

interface FooterProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
  onPlayNow: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onPlayNow }) => {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute, hash?: string) => {
    e.preventDefault();
    onNavigate(route, hash);
  };

  return (
    <footer className="border-t border-white/10 bg-[#07070c] text-slate-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => go(e, '/')}
              className="font-display text-lg font-extrabold tracking-tight text-white hover:text-amber-300 transition-colors"
            >
              Fruit Slice Arcade
            </a>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 max-w-sm">
              Original browser arcade gameplay crafted with HTML5 Canvas physics, vector fruit art,
              and synthesized Web Audio sound effects for mobile and desktop play.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-white">Arcade</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="/"
                  onClick={(e) => go(e, '/')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/#games"
                  onClick={(e) => go(e, '/', 'games')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Games
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onPlayNow}
                  className="text-left hover:text-amber-300 transition-colors"
                >
                  Play Now
                </button>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => go(e, '/about')}
                  className="hover:text-amber-300 transition-colors"
                >
                  About Us
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold text-white">Support &amp; Legal</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="/contact"
                  onClick={(e) => go(e, '/contact')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="/privacy"
                  onClick={(e) => go(e, '/privacy')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  onClick={(e) => go(e, '/terms')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Terms and Conditions
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Fruit Slice Arcade. Free browser gameplay · No account required.</p>
          <p>Runs locally in your browser · Android &amp; Desktop Ready</p>
        </div>
      </div>
    </footer>
  );
};
