import { catalog } from './catalog';

export type Content = {
  id: string;
  kind: string;
  slug: string;
  title: string;
  summary: string;
  body: string;
  category: string;
  tags: string[];
  fields: unknown;
  seoTitle: string;
  seoDescription: string;
  published: boolean;
  publishAt: string | null;
  position: number;
  createdAt: string | null;
  updatedAt: string | null;
};
export const kinds = {
  services: 'SERVICE',
  portfolio: 'PROJECT',
  games: 'GAME',
  careers: 'JOB',
  insights: 'ARTICLE',
  support: 'FAQ',
} as const;
export type Collection = keyof typeof kinds;

export function publishedContent(
  items: readonly Content[],
  now = Number(process.env.NEXT_PUBLIC_CATALOG_TIME) || Date.now(),
) {
  return items
    .filter(
      (item) => item.published && (item.publishAt === null || Date.parse(item.publishAt) <= now),
    )
    .sort((a, b) => a.position - b.position);
}

export function list(kind: string, q = '', category = '', skip = 0, take = 50) {
  const search = q.trim().toLowerCase();
  return publishedContent(catalog)
    .filter(
      (item) =>
        item.kind === kind &&
        (!category || category === item.category) &&
        (!search ||
          [item.title, item.summary, item.body, ...item.tags]
            .join(' ')
            .toLowerCase()
            .includes(search)),
    )
    .slice(skip, skip + take);
}

export function entry(kind: string, slug: string) {
  return publishedContent(catalog).find((item) => item.kind === kind && item.slug === slug);
}
export const settings = (): Content | null => null;
export const siteConfig = () => ({ site: settings(), uploads: true, analytics: false });
export const textFields = (value: unknown) =>
  Object.fromEntries(
    Object.entries(value && typeof value === 'object' && !Array.isArray(value) ? value : {}).filter(
      (pair): pair is [string, string] => typeof pair[1] === 'string',
    ),
  );
export const businessEmail = () =>
  textFields(settings()?.fields ?? null).email || 'info@investaplay.com';

const defaultSiteOrigin = 'https://investaplay.com';

export function siteOrigin(production = process.env.NODE_ENV === 'production'): string {
  const local = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL;
  const candidates = production
    ? [process.env.PRODUCTION_SITE_URL, process.env.NEXT_PUBLIC_SITE_URL, process.env.SITE_URL]
    : [local];
  for (const raw of candidates) {
    if (!raw) continue;
    try {
      const url = new URL(raw);
      if (url.username || url.password || !['http:', 'https:'].includes(url.protocol)) continue;
      if (production) {
        const host = url.hostname.replace(/\.$/, '');
        if (
          url.protocol !== 'https:' ||
          !host.includes('.') ||
          host.includes(':') ||
          /(?:^|\.)(localhost|local|internal|lan|home|\d+)$/.test(host)
        )
          continue;
      }
      return url.origin;
    } catch {
      continue;
    }
  }
  return defaultSiteOrigin;
}

export function safeUrl(value: string | undefined, hosts?: string[]) {
  if (!value) return;
  try {
    const url = new URL(value);
    if (
      url.protocol === 'https:' &&
      !url.username &&
      !url.password &&
      (!hosts || hosts.includes(url.hostname))
    )
      return url.href;
  } catch {}
}
