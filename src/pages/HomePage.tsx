import React from 'react';
import { ArrowRight, Play, Trophy } from 'lucide-react';
import { FruitEmblem } from '../components/FruitEmblem';
import { HeroShowcase } from '../components/HeroShowcase';
import { loadBestScore } from '../components/FruitSliceGameView';
import { AppRoute } from '../types/navigation';

interface HomePageProps {
  onPlayNow: () => void;
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onPlayNow, onNavigate }) => {
  const bestScore = loadBestScore();

  return (
    <div className="bg-[#09090f] text-slate-100">
      {/* 1. HERO SECTION */}
      <section className="relative border-b border-white/8 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(245,158,11,0.12),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(239,68,68,0.08),transparent_50%)]"
          aria-hidden="true"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Hero Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs sm:text-sm font-medium text-amber-300 tracking-wide">
                Browser Arcade · Touch &amp; Mouse Ready
              </p>

              <h1
                className="mt-3 font-display font-extrabold tracking-tight text-white leading-[1.08] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)' }}
              >
                Fast Finger-Swipe Arcade Action in Your Browser
              </h1>

              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                Jump straight into 60-second rounds of Fruit Slice Arcade. Slice flying fruits in
                one clean swipe, chain multi-fruit combos, dodge explosive bombs, and beat your
                personal high score on Android or desktop.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-400">
                <span>60-Second Rounds</span>
                <span aria-hidden="true">·</span>
                <span>Original Vector Graphics</span>
                <span aria-hidden="true">·</span>
                <span>Web Audio FX</span>
                {bestScore > 0 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1.5 text-amber-300 font-medium tabular-nums">
                      <Trophy className="w-3.5 h-3.5" aria-hidden="true" />
                      Your Best: {bestScore}
                    </span>
                  </>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onPlayNow}
                  className="min-h-[52px] px-7 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 active:scale-[0.98] text-[#09090f] font-display text-base sm:text-lg font-bold tracking-tight shadow-lg shadow-amber-950/30 transition-all flex items-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
                >
                  <Play className="w-5 h-5 fill-current shrink-0" aria-hidden="true" />
                  <span>Play Now</span>
                </button>

                <a
                  href="#games"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', 'games');
                  }}
                  className="min-h-[52px] px-5 py-3.5 rounded-xl bg-[#141521] hover:bg-[#1c1e2e] border border-white/10 text-slate-100 text-sm sm:text-base font-medium transition-colors flex items-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <span>Explore Games</span>
                  <ArrowRight className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Hero Visual Showcase Column */}
            <div className="lg:col-span-6 flex">
              <HeroShowcase className="min-h-[280px] sm:min-h-[340px] lg:h-full" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. GAMES SECTION */}
      <section id="games" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 scroll-mt-16">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-medium text-amber-300">Featured Game</p>
          <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-white text-balance">
            Games Ready to Play Instantly
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
            No downloads, no sign-ups, and no waiting. Launch straight into full-screen arcade
            gameplay right inside your browser.
          </p>
        </div>

        {/* Featured Game Showcase Card */}
        <article className="mt-8 rounded-2xl bg-[#12131c] border border-white/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 relative min-h-[240px] sm:min-h-[280px] bg-[#0c0d14] border-b lg:border-b-0 lg:border-r border-white/8">
            <HeroShowcase compact className="h-full rounded-none border-0" />
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3.5">
                <FruitEmblem className="w-12 h-12 shrink-0" />
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    Fruit Slice Arcade
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400">
                    Arcade · 60-Second Time Attack · Single Player
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm sm:text-base text-slate-300 leading-relaxed">
                Swipe cleanly through watermelons, blood oranges, green apples, strawberries, kiwis,
                pineapples, dragonfruits, coconuts, and rare golden starfruits. Time your slashes
                to slice three or more fruits in one stroke for combo bonus points while avoiding
                live bombs.
              </p>

              <dl className="mt-6 pt-6 border-t border-white/8 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <dt className="text-xs text-slate-400">Round Timer</dt>
                  <dd className="mt-1 font-score text-lg font-bold text-white tabular-nums">
                    60s
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-400">Fruit Types</dt>
                  <dd className="mt-1 font-score text-lg font-bold text-white tabular-nums">
                    9 + Bomb
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-400">Combo Trigger</dt>
                  <dd className="mt-1 font-score text-lg font-bold text-white tabular-nums">
                    3+ Hits
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-400">Best Score</dt>
                  <dd className="mt-1 font-score text-lg font-bold text-amber-300 tabular-nums">
                    {bestScore > 0 ? bestScore : '—'}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onPlayNow}
                className="min-h-[48px] px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 active:scale-[0.98] text-[#09090f] font-display text-base font-bold tracking-tight transition-all flex items-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
              >
                <Play className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                <span>Play Now</span>
              </button>

              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/about');
                }}
                className="min-h-[48px] px-4 py-3 text-sm font-medium text-slate-300 hover:text-white transition-colors flex items-center gap-1.5"
              >
                <span>How it was built</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </section>

      {/* 3. CORE MECHANICS / ARCHITECTURE */}
      <section className="border-t border-white/8 bg-[#0c0d14]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-amber-300">Built for Play</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Responsive Controls &amp; Original Graphics
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-[#12131c] border border-white/8 p-6 sm:p-7">
              <h3 className="font-display text-lg font-bold text-white">
                01. Precision Swipe Detection
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                Continuous segment-to-circle collision tracking catches fast finger flicks on
                Android touchscreens and quick mouse drags on desktop without missed hits.
              </p>
            </div>

            <div className="rounded-2xl bg-[#12131c] border border-white/8 p-6 sm:p-7">
              <h3 className="font-display text-lg font-bold text-white">
                02. Bisected Fruit Animations
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                Every fruit is rendered in crisp vector layers and splits along your exact slash
                angle, revealing seeds, citrus wedges, juice splatters, and spinning halves.
              </p>
            </div>

            <div className="rounded-2xl bg-[#12131c] border border-white/8 p-6 sm:p-7">
              <h3 className="font-display text-lg font-bold text-white">
                03. Synthesized Web Audio FX
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                Blade whooshes, juicy slices, combo chimes, countdown ticks, and bomb blasts are
                generated directly in your browser with an instant Sound On/Off toggle.
              </p>
            </div>

            <div className="rounded-2xl bg-[#12131c] border border-white/8 p-6 sm:p-7">
              <h3 className="font-display text-lg font-bold text-white">
                04. Privacy-First Local Scores
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                Your personal high score and audio preference stay right in your browser storage—no
                accounts, no ad networks, and zero third-party tracking scripts.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
