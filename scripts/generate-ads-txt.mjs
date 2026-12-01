import { existsSync, unlinkSync, writeFileSync } from 'node:fs';

const client = process.env.VITE_ADSENSE_CLIENT || '';
const match = /^ca-pub-(\d{16})$/.exec(client);
const adsTxtPath = new URL('../public/ads.txt', import.meta.url);

if (!match) {
  if (existsSync(adsTxtPath)) unlinkSync(adsTxtPath);
  console.log('AdSense publisher ID not configured; public/ads.txt will not be generated.');
} else {
  writeFileSync(adsTxtPath, `google.com, pub-${match[1]}, DIRECT, f08c47fec0942fa0\n`, 'utf8');
  console.log('Generated public/ads.txt for the configured AdSense publisher.');
}
