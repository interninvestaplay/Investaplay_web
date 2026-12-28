import {catalog} from './catalog';

export type Content={
  id:string; kind:string; slug:string; title:string; summary:string; body:string;
  category:string; tags:string[]; fields:unknown; seoTitle:string; seoDescription:string;
  published:boolean; publishAt:string|null; position:number; createdAt:string; updatedAt:string;
};
export const kinds = {
  services:'SERVICE', portfolio:'PROJECT', games:'GAME', careers:'JOB', insights:'ARTICLE', support:'FAQ',
} as const;
export type Collection = keyof typeof kinds;

export const list=(kind:string,q='',category='',skip=0,take=50)=>
  catalog.filter(item=>item.kind===kind&&(!category||category===item.category)&&
    [item.title,item.summary,item.body,...item.tags].join(' ').toLowerCase().includes(q.trim().toLowerCase())).slice(skip,skip+take);
export const entry=(kind:string,slug:string)=>catalog.find(item=>item.kind===kind&&item.slug===slug);
export const settings=():Content|null=>null;
export const siteConfig=()=>({site:settings(),uploads:true,analytics:false});
export const textFields = (value: unknown) => Object.fromEntries(
  Object.entries(value && typeof value === 'object' && !Array.isArray(value) ? value : {}).filter((pair): pair is [string,string] => typeof pair[1] === 'string')
);
export const businessEmail=()=>textFields(settings()?.fields??null).email||'info@investaplay.com';

const defaultSiteOrigin = 'https://investaplay.com';

export function siteOrigin(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL;
  if (!raw) return defaultSiteOrigin;
  try {
    const url = new URL(raw);
    if (url.protocol === 'http:' || url.protocol === 'https:') return url.origin;
  } catch {}
  return defaultSiteOrigin;
}

export function safeUrl(value: string | undefined, hosts?: string[]) {
  if (!value) return;
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && !url.username && !url.password && (!hosts || hosts.includes(url.hostname))) return url.href;
  } catch {}
}
