import React from 'react';
import { AppRoute } from '../types/navigation';

interface TermsPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#09090f] text-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <p className="text-xs sm:text-sm font-medium text-amber-300">Legal</p>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          Terms and Conditions
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-slate-400">
          Effective Date: November 30, 2026
        </p>

        <div className="mt-8 space-y-8 border-t border-white/10 pt-8 text-sm sm:text-base text-slate-300 leading-relaxed">
          <section>
            <h2 className="font-display text-xl font-bold text-white">
              01. Acceptance of Terms
            </h2>
            <p className="mt-2.5">
              By accessing and playing Fruit Slice Arcade, you agree to these Terms and Conditions.
              If you do not agree with any part of these terms, please discontinue use of the
              website.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white">
              02. Free Personal Browser Gameplay
            </h2>
            <p className="mt-2.5">
              Fruit Slice Arcade is provided free of charge for personal, non-commercial browser
              entertainment on supported mobile and desktop web browsers.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white">
              03. Original Graphics &amp; Code
            </h2>
            <p className="mt-2.5">
              All original vector graphics, animations, game mechanics, synthesized audio patterns,
              and interface design presented on this website remain the property of Fruit Slice
              Arcade. You may not redistribute, repackage, or mirror the game as a standalone
              commercial product without prior permission.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white">
              04. Acceptable Use
            </h2>
            <p className="mt-2.5">
              You agree not to attempt to disrupt website availability, inject automated scripts, or
              interfere with other visitors&apos; access to the site.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white">
              05. Disclaimer of Warranties
            </h2>
            <p className="mt-2.5">
              This website and game are provided on an &ldquo;as-is&rdquo; and
              &ldquo;as-available&rdquo; basis without warranties of uninterrupted availability or
              compatibility with every browser version. Local high scores stored in your browser may
              be reset if you clear browser data.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white">
              06. Privacy &amp; Questions
            </h2>
            <p className="mt-2.5">
              Please review our{' '}
              <a
                href="/privacy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/privacy');
                }}
                className="text-amber-300 hover:underline underline-offset-4"
              >
                Privacy Policy
              </a>{' '}
              for details on browser storage, or reach out through our{' '}
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="text-amber-300 hover:underline underline-offset-4"
              >
                Contact Us
              </a>{' '}
              page.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
