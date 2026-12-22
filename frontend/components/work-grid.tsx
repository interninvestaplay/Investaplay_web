import {WebsitePreview} from './website-preview';
import Image from 'next/image';
import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import {safeUrl,textFields,type Content} from '@/lib/content';

const covers:Record<string,string>={
  'terracrest-project-revival':'/work/land.webp',
  'terracrest-property-search':'/work/buy.webp',
  'studio-site':'/work/investaplay.webp',
};

export function WorkGrid({items}:{items:Content[]}) {
  const order=['terracrest-project-revival','ludolion','terracrest-property-search','studio-site'];
  const rank=(item:Content)=>order.includes(item.slug)?order.indexOf(item.slug):order.length;
  return <div className="work-grid">{[...items].sort((a,b)=>rank(a)-rank(b)).map((item,i)=>{
    const cover=covers[item.slug];
    const external=safeUrl(textFields(item.fields).external);
    const url='/portfolio/'+item.slug;
    return <article key={item.id}>
      {cover?<WebsitePreview src={cover} title={item.title} href={external||'/'} eager={i<2}/>:<Link href={url} className={'work-cover '+item.slug} aria-label={'View '+item.title}>
        {item.slug==='ludolion'?<div className="work-phones">{[2,3].map(n=><Image key={n} src={'/ludolion/'+n+'.webp'} width={337} height={592} alt=""/>)}</div>:item.title}
      </Link>}
      <div className="work-caption">
        <div><span className="mono">{item.category}</span>
          <h2><Link href={url}>{item.title.replace(' | ',' / ')}</Link></h2>
        </div>
        <a href={external||(item.slug==='ludolion'?'/games/ludolion/':item.slug==='studio-site'?'/':url)} aria-label={'Open '+item.title}><ArrowUpRight size={25}/></a>
      </div>
      <p>{item.summary}</p>
    </article>
  })}</div>
}
