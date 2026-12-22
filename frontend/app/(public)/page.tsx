import {WorkGrid} from '@/components/work-grid';
import {siteConfig} from '@/lib/content';
import {entry,list,settings,textFields} from '@/lib/content';
import {Sculpture} from '@/components/sculpture';
import {ProductPanels} from '@/components/product-panels';
import {Cards,Cta,PlayzyFoxLogo,RichText,Services,Team} from '@/components/public';
import {PublicForm} from '@/components/forms';
import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';

export default async function Home() {
  const [hero,services,games,projects,jobs,quotes,team,sections,site]=await Promise.all([
    entry('HOME','hero'),list('SERVICE'),list('GAME'),list('PROJECT'),list('JOB'),list('TESTIMONIAL'),list('TEAM'),list('HOME'),settings(),
  ]);
  const config=textFields(site?.fields??null);
  const values=textFields(hero?.fields??null);
  const bySlug=new Map(sections.map(item=>[item.slug,item]));
  const intro=bySlug.get('studio-introduction');
  const processSection=bySlug.get('development-process');
  return <>
    <section className="wrap hero">

      <div className="hero-grid" aria-hidden="true"/>
      <div className="hero-label mono">Investaplay Studios</div>
      <Sculpture/>
      <h1 className="display hero-display">{hero?<span className="hero-line"><span>{hero.title}{!/[.!?]$/.test(hero.title)&&<span className="dot">.</span>}</span></span>:<><span className="hero-line"><span>Build Beyond</span></span>{' '}<span className="hero-line"><span><span className="outline">Ordinary</span><span className="dot">.</span></span></span></>}</h1>
      <div className="hero-lower"><div><p className="lead">{hero?.summary||'We build websites, apps and custom software for businesses. We also design and run our own mobile games.'}</p>
      <div className="actions"><Cta href="/contact">{values.primaryCta||'Start a project'}</Cta><Cta href="/portfolio" ghost>{values.workCta||'Explore our work'}</Cta></div></div></div>
      <nav className="hero-paths" aria-label="Quick paths">
        <Link href="/services"><span className="route-copy"><b>For businesses</b><small>Explore design and engineering services</small></span><span className="route-arrow" aria-hidden="true"><ArrowUpRight size={17}/></span></Link>
        <Link href="/games"><span className="route-copy"><b>For players</b><small>{games.map(game=>game.title).join(' · ')||config.ecosystem||'PlayzyFox'}</small></span><span className="route-arrow" aria-hidden="true"><ArrowUpRight size={17}/></span></Link>
      </nav>
    </section>
    {intro&&<section className="wrap section"><h2>{intro.title}</h2><p className="lead">{intro.summary}</p><RichText html={intro.body}/></section>}
    <section className="wrap section home-work">
      <div className="section-head"><div><span className="mono eyebrow">Our work</span><h2>Selected projects<span className="dot">.</span></h2></div><Cta href="/portfolio" ghost>View portfolio</Cta></div>
      <WorkGrid items={projects.filter(item=>item.slug!=='studio-site').slice(0,4)}/>
    </section>
    <section className="wrap section" ><div className="section-head"><div><span className="mono eyebrow">Services</span><h2>What we do.</h2></div><Cta href="/services" ghost>All services</Cta></div><Services items={services}/></section>
    <section className="dark">
      <div className="ecosystem-split">
        <PlayzyFoxLogo/>
        <div className="ecosystem-copy">
          <h2>One ecosystem.<br/>Many ways to play.</h2>
          <p>Play a round with friends, challenge a quiz bot or join a daily contest.</p>
          <Cta href="/games" ghost>Explore the ecosystem</Cta>
        </div>
      </div>
      <div className="wrap"><ProductPanels items={games}/></div>
    </section>

    <section className="wrap section" data-reveal><span className="mono eyebrow">Development process</span><h2>{processSection?.title||'How we work.'}</h2>{processSection?.summary&&<p className="lead">{processSection.summary}</p>}{processSection?.body?<RichText html={processSection.body}/>:<div className="process">{[['Discover','Understand the goals and define the scope.'],['Design','Map the experience and establish the architecture.'],['Engineer','Build, test and refine the product.'],['Launch','Release, monitor and improve.']].map(([title,description])=><div key={title}><h3>{title}</h3><p>{description}</p></div>)}</div>}</section>
    {sections.filter(item=>!['hero','studio-introduction','development-process'].includes(item.slug)).map(item=><section className="wrap section" key={item.id}><h2>{item.title}</h2><p className="lead">{item.summary}</p><RichText html={item.body}/></section>)}
    {quotes.length>0&&<section className="wrap section"><h2>Client perspectives.</h2>{quotes.map(item=><blockquote key={item.id}><p>{item.summary}</p><cite>{item.title}</cite></blockquote>)}</section>}
    <div className="wrap home-team"><Team items={team}/><Cta href="/about" ghost>About the studio</Cta></div>
    <section className="wrap section"><div className="section-head"><h2>Build your next chapter.</h2><Cta href="/careers" ghost>Explore careers</Cta></div>{jobs.length>0&&<Cards collection="careers" items={jobs.slice(0,3)}/>}</section>
    <section className="dark section"><div className="wrap split"><div><span className="mono eyebrow">Start a project</span><h2>Have something ambitious in mind?</h2><Cta href="/booking" ghost>Book a consultation</Cta></div><PublicForm action="enquiry" services={services.map(item=>({value:item.slug,label:item.title}))} uploads={(await siteConfig()).uploads}/></div></section>
  </>;
}
