import {WebsitePreview} from './website-preview';
import Image from 'next/image';
import {projectUrl} from '@/lib/destinations';
import {ArrowUpRight} from 'lucide-react';
import {textFields,type Content} from '@/lib/content';

export function isApp(item:Content){
  return (textFields(item.fields).services||'').split(',').some(name=>name.trim()==='mobile-apps');
}

const covers:Record<string,string>={
  'terracrest-project-revival':'/work/land.webp',
  'terracrest-property-search':'/work/buy.webp',
  'studio-site':'/work/investaplay.webp',
};

export function WorkGrid({items,featured=false}:{items:Content[];featured?:boolean}) {
  const order=['terracrest-project-revival','ludolion','terracrest-property-search','quizzyfox','studio-site','rummybee'];
  const rank=(item:Content)=>order.includes(item.slug)?order.indexOf(item.slug):order.length;
  return <div className="work-grid">{[...items].sort((a,b)=>rank(a)-rank(b)).map((item,i)=>{
    const cover=covers[item.slug];
    const upcoming=item.slug==='rummybee';
    const url=projectUrl(item);
    const action=upcoming?'Release details':isApp(item)?'Google Play':'Visit website';
    const title=item.title.replace(' | ',' / ');
    return <article className="project-entry" key={item.id}>
      {cover?<WebsitePreview src={cover} title={item.title} eager={i<2}/>:<div className={'work-cover '+item.slug}>
        {item.slug==='ludolion'?<div className="work-phones">{(featured?[1,4]:[2,3]).map(n=><Image key={n} src={'/ludolion/'+n+'.webp'} width={337} height={592} alt="" loading={i<2?'eager':'lazy'} decoding={i<2?'sync':'async'}/>)}</div>:
          item.slug==='quizzyfox'?<div className="work-phones">{['home','quiz'].map(screen=><Image key={screen} src={'/quizzyfox/'+screen+'.jpeg'} width={720} height={1600} alt="" loading={i<2?'eager':'lazy'} decoding={i<2?'sync':'async'}/>)}</div>:
          upcoming?<Image src="/rummybee.jpeg" width={1280} height={720} alt="" loading={i<2?'eager':'lazy'} decoding={i<2?'sync':'async'}/>:item.title}
      </div>}
      <div className="work-caption">
        <div><span className="mono">{item.category}</span>
          <h2>{url?<a href={url} target={url.startsWith('/')?undefined:'_blank'} rel="noopener noreferrer" aria-label={title+' - '+action}>{title}</a>:title}</h2>
        </div>
        {url&&<span className="project-open" aria-hidden="true">{action}<ArrowUpRight size={17}/></span>}
      </div>
      <p>{item.summary}</p>
    </article>
  })}</div>
}
