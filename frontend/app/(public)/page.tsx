import {WorkGrid} from '@/components/work-grid';
import {entry,list,siteConfig,textFields} from '@/lib/content';
import {Sculpture} from '@/components/sculpture';
import {ProductPanels} from '@/components/product-panels';
import {Cards,Cta,PlayzyFoxLogo,RichText,Services,StudioStats,Team} from '@/components/public';
import {PublicForm} from '@/components/forms';
import './home.css';

export default async function Home() {
  const [hero,services,games,projects,jobs,quotes,team,sections]=await Promise.all([
    entry('HOME','hero'),list('SERVICE'),list('GAME'),list('PROJECT'),list('JOB'),list('TESTIMONIAL'),list('TEAM'),list('HOME'),
  ]);
  const values=textFields(hero?.fields??null);
  const bySlug=new Map(sections.map(item=>[item.slug,item]));
  const intro=bySlug.get('studio-introduction');
  const processSection=bySlug.get('development-process');
  return <div className="studio-home">
    <section className="wrap hero">

      <div className="hero-grid" aria-hidden="true"/>
      <div className="hero-label mono">Design &amp; engineering studio</div>
      <Sculpture/>
      <h1 className="display hero-display">{hero?<span className="hero-line"><span>{hero.title}{!/[.!?]$/.test(hero.title)&&<span className="dot">.</span>}</span></span>:<><span className="hero-line"><span>Build Beyond</span></span>{' '}<span className="hero-line"><span><span className="outline">Ordinary</span><span className="dot">.</span></span></span></>}</h1>
      <div className="hero-lower"><div><p className="lead">{hero?.summary||'We build websites, apps and custom software for businesses worldwide. We also create 2D and 3D games, AR apps and VR experiences.'}</p>
      <div className="actions"><Cta href="#start-project">{values.primaryCta||'Start a project'}</Cta><Cta href="#selected-work" ghost>{values.workCta||'Explore our work'}</Cta></div></div></div>

    </section>
    {intro&&<section className="wrap section"><h2>{intro.title}</h2><p className="lead">{intro.summary}</p><RichText html={intro.body}/></section>}
    <StudioStats/>
    <section id="selected-work" className="wrap section home-work">
      <div className="section-head"><div><span className="mono eyebrow">Our work</span><h2>Selected projects<span className="dot">.</span></h2></div><Cta href="/portfolio" ghost>View portfolio</Cta></div>
      <WorkGrid items={projects.slice(0,4)}/>
    </section>
    <section className="wrap section home-services"><div className="section-head"><div><span className="mono eyebrow">Services</span><h2>What we do.</h2></div><Cta href="/services" ghost>All services</Cta></div><Services items={services}/></section>
    <section className="dark home-products">
      <div className="ecosystem-split">
        <PlayzyFoxLogo/>
        <div className="ecosystem-copy">
          <h2>Games by<br/>Investaplay<span className="dot">.</span></h2>
          <p>Play a round with friends, challenge a quiz bot or join a daily contest.</p>
          <Cta href="/games" ghost>Explore all games</Cta>
        </div>
      </div>
      <div className="wrap"><ProductPanels items={games}/></div>
    </section>

    <section className="wrap section home-process" data-reveal><span className="mono eyebrow">Development process</span><h2>{processSection?.title||'How we work.'}</h2>{processSection?.summary&&<p className="lead">{processSection.summary}</p>}{processSection?.body?<RichText html={processSection.body}/>:<div className="process">{[['Discover','We agree on who the product serves, what it needs to do and how to measure success.'],['Design','You review a prototype and try the key flows before development begins.'],['Build','We develop the product in stages and test it across devices.'],['Launch','We release the product, monitor performance and plan improvements with you.']].map(([title,description])=><div key={title}><h3>{title}</h3><p>{description}</p></div>)}</div>}</section>
    {sections.filter(item=>!['hero','studio-introduction','development-process'].includes(item.slug)).map(item=><section className="wrap section" key={item.id}><h2>{item.title}</h2><p className="lead">{item.summary}</p><RichText html={item.body}/></section>)}
    {quotes.length>0&&<section className="wrap section"><h2>Client perspectives.</h2>{quotes.map(item=><blockquote key={item.id}><p>{item.summary}</p><cite>{item.title}</cite></blockquote>)}</section>}
    <div className="wrap home-team"><Team items={team}/><Cta href="/about" ghost>About the studio</Cta></div>
    <section className="wrap section home-careers"><div className="section-head"><h2>Join our team.</h2><Cta href="/careers" ghost>Explore careers</Cta></div>{jobs.length>0&&<Cards collection="careers" items={jobs.slice(0,3)}/>}</section>
    <section id="start-project" className="dark section home-contact"><div className="wrap split"><div><span className="mono eyebrow">Start a project</span><h2>What would you like to build?</h2><p>Tell us about your goals, your audience and when you?d like to launch.</p><p className="home-demo">Preview only. Enquiries and bookings are currently neither sent nor saved.</p><Cta href="/booking" ghost>Book a consultation</Cta></div><PublicForm action="enquiry" services={services.map(item=>({value:item.slug,label:item.title}))} uploads={(await siteConfig()).uploads}/></div></section>
  </div>;
}
