import React, { useState } from 'react';
import { Check, Trash2 } from 'lucide-react';
import { BEST_SCORE_KEY } from '../components/FruitSliceGameView';

export const PrivacyPage: React.FC = () => {
  const [cleared, setCleared] = useState(false);

  const handleClearLocalData = () => {
    try {
      localStorage.removeItem(BEST_SCORE_KEY);
      localStorage.removeItem('fruit_slice_muted');
      setCleared(true);
    } catch {
      setCleared(false);
    }
  };

  return (
    <div className="bg-[#09090f] text-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <p className="text-xs sm:text-sm font-medium text-amber-300">Legal</p>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">Privacy Policy</h1>
        <p className="mt-2 text-xs sm:text-sm text-slate-400">Effective Date: December 1, 2026</p>

        <div className="mt-8 space-y-8 border-t border-white/10 pt-8 text-sm sm:text-base text-slate-300 leading-relaxed">
          <section>
            <h2 className="font-display text-xl font-bold text-white">01. Scope and overview</h2>
            <p className="mt-2.5">Fruit Slice Arcade is a browser game. You do not need to create an account to play. This policy describes information stored by the game and third-party services that may process technical information when the website is delivered. The exact information handled by infrastructure providers can depend on your browser, network, and their own policies.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white">02. Information stored on your device</h2>
            <p className="mt-2.5">The game uses your browser&apos;s localStorage for these preferences:</p>
            <ul className="mt-3 list-disc list-inside space-y-1.5">
              <li><code className="text-amber-200">fruit_slice_arcade_best_score</code> — your highest local game score.</li>
              <li><code className="text-amber-200">fruit_slice_muted</code> — whether game sound is muted.</li>
            </ul>
            <p className="mt-3">These values are stored in the browser profile on the device where you play. They are not an online account or cross-device leaderboard. Clearing browser or site data can delete them.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white">03. Website hosting and external resources</h2>
            <p className="mt-2.5">The website is deployed using Vercel hosting. Like most web hosting services, the hosting provider may process technical request information such as IP address, browser details, and request logs to deliver, secure, and operate the site. The website also loads its display fonts from Google Fonts, which means your browser requests font resources from Google. Those providers process requests under their own privacy terms.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white">04. Contact form</h2>
            <p className="mt-2.5">The Contact Us form validates the text in your browser and creates a formatted message that you can copy. The current form does not transmit the message to Fruit Slice Arcade, does not create a support ticket, and does not store the form contents on our server. Do not treat the form as submitted until you have separately sent the copied message through a contact channel provided by the site owner.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white">05. Advertising and analytics</h2>
            <p className="mt-2.5">The site includes an optional Google AdSense ad placement that remains disabled unless the site owner configures valid publisher and ad-unit IDs. If enabled, Google and its partners may use cookies or similar technologies to serve, measure, and personalize ads and may process information such as IP address, device and browser details, and ad interactions under their own policies. Ad delivery may depend on user consent, regional requirements, browser settings, and the site owner&apos;s AdSense approval. No analytics integration is currently configured. The site owner must keep this policy accurate and implement any consent controls required for the regions they serve before enabling advertising.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white">06. Children and personal information</h2>
            <p className="mt-2.5">The game does not ask players to create an account or submit personal information to play. If you use the contact form, the text remains in your browser unless you copy and send it elsewhere. Please do not include sensitive personal information in a message.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white">07. Managing or deleting local game data</h2>
            <p className="mt-2.5">Use the button below to remove the game&apos;s saved high score and sound preference from this browser. You can also clear site data through your browser settings. This action does not delete hosting logs or information held by third-party providers.</p>
            <div className="mt-4">
              <button type="button" onClick={handleClearLocalData} className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#141521] hover:bg-[#1c1e2e] border border-white/12 text-slate-100 text-sm font-medium transition-colors inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">
                {cleared ? <><Check className="w-4 h-4 text-emerald-400" aria-hidden="true" /><span>Saved Browser Data Cleared</span></> : <><Trash2 className="w-4 h-4 text-amber-300" aria-hidden="true" /><span>Clear Saved Game Data</span></>}
              </button>
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-white">08. Changes to this policy</h2>
            <p className="mt-2.5">This policy may be revised when website features, hosting arrangements, or third-party services change. Check the effective date above for the latest version.</p>
          </section>
        </div>
      </div>
    </div>
  );
};
