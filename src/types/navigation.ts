export type AppRoute = '/' | '/play' | '/about' | '/contact' | '/privacy' | '/terms';

export interface RouteSeoMeta {
  title: string;
  description: string;
}

export const ROUTE_SEO: Record<AppRoute, RouteSeoMeta> = {
  '/': {
    title: 'Fruit Slice Arcade – Play Fast Browser Arcade Games',
    description:
      'Play Fruit Slice Arcade free in your browser. Slice colorful fruits in 60-second rounds with responsive touch controls on Android and desktop.',
  },
  '/play': {
    title: 'Play Fruit Slice Arcade – 60-Second Swipe Challenge',
    description:
      'Launch Fruit Slice Arcade right in your browser. Swipe to slice flying fruits, trigger combo bonuses, avoid bombs, and set a new high score.',
  },
  '/about': {
    title: 'About Us – Fruit Slice Arcade Browser Gaming',
    description:
      'Learn how Fruit Slice Arcade delivers instant HTML5 Canvas gameplay, synthesized Web Audio sound effects, and mobile-first touch physics without downloads.',
  },
  '/contact': {
    title: 'Contact Us – Fruit Slice Arcade Feedback & Support',
    description:
      'Send feedback, report bugs, or share suggestions for Fruit Slice Arcade using our clean, privacy-respecting browser inquiry form.',
  },
  '/privacy': {
    title: 'Privacy Policy – Fruit Slice Arcade',
    description:
      'Read the Fruit Slice Arcade Privacy Policy. Zero ad trackers, zero third-party cookies, and transparent local browser storage for high scores and audio.',
  },
  '/terms': {
    title: 'Terms and Conditions – Fruit Slice Arcade',
    description:
      'Review the Terms and Conditions for playing Fruit Slice Arcade in your browser, covering fair use, original graphics, and local data storage.',
  },
};

export function normalizeRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (
    clean === '/' ||
    clean === '/play' ||
    clean === '/about' ||
    clean === '/contact' ||
    clean === '/privacy' ||
    clean === '/terms'
  ) {
    return clean;
  }
  return '/';
}
