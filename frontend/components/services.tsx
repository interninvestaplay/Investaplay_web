import {gameDestinations} from '@/lib/destinations';
import Link from 'next/link';
import {ArrowLeft,ArrowUpRight,Blocks,Braces,Cloud,Gamepad2,Headset,PanelsTopLeft,PenTool,Plus,Smartphone,Wrench,type LucideIcon} from 'lucide-react';
import {list,textFields,type Content} from '@/lib/content';
import styles from './services.module.css';

type Offer={icon:LucideIcon;color:string;goal:string;reason:string;example?:[string,string]};
const offers:Record<string,Offer>={
  'custom-software':{
    icon:Braces,color:'#5038b5',goal:'Replace spreadsheet handoffs with one shared tool.',
    reason:'We start with a task your team repeats, like approving an order. We map who enters data, who checks it and what happens when something goes wrong. That gives you a clear scope for a first version your team can use.'
  },
  'mobile-apps':{
    icon:Smartphone,color:'#0855a5',goal:'Take your app from the first screen to the app store.',
    reason:'We built, released and still manage QuizzyFox. That experience shapes how we plan your app, from the first session on a small screen to testing an update for people who already use it.',
    example:[gameDestinations.quizzyfox,'See QuizzyFox']
  },
  'web-development':{
    icon:PanelsTopLeft,color:'#006453',goal:'Help visitors find what they need and take the next step.',
    reason:'We built two sites for Terracrest Properties. One helps people find a home. The other connects landowners with development partners. We design your navigation around what your own visitors come to do.',
    example:['/portfolio?category=Real%20Estate','See both Terracrest sites']
  },
  'ui-ux-design':{
    icon:PenTool,color:'#873369',goal:'Test how a product works before you build it.',
    reason:'Our designers and developers work through the same screens together. We can prototype a complete task, including empty screens and error messages, so you can spot confusing steps before development begins.',
    example:[gameDestinations.quizzyfox,'QuizzyFox on Google Play']
  },
  'game-development':{
    icon:Gamepad2,color:'#5634a2',goal:'Turn your idea into a playable 2D or 3D game.',
    reason:'We built LudoLion for friends sharing a phone and for players competing online. Those modes need different turn controls and feedback. We can help you test the rules and pacing of your game before adding more modes.',
    example:[gameDestinations.ludolion,'Explore LudoLion']
  },
  'ar-vr-development':{
    icon:Headset,color:'#006b78',goal:'Let people try a product or explore a space in 3D.',
    reason:'With augmented reality (AR), customers can use a phone camera to see how a product fits in their room. With virtual reality (VR), they can walk through a space using a headset. We design the controls and test the experience on the devices your audience uses.'
  },
  'cloud-backend':{
    icon:Cloud,color:'#125979',goal:'Keep your product running as usage grows.',
    reason:'We plan around the busiest moments in your product. For a quiz, that could mean many players submitting answers at once. We use those scenarios to decide what to cache, what to store and which performance signals to monitor.'
  },
  'api-integration':{
    icon:Blocks,color:'#904019',goal:'Keep data in sync across the tools you already use.',
    reason:'We map which system owns each record and how updates should travel. If a connection drops halfway through an order, we plan how to retry it without creating a duplicate and how your team can spot a failed sync.'
  },
  maintenance:{
    icon:Wrench,color:'#384d88',goal:'Fix issues and keep releases moving after launch.',
    reason:'We still manage every PlayzyFox app we launched. We bring that experience to your release cycle by checking which issues affect customers most, testing fixes against existing features and monitoring the release.',
    example:['/games','See our games']
  }
};

function Reason({item,full=false}:{item:Content;full?:boolean}){
  const {reason,example}=offers[item.slug];
  const Heading=full?'h2':'h3';
  return <div className={styles.reason}>
    <div>
      <Heading>Why choose us?</Heading>
      <p>{reason}</p>
      {example&&<Link className="studio-action" href={example[0]} target={example[0].startsWith('https:')?'_blank':undefined} rel="noopener noreferrer">{example[1]} <ArrowUpRight/></Link>}
    </div>
    <div>
      <Heading>What we cover</Heading>
      <ul>{textFields(item.fields).capabilities?.split(',').map(label=><li key={label}>{label}</li>)}</ul>
      <Link className="studio-action" href={full?'/contact?service='+item.slug:'/services/'+item.slug}>
        {full?'Discuss your project':'Explore service'} <ArrowUpRight/>
      </Link>
    </div>
  </div>;
}

export function ServiceList({items}:{items:Content[]}){
  return <div className={styles.directory}>{items.map(item=>{
    const offer=offers[item.slug];
    if(!offer)return <Link key={item.id} href={'/services/'+item.slug}>{item.title}</Link>;
    const Icon=offer.icon;
    return <details key={item.id} name="services" style={{'--tone':offer.color} as React.CSSProperties}>
      <summary>
        <Icon aria-hidden="true"/>
        <span>{item.title}</span>
        <small>{offer.goal}</small>
        <Plus className={styles.toggle} aria-hidden="true"/>
      </summary>
      <Reason item={item}/>
    </details>
  })}</div>
}

export function ServicesPage({items}:{items:Content[]}){
  return <>
    <header className={styles.hero}>
      <div className="wrap">
        <div><span className="mono eyebrow">Our services</span>
          <h1>What we do<span>.</span></h1>
          <p>Bring us a product idea, a workflow that slows you down or an app that needs a new team. We can help you decide what to build next.</p>
        </div>
        <svg viewBox="0 0 440 250" aria-hidden="true" fill="none">
          {Array.from({length:18},(_,i)=><rect key={i} x={45+i*10} y={45} width="160" height="160" rx="32" transform={'rotate('+(i*4-32)+' '+(125+i*10)+' 125)'} stroke={'hsl('+(188+i*4)+' 92% 73%)'} strokeWidth="2"/>)}
        </svg>
      </div>
    </header>
    <section className={'wrap '+styles.index}>
      <div className={styles.bar}><h2>Explore our services</h2><Link className="studio-action" href="/portfolio">View our work <ArrowUpRight/></Link></div>
      <ServiceList items={items}/>
    </section>
  </>;
}

export function ServicePage({item}:{item:Content}){
  const offer=offers[item.slug];
  if(!offer)return <h1>{item.title}</h1>;
  const Icon=offer.icon;
  const related=list('SERVICE','',item.category).filter(row=>row.slug!==item.slug);
  return <div className={styles.detail} style={{'--tone':offer.color} as React.CSSProperties}>
    <header><div className="wrap">
      <Link className="studio-action on-dark leading-icon" href="/services"><ArrowLeft/> All services</Link>
      <Icon aria-hidden="true"/>
      <h1>{item.title}</h1><p>{offer.goal}</p>
    </div></header>
    <section className="wrap">
      <Reason item={item} full/>
      {related.length>0&&<div className={styles.more}><h2>Related services</h2><ServiceList items={related}/></div>}
    </section>
  </div>
}
