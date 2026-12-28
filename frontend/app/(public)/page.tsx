import {Snowfall} from '@/components/snowfall';
import {WorkGrid} from '@/components/work-grid';
import {entry,list,siteConfig,textFields} from '@/lib/content';
import {Sculpture} from '@/components/sculpture';
import {ProductPanels} from '@/components/product-panels';
import {Cards,Cta,PlayzyFoxLogo,RichText,Services,Team} from '@/components/public';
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
      <Snowfall/>
      <div className="hero-grid" aria-hidden="true"/>
      <div className="hero-label mono">Design &amp; engineering studio</div>
      <Sculpture/>
      <h1 className="display hero-display">{hero?<span className="hero-line"><span>{hero.title}{!/[.!?]$/.test(hero.title)&&<span className="dot">.</span>}</span></span>:<><span className="hero-line"><span>Build Beyond</span></span>{' '}<span className="hero-line"><span><span className="outline">Ordinary</span><span className="dot">.</span></span></span></>}</h1>
      <div className="hero-lower"><div><p className="lead">{hero?.summary||'We build websites, apps and custom software for businesses worldwide. We also create 2D and 3D games, AR apps and VR experiences.'}</p>
      <div className="actions"><Cta href="#start-project">{values.primaryCta||'Start a project'}</Cta><Cta href="#selected-work" ghost>{values.workCta||'Explore our work'}</Cta></div></div></div>

    </section>
    {intro&&<section className="wrap section"><h2>{intro.title}</h2><p className="lead">{intro.summary}</p><RichText html={intro.body}/></section>}

    <section id="selected-work" className="wrap section home-work">
      <div className="section-head"><h2>Selected work</h2><Cta href="/portfolio" ghost>View portfolio</Cta></div>
      <WorkGrid items={projects.slice(0,4)}/>
    </section>
    <section className="wrap section home-services">
      <div className="studio-aside">
        <h2>Services</h2>
        <p>Our team has shipped 50+ websites and 6 apps. We also maintain products after launch, from store updates to backend fixes.</p>
        <Cta href="/services" ghost>All services</Cta>
      </div>
      <Services items={services}/>
    </section>
    <section className="dark home-products">
      <div className="wrap games-heading">
        <div><h2>Our games</h2><Cta href="/games" ghost>All games</Cta></div>
        <PlayzyFoxLogo/>
      </div>
      <div className="wrap"><ProductPanels showcase items={games}/></div>
    </section>

    <section className="wrap section home-process">
      <div className="studio-aside">
        <h2>{processSection?.title||'Working with us'}</h2>
        <p>{processSection?.summary||'Here?s what you?ll see along the way, from our first conversation to release.'}</p>
        <Cta href="/about/#why-us" ghost>How we work</Cta>
      </div>
      {processSection?.body?<RichText html={processSection.body}/>:<ol className="studio-steps">
        <li><h3>A short brief</h3><p>Show us a task people struggle with today. Together we decide what the first release needs to do and what can wait.</p></li>
        <li><h3>A prototype you can try</h3><p>Walk through the main screens. For a property site, that might mean going from a search result to booking a viewing.</p></li>
        <li><h3>A working build</h3><p>Try the product on your own devices as we build it. We use your feedback to refine the details before release.</p></li>
        <li><h3>Launch and follow-up</h3><p>After release, we check performance and review where people get stuck. That helps us decide what to fix first.</p></li>
      </ol>}
    </section>
    {sections.filter(item=>!['hero','studio-introduction','development-process'].includes(item.slug)).map(item=><section className="wrap section" key={item.id}><h2>{item.title}</h2><p className="lead">{item.summary}</p><RichText html={item.body}/></section>)}
    {quotes.length>0&&<section className="wrap section"><h2>Client perspectives.</h2>{quotes.map(item=><blockquote key={item.id}><p>{item.summary}</p><cite>{item.title}</cite></blockquote>)}</section>}
    <div className="wrap home-team">
      <Team items={team}/>
      <div className="team-links"><Cta href="/about" ghost>About the studio</Cta><Cta href="/careers" ghost>Explore careers</Cta></div>
      {jobs.length>0&&<Cards collection="careers" items={jobs.slice(0,3)}/>}
    </div>
    <section id="start-project" className="dark section home-contact"><div className="wrap split"><div><h2>Tell us about your project</h2><p>What are you making, who will use it and when do you need it? A rough outline is enough.</p><p className="home-demo">Preview only. This site doesn?t send or save enquiries or bookings.</p><Cta href="/booking" ghost>Book a consultation</Cta></div><PublicForm action="enquiry" services={services.map(item=>({value:item.slug,label:item.title}))} uploads={(await siteConfig()).uploads}/></div></section>
  </div>;
}
