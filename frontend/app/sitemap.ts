import type {MetadataRoute} from 'next';
import {kinds,list,siteOrigin} from '@/lib/content';
export const dynamic='force-static';
export default async function sitemap():Promise<MetadataRoute.Sitemap> {
  const root=siteOrigin();
  const urls=await Promise.all(Object.entries(kinds).map(async ([section,kind])=>(await list(kind,'','',0,1000)).filter(()=>section!=='support').map(item=>({url:new URL('/'+section+'/'+item.slug,root).href,lastModified:item.updatedAt}))));
  return ['','about','services','portfolio','games','careers','insights','contact','booking','support','privacy','terms'].map(path=>({url:new URL('/'+path,root).href})).concat(urls.flat());
}
