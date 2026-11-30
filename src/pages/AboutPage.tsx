import React from 'react';
import { Play } from 'lucide-react';
import { FruitEmblem } from '../components/FruitEmblem';
import { AppRoute } from '../types/navigation';

interface AboutPageProps {
  onPlayNow: () => void;
  onNavigate: (route: AppRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onPlayNow, onNavigate }) => {
  return (
    <div className="bg-[#09090f] text-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="flex items-center gap-4">
          <FruitEmblem className="w-16 h-16 shrink-0" />
          <div>
            <p className="text-xs sm:text-sm font-medium text-amber-300">About Us</p>
            <h1 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              About Fruit Slice Arcade
            </h1>
          </div>
        </div>

        <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed">
          Fruit Slice Arcade is a lightweight, browser-native arcade website focused on fast,
          uncluttered gameplay that works equally well on Android smartphones and desktop browsers.
        </p>

        <div className="mt-10 space-y-8 border-t border-white/10 pt-8">
          <section>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              01. Instant Play Without Downloads
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Modern mobile browsers are capable of running smooth 60-frames-per-second arcade
              physics without forcing players through app store installs or heavy asset downloads.
              Fruit Slice Arcade launches directly in your viewport so you can start a 60-second
              round in a single tap.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              02. Original Graphics &amp; Synthesized Audio
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Every fruit, cross-section slice, splatter particle, and wooden dojo plank is drawn
              programmatically on HTML5 Canvas, and every sound effect is synthesized in real time
              through the browser&apos;s Web Audio API. That keeps page loads fast and avoids paid
              external media servers or bloated libraries.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              03. Built for Real Touch Screens
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Playfield physics automatically scale launch arcs and fruit hitboxes to your screen
              dimensions. Touch scrolling and accidental pull-to-refresh gestures are locked inside
              the active game arena so rapid Android swipes stay crisp and responsive.
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onPlayNow}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 active:scale-[0.98] text-[#09090f] font-display text-base font-bold transition-all flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
          >
            <Play className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
            <span>Play Now</span>
          </button>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="min-h-[48px] px-5 py-3 rounded-xl bg-[#141521] hover:bg-[#1c1e2e] border border-white/10 text-slate-200 text-sm font-medium transition-colors flex items-center"
          >
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
};
