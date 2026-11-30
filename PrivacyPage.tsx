import React, { useState } from 'react';
import { Check, Trash2 } from 'lucide-react';
import { BEST_SCORE_KEY } from '../components/FruitSliceGameView';

export const PrivacyPage: React.FC = () => {
  const [cleared, setCleared] = useState(false);

  const handleClearLocalData = () => {
    try {
      localStorage.removeItem(BEST_SCORE_KEY);
      localStorage.removeItem('fruit_slice_muted');
    } catch {
      // Ignore storage errors
    }
    setCleared(true);
  };

  return (
    <div className="bg-[#09090f] text-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <p className="text-xs sm:text-sm font-medium text-amber-300">Legal</p>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-slate-400">
          Effective Date: November 30, 2026
        </p>

        <div className="mt-8 space-y-8 border-t border-white/10 pt-8 text-sm sm:text-base text-slate-300 leading-relaxed">
          <section>
            <h2 className="font-display text-xl font-bold text-white">
              01. Overview &amp; Zero-Tracking Commitment
            </h2>
            <p className="mt-2.5">
              Fruit Slice Arcade is designed as a client-side browser gaming website. We do not
              require user accounts, do not serve third-party behavioral advertising, and do not
              load third-party analytics trackers or paid tracking APIs.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white">
              02. Local Browser Storage
            </h2>
            <p className="mt-2.5">
              To remember your high score and audio preference between rounds, the game uses your
              browser&apos;s built-in <code className="text-amber-300">localStorage</code> solely
              on your device:
            </p>
            <ul className="mt-3 list-disc list-inside space-y-1.5 text-slate-300">
              <li>
                <code className="text-amber-200">fruit_slice_arcade_best_score</code> — stores your
                highest score achieved in Fruit Slice Arcade.
              </li>
              <li>
                <code className="text-amber-200">fruit_slice_muted</code> — stores whether sound
                effects are turned on or off.
              </li>
            </ul>
            <p className="mt-3">
              This information stays inside your browser and is never uploaded to external
              databases.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white">
              03. Contact Form Submissions
            </h2>
            <p className="mt-2.5">
              The Contact Us page validates your inquiry locally in your browser so you can copy
              and save your message. No personal contact details are stored on remote servers.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white">
              04. Managing or Deleting Your Data
            </h2>
            <p className="mt-2.5">
              You can clear your saved high score and audio preference at any time via your browser
              settings or by using the button below.
            </p>

            <div className="mt-4">
              <button
                type="button"
                onClick={handleClearLocalData}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#141521] hover:bg-[#1c1e2e] border border-white/12 text-slate-100 text-sm font-medium transition-colors inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                {cleared ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                    <span>Saved Browser Data Cleared</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4 text-amber-300" aria-hidden="true" />
                    <span>Clear Saved Game Data</span>
                  </>
                )}
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
