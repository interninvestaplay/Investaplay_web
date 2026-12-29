import {pageMeta} from '@/lib/seo';
import {Walkthrough} from '@/components/walkthrough';
import {Snowfall} from '@/components/snowfall';
import {WorkGrid} from '@/components/work-grid';
import {gameDestinations} from '@/lib/destinations';
import {businessEmail,entry,list,textFields} from '@/lib/content';
import {HeroProducts} from '@/components/hero-products';
import {ProductPanels} from '@/components/product-panels';
import {Cards,Cta,PlayzyFoxLogo,RichText,Team} from '@/components/public';
import {ProjectDraft,Showcase,TeamRail} from '@/components/home-tools';
import Image from 'next/image';
import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import './home.css';

export const metadata = pageMeta(
  '/',
  'Web, App and Game Development',
  'Meet Investaplay Studios, explore our websites and mobile games, and talk to our team about building your next app, game or software product.',
);

const disciplines=[
  {name:'Web & design',services:['web-development','ui-ux-design','custom-software'],image:'/work/land.webp',alt:'Terracrest land and development partnerships website',example:'Terracrest',url:'https://www.terracrestproperties.com/',copy:'A landowner looking for a development partner needs a different starting point from someone buying a home. We built a separate site for each.'},
  {name:'Apps & games',services:['mobile-apps','game-development','ar-vr-development'],image:'/quizzyfox/quiz.jpeg',alt:'A timed QuizzyFox round against Nova',example:'QuizzyFox',url:gameDestinations.quizzyfox,copy:'A quiz round puts the timer, answers and lifelines on one screen. Try a round against Nova or challenge a friend.'},
  {name:'Engineering',services:['cloud-backend','api-integration','maintenance'],image:'/quizzyfox/leaderboard.jpeg',alt:'QuizzyFox rankings screen',example:'QuizzyFox leaderboard',url:gameDestinations.quizzyfox,copy:'What happens when two players finish at the same time? A leaderboard needs clear scoring rules and a reliable way to process each result once.'},
];

function ServiceVisual({item}:{item:typeof disciplines[number]}){
  const website=item.image==='/work/land.webp';
  const visual=<a className="discipline-image" href={item.url} target="_blank" rel="noopener noreferrer">
    <Image src={item.image} width={website?1440:720} height={website?900:1600} alt={item.alt}/>
    <span>{item.example} <ArrowUpRight size={16}/></span>
  </a>;
  return website?<Walkthrough poster={item.image} title={item.example}>{visual}</Walkthrough>:visual;
}

export default async function Home() {
  const [hero,services,games,projects,jobs,quotes,team,sections]=await Promise.all([
    entry('HOME','hero'),list('SERVICE'),list('GAME'),list('PROJECT'),list('JOB'),list('TESTIMONIAL'),list('TEAM'),list('HOME'),
  ]);
  const email=businessEmail();
  const values=textFields(hero?.fields??null);
  const bySlug=new Map(sections.map(item=>[item.slug,item]));
  const intro=bySlug.get('studio-introduction');
  const processSection=bySlug.get('development-process');
  return <div className="studio-home">
    <section className="wrap hero">
      <Snowfall/>
      <div className="hero-label mono">Design &amp; engineering studio</div>
      <HeroProducts/>
      <h1 className="display hero-display">{hero?<span className="hero-line"><span>{hero.title}{!/[.!?]$/.test(hero.title)&&<span className="dot">.</span>}</span></span>:<><span className="hero-line"><span>Build Beyond</span></span>{' '}<span className="hero-line"><span><span className="outline">Ordinary</span><span className="dot">.</span></span></span></>}</h1>
      <div className="hero-lower"><div><p className="lead">{hero?.summary||'We build websites, apps and custom software for businesses worldwide. We also create 2D and 3D games, AR apps and VR experiences.'}</p>
      <div className="actions"><Cta href="#start-project">{values.primaryCta||'Start a project'}</Cta><Cta href="#selected-work" ghost>{values.workCta||'Explore our work'}</Cta></div></div></div>

    </section>
    {intro&&<section className="wrap section"><h2>{intro.title}</h2><p className="lead">{intro.summary}</p><RichText html={intro.body}/></section>}

    <section id="selected-work" className="wrap section home-work">
      <div className="section-head"><h2>Selected work</h2><Cta href="/portfolio" ghost>View portfolio</Cta></div>
      <WorkGrid featured items={projects.filter(item=>['terracrest-property-search','ludolion'].includes(item.slug))}/>
    </section>
    <section className="wrap section home-services">
      <div className="section-head"><div><h2>Services</h2><p>50+ websites and 6 apps delivered.</p></div><Cta href="/services" ghost>All services</Cta></div>
      <Showcase name="services" labels={disciplines.map(d=>d.name)}>
        {disciplines.map(d=><div className="discipline" key={d.name}>
          <div>
            {d.services.map(slug=>{
              const service=services.find(item=>item.slug===slug);
              return service&&<Link key={slug} href={'/services/'+slug+'/'}>{service.title}<ArrowUpRight size={21}/></Link>;
            })}
            <p>{d.copy}</p>
          </div>
          <ServiceVisual item={d}/>
        </div>)}
      </Showcase>
    </section>
    <section className="dark home-products">
      <div className="wrap games-heading">
        <div><h2>Our games</h2><Cta href="/games" ghost>All games</Cta></div>
        <PlayzyFoxLogo/>
      </div>
      <div className="wrap">
        <Showcase name="games" labels={games.map(game=>game.title)}>
          {games.map(game=><ProductPanels key={game.id} showcase items={[game]}/>)}
        </Showcase>
      </div>
    </section>

    <section className="wrap section home-process">
      <div className="studio-aside">
        <h2>{processSection?.title||'Working with us'}</h2>
        <p>{processSection?.summary||'Each review gives you a chance to change direction before the next stage.'}</p>
        <Cta href="/about/#why-us" ghost>How we work</Cta>
      </div>
      {processSection?.body?<RichText html={processSection.body}/>:<ol className="studio-steps">
        <li><h3>A short brief</h3><p>We pick one task your users struggle with and agree on what the first release should cover.</p></li>
        <li><h3>A prototype you can try</h3><p>Try a complete task, like finding a property and booking a viewing.</p></li>
        <li><h3>A working build</h3><p>Test the product on your devices while there is still time to change it.</p></li>
        <li><h3>Launch and follow-up</h3><p>We track slow screens and failed tasks, then agree on the first fixes.</p></li>
      </ol>}
    </section>
    {sections.filter(item=>!['hero','studio-introduction','development-process'].includes(item.slug)).map(item=><section className="wrap section" key={item.id}><h2>{item.title}</h2><p className="lead">{item.summary}</p><RichText html={item.body}/></section>)}
    {quotes.length>0&&<section className="wrap section"><h2>Client perspectives.</h2>{quotes.map(item=><blockquote key={item.id}><p>{item.summary}</p><cite>{item.title}</cite></blockquote>)}</section>}
    <div className="wrap home-team">
      <TeamRail><Team items={team}/></TeamRail>
      <div className="team-links"><Cta href="/about" ghost>About the studio</Cta><Cta href="/careers" ghost>Explore careers</Cta></div>
      {jobs.length>0&&<Cards collection="careers" items={jobs.slice(0,3)}/>}
    </div>
    <section id="start-project" className="dark section home-contact">
      <div className="wrap split">
        <div>
          <h2>Tell us about your project</h2>
          <p>Start with the problem you want to solve. A few lines are enough.</p>
          <a className="project-email" href={'mailto:'+email}>{email} <ArrowUpRight size={18}/></a>
          <Cta href="/booking" ghost>Consultation options</Cta>
        </div>
        <ProjectDraft email={email} services={services.map(item=>item.title)}/>
      </div>
    </section>
  </div>;
}
