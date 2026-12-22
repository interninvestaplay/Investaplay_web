import Image from 'next/image';
import Link from 'next/link';
import {ArrowDown,ArrowUpRight} from 'lucide-react';
import {entry,list} from '@/lib/content';
import {Cta,RichText,StudioStats,Team} from '@/components/public';
import styles from './about.module.css';

export default function AboutStudio(){
  const page=entry('PAGE','about');
  return <div className={styles.about}>
    <div className={styles.masthead}>
      <header className={'wrap '+styles.intro}>
        <div>
          <span className="mono eyebrow">About the studio</span>
          <h1>Investaplay<br/>Studios<span>.</span></h1>
        </div>
        <div>
          <p>{page?.summary}</p>
          <div className={styles.links}>
            <Link href="/portfolio">See our work <ArrowUpRight/></Link>
            <a href="#why-us">Why choose us? <ArrowDown/></a>
          </div>
        </div>
      </header>
      <StudioStats/>
      <div className="wrap"><Team items={list('TEAM')} detailed/></div>
    </div>
    <section id="why-us" className={'wrap '+styles.story}>
      {page?.body&&<RichText html={page.body}/>}
      <h2>Why choose us<span>?</span></h2>
      <article>
        <Image className={styles.site} src="/work/land.webp" width={1440} height={900} alt="Terracrest Properties land and development website"/>
        <div>
          <span className="mono">Terracrest Properties</span>
          <h3>We design for the people who use your product.</h3>
          <p>For Terracrest, a home buyer and a landowner needed different starting points. We built and launched two websites. One helps people buy, sell or rent a home. The other explains land sales, joint ventures and how to revive stalled projects.</p>
          <div className={styles.links}>
            <a href="https://terracrestproperties.in/">Property search <ArrowUpRight/></a>
            <a href="https://www.terracrestproperties.com/">Land partnerships <ArrowUpRight/></a>
          </div>
        </div>
      </article>
      <article>
        <div className={styles.games}>
          <Image src="/ludolion/3.webp" width={332} height={592} alt="LudoLion game board"/>
          <Image src="/quizzyfox/home.jpeg" width={720} height={1600} alt="QuizzyFox daily quiz and game modes"/>
        </div>
        <div>
          <span className="mono">PlayzyFox</span>
          <h3>We stay involved after launch.</h3>
          <p>We built, deployed and still manage every PlayzyFox app. When we plan your product, we draw on that experience to think through updates, bug fixes and support before the first release.</p>
          <div className={styles.links}>
            <Link href="/games/ludolion">LudoLion <ArrowUpRight/></Link>
            <Link href="/games/quizzyfox">QuizzyFox <ArrowUpRight/></Link>
          </div>
        </div>
      </article>
      <div className={styles.contact}>
        <div><h3>What are you planning to build?</h3>
          <p>Tell us who it’s for and what you want them to do.</p></div>
        <div className={styles.links}><Link href="/services">Our services <ArrowUpRight/></Link><Cta href="/contact">Talk to our team</Cta></div>
      </div>
    </section>
  </div>
}
