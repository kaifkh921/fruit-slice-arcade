import { useEffect } from 'react';

/**
 * AdSense slot is intentionally disabled until the site owner supplies real
 * publisher and ad-slot IDs and the site is approved by Google AdSense.
 */
export function AdSenseSlot() {
  const client = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env?.VITE_ADSENSE_CLIENT;
  const slot = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env?.VITE_ADSENSE_SLOT;

  useEffect(() => {
    if (!client || !slot || !/^ca-pub-\d{16}$/.test(client) || !/^\d+$/.test(slot)) return;
    const scriptId = 'google-adsense-script';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.async = true;
      script.crossOrigin = 'anonymous';
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`;
      document.head.appendChild(script);
    }
    try {
      ((window as Window & { adsbygoogle?: unknown[] }).adsbygoogle ||= []).push({});
    } catch {
      // Ad blockers, consent settings, or an unapproved account may block ads.
    }
  }, [client, slot]);

  if (!client || !slot || !/^ca-pub-\d{16}$/.test(client) || !/^\d+$/.test(slot)) return null;
  return (
    <div className="mx-auto my-8 w-full max-w-5xl px-4" aria-label="Advertisement">
      <p className="mb-2 text-center text-[10px] uppercase tracking-[.2em] text-slate-500">Advertisement</p>
      <ins
        className="adsbygoogle block min-h-[90px] w-full"
        style={{ display: 'block' }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
