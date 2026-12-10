import type { Metadata, Viewport } from 'next';
import { site } from './lib/site';
import ConsentManager from './components/ConsentManager';

// Self-hosted fonts (no runtime Google Fonts dependency)
import '@fontsource/fraunces/400.css';
import '@fontsource/fraunces/500.css';
import '@fontsource/fraunces/600.css';
import '@fontsource/fraunces/700.css';
import '@fontsource/fraunces/900.css';
import '@fontsource/fraunces/400-italic.css';
import '@fontsource/fraunces/600-italic.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import '@fontsource/manrope/800.css';

import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    'AI tools', 'best AI tools', 'AI tool reviews', 'AI software',
    'AI video', 'AI voiceover', 'AI copywriting', 'AI ad creatives',
    'no-code website', 'automation tools', 'creator tools'
  ],
  authors: [{ name: 'Dennis Klahn' }],
  creator: 'Dennis Klahn',
  publisher: site.name,
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 }
  },
  // Favicon, apple-touch and OG/Twitter images are provided by the App Router
  // metadata file conventions: app/icon.svg, app/apple-icon.tsx,
  // app/opengraph-image.tsx and app/twitter-image.tsx.
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: site.locale,
    url: site.url,
    title: `${site.name} — ${site.tagline}`,
    description: site.description
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} — ${site.tagline}`,
    description: site.description
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F4EFE6'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        {/* Cookie banner — GA4 is only loaded after explicit consent */}
        <ConsentManager />
      </body>
    </html>
  );
}
