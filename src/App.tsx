import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { AdSenseSlot } from './components/AdSenseSlot';
import { FruitSliceGameView } from './components/FruitSliceGameView';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { AppRoute, normalizeRoute, ROUTE_SEO } from './types/navigation';

function updateSeoTags(route: AppRoute): void {
  const seo = ROUTE_SEO[route];
  document.title = seo.title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute('content', content);
    }
  };

  setMeta('meta[name="description"]', seo.description);
  setMeta('meta[property="og:title"]', seo.title);
  setMeta('meta[property="og:description"]', seo.description);
  setMeta('meta[name="twitter:title"]', seo.title);
  setMeta('meta[name="twitter:description"]', seo.description);

  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonical) {
    const origin = window.location.origin;
    canonical.href = `${origin}${route === '/' ? '/' : route}`;
  }

  setMeta('meta[property="og:url"]', `${window.location.origin}${route === '/' ? '/' : route}`);
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    normalizeRoute(typeof window !== 'undefined' ? window.location.pathname : '/')
  );
  const [autoStartPlay, setAutoStartPlay] = useState<boolean>(false);

  const navigate = useCallback((target: AppRoute, hash?: string) => {
    const nextUrl = hash ? `${target}#${hash}` : target;
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', nextUrl);
    }
    setAutoStartPlay(false);
    setRoute(target);

    if (hash) {
      requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handlePlayNow = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/play');
    }
    setAutoStartPlay(true);
    setRoute('/play');
  }, []);

  const handleExitToSite = useCallback(() => {
    navigate('/');
  }, [navigate]);

  useEffect(() => {
    updateSeoTags(route);
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setAutoStartPlay(false);
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  if (route === '/play') {
    return (
      <FruitSliceGameView
        onExitToSite={handleExitToSite}
        autoStart={autoStartPlay}
      />
    );
  }

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#09090f] text-slate-100">
      <Navbar
        currentRoute={route}
        onNavigate={navigate}
        onPlayNow={handlePlayNow}
      />

      <main className="flex-1">
        {route === '/' && (
          <HomePage onPlayNow={handlePlayNow} onNavigate={navigate} />
        )}
        {route === '/about' && (
          <AboutPage onPlayNow={handlePlayNow} onNavigate={navigate} />
        )}
        {route === '/contact' && <ContactPage />}
        {route === '/privacy' && <PrivacyPage />}
        {route === '/terms' && <TermsPage onNavigate={navigate} />}
      </main>

      {route === '/' && <AdSenseSlot />}

      <Footer onNavigate={navigate} onPlayNow={handlePlayNow} />
    </div>
  );
}
