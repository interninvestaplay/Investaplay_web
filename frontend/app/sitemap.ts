import type { MetadataRoute } from 'next';
import { teamProfiles } from '@/lib/team';
import { kinds, list, siteOrigin } from '@/lib/content';
import { descriptions } from '@/lib/seo';
import policies from '@/lib/player-pages.json';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const root = siteOrigin();
  const paths = [
    '/',
    ...Object.keys(descriptions)
      .filter((section) => section !== 'maintenance')
      .map((section) => '/' + section + '/'),
    ...teamProfiles().map(({ slug }) => '/team/' + slug + '/'),
    ...Object.keys(policies).map((topic) => '/play/' + topic + '/'),
    ...Object.entries(kinds).flatMap(([section, kind]) =>
      section === 'portfolio' || section === 'support'
        ? []
        : list(kind, '', '', 0, Infinity).map((item) => '/' + section + '/' + item.slug + '/'),
    ),
  ];
  return paths.map((path) => ({ url: new URL(path, root).href }));
}
