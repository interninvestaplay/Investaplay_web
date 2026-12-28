import type { Metadata } from 'next';
import { siteOrigin } from '@/lib/content';
import localFont from 'next/font/local';
import './studio.css';

const display = localFont({
  src: './fonts/bricolage-grotesque.woff2',
  weight: '200 800',
  variable: '--studio-display',
  display: 'swap',
});

const body = localFont({
  src: './fonts/source-sans-3.woff2',
  weight: '200 900',
  variable: '--studio-body',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin()),
  title: {
    default: 'Investaplay Studios — Build Beyond Ordinary',
    template: '%s | Investaplay Studios',
  },
  description:
    'Investaplay Studios designs and engineers digital products for businesses and creates games of its own.',
  icons: { icon: '/studio-icon.png', apple: '/studio-icon.png' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={[display.variable, body.variable].join(' ')}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
