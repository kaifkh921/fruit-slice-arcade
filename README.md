# Fruit Slice Arcade

Browser-based 60-second fruit slicing arcade game and multi-page gaming website built with React, TypeScript, Tailwind CSS, HTML5 Canvas, and Web Audio API.

## Included Pages & Features

- **Playable Game (`/play`)**: Finger-swipe & mouse slicing physics, 9 original vector fruits + golden starfruit + bomb hazards, combo bonuses, 60-second countdown timer, synthesized Web Audio sound effects with mute toggle, pause/resume, restart, and game over summary with `localStorage` best score.
- **Website Pages**: Home (`/`), Games showcase (`/#games`), player guide and FAQs (`/#how-to-play`), About Us (`/about`), Contact Us (`/contact`), Privacy Policy (`/privacy`), and Terms and Conditions (`/terms`).
- **Player Help**: Game controls, scoring values, combo rules, bomb penalties, practical play tips, and frequently asked questions.
- **Privacy Transparency**: Explains local score/audio storage, hosting and font requests, and the current non-sending contact form. An optional AdSense slot is included but stays hidden until valid owner-supplied IDs are configured and the site is approved.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Content and policy notes

The contact form currently prepares text for copying; it does not deliver email or store a support request. The optional AdSense integration is disabled by default. The owner must configure real AdSense IDs, obtain approval, and implement any required consent controls for the regions and ad products served.

## Production Build

```bash
npm run lint
npm run build
npm run preview
```

The production build runs the TypeScript check first, then Vite. The production output is generated in `dist/`.


## Vercel Deployment

- Framework Preset: **Vite**
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`
- Use Node.js **20.19.0 or newer** (Vite 8 requirement).
- `vercel.json` includes the SPA rewrite required for direct visits and refreshes on `/play`, `/about`, `/contact`, `/privacy`, and `/terms`.
- Static files such as `robots.txt`, `sitemap.xml`, and the Google site-verification HTML file are served from `public/`.

After deployment, test each route by opening its URL directly in a fresh browser tab and refreshing it.

## Google AdSense (optional)

Ads are disabled by default. Before enabling them, the site owner must have an AdSense account, add and verify this site in AdSense, receive site approval, and use the actual publisher ID and ad-slot ID supplied by Google. Do not use your own ads for testing and never encourage visitors to click ads.

After approval, add these environment variables in the Vercel project settings (and redeploy):

- `VITE_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX` (replace with your real 16-digit publisher ID)
- `VITE_ADSENSE_SLOT=1234567890` (replace with the actual ad unit slot ID)

The homepage ad slot remains hidden if either value is absent or malformed. The production build generates `public/ads.txt` from the publisher ID and removes it when no valid publisher ID is configured. Ad delivery can still be blocked by consent requirements, browser extensions, account status, or Google policy checks. An ad slot in code does not guarantee ads or revenue.
