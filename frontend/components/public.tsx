import {isMediaUrl} from '@/lib/api';
import Link from 'next/link';
import Image from 'next/image';
import sanitizeHtml from 'sanitize-html';
import type {Content} from '@/lib/content';
import {ArrowUpRight} from 'lucide-react';
import {safeUrl,textFields} from '@/lib/content';

export function Cta({href,children,ghost=false}:{href:string;children:React.ReactNode;ghost?:boolean}) {
  return <Link className={'button'+(ghost?' ghost':'')} href={href}>{children} <ArrowUpRight size={16}/></Link>;
}
export function StudioStats() {
  return <section className="wrap" aria-label="Studio track record">
    <div className="studio-stats">
      <div className="studio-reach">
        <h2 className="mono">Our track record</h2>
        <Link href="/about/#why-us">How we work <ArrowUpRight size={17}/></Link>
      </div>
      <div className="studio-deliveries">
        <Link href="/portfolio/terracrest-property-search/">
          <div><strong>50<span>+</span></strong>
            <p>Premium websites delivered worldwide</p>
            <small>Explore Terracrest Properties <ArrowUpRight size={16}/></small>
          </div>
          <div className="studio-sample"><Image src="/work/buy.webp" width={1440} height={900} alt=""/></div>
        </Link>
        <Link href="/portfolio/ludolion/">
          <div><strong>6</strong>
            <p>Apps delivered</p>
            <small>Explore LudoLion <ArrowUpRight size={16}/></small>
          </div>
          <div className="studio-sample studio-screens">{[2,3].map(n=><Image key={n} src={'/ludolion/'+n+'.webp'} width={337} height={592} alt=""/>)}</div>
        </Link>
      </div>
    </div>
  </section>;
}

export function PlayzyFoxLogo() {
  return <div className="fox-art">
    <picture>
      <source type="image/webp" srcSet="/playzyfox-800.webp 800w, /playzyfox.webp 1774w" sizes="(max-width:820px) 92vw, 50vw"/>
      <Image src="/playzyfox.webp" alt="PlayzyFox" width={1774} height={887} unoptimized/>
    </picture>
  </div>;
}
export function Intro({label,title,summary}:{label:React.ReactNode;title:string;summary?:string}) {
  return <section className="wrap page-head">{typeof label==="string"?<span className="mono eyebrow">{label}</span>:label}<h1 className="display">{title}{!/[.!?]$/.test(title)&&<span className="dot">.</span>}</h1>{summary&&<p className="lead">{summary}</p>}</section>;
}
export function RichText({html}:{html:string}) {
  const safe=sanitizeHtml(html,{allowedTags:['p','br','strong','em','h2','h3','h4','a','ul','ol','li','blockquote','pre','code'],allowedAttributes:{a:['href','title']},allowedSchemes:['https','mailto'],allowProtocolRelative:false});
  return <div className="rich" dangerouslySetInnerHTML={{__html:safe}}/>;
}
export {ServiceList as Services} from './services';
export function Cards({items,collection}:{items:Content[];collection:string}) {
  return <div className="card-grid">{items.map(item=>{
    const fields=textFields(item.fields);
    return <Link key={item.id} href={'/'+collection+'/'+item.slug} className={'editorial-card '+(collection==='games'?item.slug:'')}>
      {collection==='games'?<div className="game-emblem" aria-hidden="true">{item.slug==='ludolion'?'♜':item.slug==='quizzyfox'?'?':'♣'}</div>:
      fields.image&&isMediaUrl(fields.image)?<Image className="card-image" src={fields.image} alt={fields.imageAlt||item.title} width={800} height={500} sizes="(max-width: 670px) 100vw, 33vw"/>:null}
      <span className="mono">{item.category}</span><h3>{item.title}</h3><p>{item.summary}</p><ArrowUpRight size={24}/>
    </Link>;
  })}</div>;
}
export function DetailFields({fields,skip=[]}:{fields:Record<string,string>;skip?:string[]}) {
  const labels:Record<string,string>={client:'Client',industry:'Industry',challenge:'Business challenge',solution:'Solution',process:'Process',capabilities:'Capabilities',technologies:'Technology stack',benefits:'Benefits',industries:'Industries',timeline:'Timeline',outcomes:'Outcomes',results:'Results',testimonial:'Client testimonial',features:'Features',experience:'Experience',location:'Location',employment:'Employment type',department:'Department',author:'Author'};
  return <dl className="facts">{Object.entries(labels).filter(([key])=>fields[key]&&!skip.includes(key)).map(([key,label])=><div key={key}><dt className="mono">{label}</dt><dd>{fields[key]}</dd></div>)}{safeUrl(fields.external)&&<div><dt className="mono">Project link</dt><dd><a className="text-link" href={safeUrl(fields.external)}>Visit project ↗</a></dd></div>}</dl>;
}
export function JsonLd({value}:{value:Record<string,unknown>}) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(value).replace(/</g,'\\u003c')}}/>;
}

const coreTeam = [
  {name:'Rajesh Chaudhary', linkedin:'https://www.linkedin.com/in/rajeshchaudhary12/', role:'CEO & Founder', photo:'/team/rajesh.webp', position:'50% 50%'},
  {name:'Rohit Kumar', linkedin:'https://www.linkedin.com/in/rohit-kumar-51749b175/', role:'Lead Software Developer', photo:'/team/rohit.webp', position:'50% 45%'},
  {name:'Vishal Yadav', linkedin:'https://www.linkedin.com/in/vishal-yadav-050b39188/', role:'Senior Unity Developer', photo:'/team/vishal.webp', position:'50% 10%'},
  {name:'Najmul Ansari', linkedin:'https://www.linkedin.com/in/niet-najmul071/', role:'Developer & Designer', photo:'/team/najmul.webp', position:'50% 42%'},
  {name:'Manish Pandey', linkedin:'https://www.linkedin.com/in/manish-pandey-22b200250/', role:'Software Developer', photo:'/team/manish.webp', position:'50% 25%'},
];

export function Team({items,detailed=false}:{items:Content[];detailed?:boolean}) {
  const byName = new Map(items.map(item=>[item.title.trim().toLowerCase(),item]));
  const profiles = coreTeam.map(profile=>{
    const key=profile.name.toLowerCase();
    const member=byName.get(key);
    byName.delete(key);
    return {...profile,member};
  });
  for(const member of byName.values()){
    profiles.push({name:member.title,role:'',photo:'',position:'',linkedin:'',member});
  }
  return <section id="team" className="section studio-team">
    <h2>Core Team<span className="dot">.</span></h2>
    <div className="people-grid">{profiles.map(({name,role,photo,position,linkedin:profileLinkedIn,member})=>{
      const fields=textFields(member?.fields??null);
      const uploaded=isMediaUrl(fields.image||'');
      const src=uploaded?fields.image:photo;
      const linkedin=safeUrl(fields.linkedin,['linkedin.com','www.linkedin.com'])||profileLinkedIn;
      return <article key={name} tabIndex={src?0:undefined} aria-label={name}>
        {src ? <Image unoptimized src={src} alt={uploaded&&fields.imageAlt||name} width={640} height={640} style={{objectPosition:uploaded?undefined:position}}/>
          : <div className="portrait-initials" aria-hidden="true">{name.trim().split(/\s+/).slice(0,2).map(word=>word[0]).join('')}</div>}
        <h3>{name}</h3>
        <strong>{fields.role||member?.category||role}</strong>
        {linkedin&&<p><a className="text-link" href={linkedin} aria-label={name+" on LinkedIn"}>
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
            <rect width="24" height="24" rx="1.8" fill="#0A66C2"/>
            <path fill="white" d="M3.55 9h3.56v11.45H3.55zM5.33 3.31a2.06 2.06 0 1 1 0 4.12 2.06 2.06 0 0 1 0-4.12zM9.34 9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34z"/>
          </svg> LinkedIn
        </a></p>}
        {member?.summary&&<p>{member.summary}</p>}
        {detailed&&member?.body&&<RichText html={member.body}/>}
      </article>;
    })}</div>
  </section>;
}
