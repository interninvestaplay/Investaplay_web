export const dynamic='force-static';
import type {MetadataRoute} from 'next';
import {siteOrigin} from '@/lib/content';
export default function robots():MetadataRoute.Robots {
  const root=siteOrigin();
  return {rules:{userAgent:'*',allow:'/',disallow:['/admin','/api','/booking/manage','/maintenance']},sitemap:new URL('/sitemap.xml',root).href};
}
