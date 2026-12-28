import Link from 'next/link';
import {ArrowDown,ArrowUpRight} from 'lucide-react';
import {entry,list} from '@/lib/content';
import {RichText,Team} from '@/components/public';
import {ProjectStory} from './project-story';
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
          <a className={styles.jump} href="#why-us">Inside our work <ArrowDown size={18}/></a>
        </div>
      </header>
      <div className="wrap">
        <Team items={list('TEAM')} detailed/>
        <div className={styles.record}>
          <span><b>50+</b> Websites delivered</span>
          <span><b>6</b> Apps delivered</span>
          <Link href="/portfolio/" className="studio-action on-dark">Our work <ArrowUpRight/></Link>
        </div>
      </div>
    </div>
    <section id="why-us" className={'wrap '+styles.story}>
      {page?.body&&<RichText html={page.body}/>}
      <h2>Inside our work<span>.</span></h2>
      <ProjectStory series="web"/>
      <ProjectStory series="games"/>
      <div className={styles.contact}>
        <div><h3>Have a project in mind?</h3>
          <p>Send us a rough brief, a sketch or a link to what you have today.</p></div>
        <Link className="studio-action" href="/contact/">Start a project <ArrowUpRight/></Link>
      </div>
    </section>
  </div>
}
