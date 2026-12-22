'use client';
import {Careers} from '@/components/careers';
import {WorkGrid} from '@/components/work-grid';
import {useQuery} from '@/lib/use-query';
import {siteConfig} from '@/lib/content';
import Link from 'next/link';
import {Mail,Clock} from 'lucide-react';
import {entry,kinds,list,safeUrl,settings,textFields,type Collection} from '@/lib/content';
import {Cards,Cta,PlayzyFoxLogo,Intro,RichText} from '@/components/public';
import {ProductPanels} from '@/components/product-panels';
import {PublicForm} from '@/components/forms';

export default function Section({section,title}:{section:string;title:[string,string]}) {
  const query=useQuery();
  const item=entry('PAGE',section),site=settings();
  const config=textFields(site?.fields??null);
  const [label,heading]=title;
  const services=section==='contact'?list('SERVICE'):[];
  const choices=services.map(row=>({value:row.slug,label:row.title}));
  const collection=Object.hasOwn(kinds,section)?section as Collection:null;
  const search=(query.q||''),category=(query.category||'');
  const service=(query.service||'');
  const all=collection?list(kinds[collection],search,category):[];
  const categories=collection?Array.from(new Set((list(kinds[collection])).map(row=>row.category).filter(Boolean))):[];
  const tag=(query.tag||'');
  const filtered=all.filter(row=>(!service||section!=='portfolio'||(textFields(row.fields).services||'').split(',').map(name=>name.trim()).includes(service))&&(!tag||section!=='insights'||row.tags.includes(tag)));
  if(section==='careers')return <Careers jobs={filtered} categories={categories} search={search} category={category} uploads={siteConfig().uploads}/>;
  const timezone=(()=>{try{return new Intl.DateTimeFormat('en',{timeZone:config.timeZone||'Asia/Kolkata'}).resolvedOptions().timeZone;}catch{return 'Asia/Kolkata';}})();
  const work=section==='portfolio';

  const filters=collection&&['portfolio','insights'].includes(section)&&(<form key={JSON.stringify(query)} className="filter" action={'/'+section}>
      <label>Search<input name="q" defaultValue={search}/></label><label>{section==='portfolio'?'Industry':'Category'}<select name="category" defaultValue={category}><option value="">All</option>{categories.map(label=><option key={label}>{label}</option>)}</select></label>
      {section==='portfolio'&&<label>Service<select name="service" defaultValue={service}><option value="">All</option>{(list('SERVICE')).map(row=><option key={row.id} value={row.slug}>{row.title}</option>)}</select></label>}{section==='insights'&&<label>Tag<select name="tag" defaultValue={tag}><option value="">All</option>{Array.from(new Set((list('ARTICLE')).flatMap(row=>row.tags))).map(value=><option key={value}>{value}</option>)}</select></label>}<button className="button">Filter</button>{work&&<Link href="/portfolio">Reset</Link>}</form>);
  return <div className={section==='games'?'dark':work?'work-page':''}>{section==='games'&&<PlayzyFoxLogo/>}{work?<header className="wrap studio-heading">
    <div><span className="mono eyebrow">Our work</span>
      <h1>Selected work<span className="dot">.</span></h1>
    </div>
    <p>Explore the websites we launch for clients and the games we build and run ourselves.</p>
  </header>:<Intro label={section==='games'?null:label} title={item?.title||heading} summary={item?.summary}/>}
  <section className="wrap section body-section">
    {item?.body&&<RichText html={item.body}/>}
    {work?<details className="work-tools" open={!!(search||category||service)}>
      <summary>Filter projects</summary>{filters}
    </details>:filters}
    {collection&&['portfolio','games','insights'].includes(section)&&(filtered.length?(work?<WorkGrid items={filtered}/>:section==='games'?<ProductPanels items={filtered}/>:<Cards items={filtered} collection={section}/>):<p>{'No published entries match this search.'}</p>)}
    {section==='support'&&<>{all.map(row=><details key={row.id}><summary>{row.title}</summary><p>{row.summary}</p><RichText html={row.body}/></details>)}<Cta href="/contact">Contact support</Cta></>}
    {section==='contact'&&(()=>{
      const contactEmail=config.email||'investaplay@gmail.com';
      return <div className="split contact-split">
        <div className="contact-channels">
          <div className="contact-card">
            <span className="mono eyebrow"><Mail size={14} aria-hidden="true"/> Direct email</span>
            <h3><a className="text-link" href={'mailto:'+contactEmail}>{contactEmail}</a></h3>
            <p>For custom software, web &amp; mobile apps, game development, or partnership enquiries.</p>
          </div>
          {config.phone&&<div className="contact-card"><span className="mono eyebrow">Phone</span><p><a className="text-link" href={'tel:'+config.phone}>{config.phone}</a></p></div>}
          {(config.location||config.hours)&&<div className="contact-card"><span className="mono eyebrow">Studio details</span>{config.location&&<p>{config.location}</p>}{config.hours&&<p>{config.hours}</p>}</div>}
          <div className="contact-card">
            <span className="mono eyebrow"><Clock size={14} aria-hidden="true"/> What happens next</span>
            <ul className="contact-steps">
              <li>Share your goals, timeline, and budget range.</li>
              <li>We review your brief and reply via email within 1–2 business days.</li>
              <li>Pick a consultation slot or move straight to a scoped proposal.</li>
            </ul>
          </div>
          <div className="contact-links">
            <Cta href="/booking" ghost>Book a consultation</Cta>
            <Link className="text-link" href="/support">Player support ↗</Link>
            {safeUrl(config.whatsapp,['wa.me','api.whatsapp.com'])&&<a className="text-link" href={safeUrl(config.whatsapp,['wa.me','api.whatsapp.com'])}>WhatsApp ↗</a>}
            {safeUrl(config.social)&&<a className="text-link" href={safeUrl(config.social)}>Social profile ↗</a>}
          </div>
        </div>
        <div className="contact-form-panel">
          <span className="mono eyebrow">Project enquiry</span>
          <h2>Tell us about your project<span className="dot">.</span></h2>
          <PublicForm action="enquiry" services={choices} selectedService={service} brief={query.brief?.slice(0,5000)} uploads={(siteConfig()).uploads}/>
        </div>
      </div>;
    })()}
    {section==='booking'&&<PublicForm action="booking" timeZone={timezone}/>}

    {!item&&['privacy','terms'].includes(section)&&<p>For information about {section==='privacy'?'how submitted information is handled':'applicable terms'}, <Link className="text-link" href="/contact">contact the studio</Link>.</p>}
    {section==='maintenance'&&<p>Please check back shortly.</p>}
  </section></div>;
}
