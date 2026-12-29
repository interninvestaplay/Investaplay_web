import type { Metadata } from 'next';
import { siteOrigin } from './content';

export const descriptions: Record<string, string> = {
  about:
    'Meet the people behind Investaplay Studios and see how our team designs, builds and maintains software and games.',
  services:
    'Explore web and mobile development, game design, AR and VR, and custom software services from Investaplay Studios.',
  portfolio:
    'Browse Terracrest property websites, the studio website and mobile games including QuizzyFox, LudoLion and RummyBee.',
  games:
    'Explore PlayzyFox games, see QuizzyFox and LudoLion in action and check release updates for RummyBee.',
  careers:
    'Explore openings at Investaplay Studios and learn how to share your experience and portfolio with the team.',
  insights:
    'Read notes from Investaplay Studios on designing, developing and launching digital products.',
  contact:
    'Send the studio your project brief, budget and timeline for a website, app, game or custom software project.',
  booking:
    'Request a consultation with Investaplay Studios. Suggest a date, time and time zone for your project discussion.',
  support:
    'Find answers to common questions and contact Investaplay Studios for help with games and player accounts.',
  terms: 'Read the terms and conditions for using the Investaplay Studios website.',
  maintenance: 'Investaplay Studios website maintenance information.',
};

const artwork: Record<string, string> = {
  '/games/': '/playzyfox-800.webp',
  '/games/rummybee/': '/rummybee.jpeg',
  '/games/ludolion/': '/ludolion/icon.jpeg',
  '/games/quizzyfox/': '/quizzyfox/icon.png',
};

export function pageMeta(
  path: string,
  title: string,
  description: string,
  type: 'website' | 'article' | 'profile' = 'website',
  image?: string,
): Metadata {
  const canonical = new URL(path, siteOrigin()).href;
  const images = [new URL(image || artwork[path] || '/studio-icon.png', siteOrigin()).href];
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      type,
      url: canonical,
      siteName: 'Investaplay Studios',
      images,
    },
    twitter: {
      card: path === '/games/rummybee/' ? 'summary_large_image' : 'summary',
      title,
      description,
      images,
    },
  };
}
