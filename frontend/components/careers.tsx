import Image from 'next/image';
import Link from 'next/link';
import {ArrowLeft,ArrowDown,ArrowUpRight,MapPin,SlidersHorizontal} from 'lucide-react';
import {textFields,type Content} from '@/lib/content';
import {PublicForm} from './forms';
import {RichText} from './public';
import styles from './careers.module.css';

function Application({job}:{job?:Content}){
  return <section className={styles.application} id="application">
    <div>
      <span className="mono eyebrow">Applications</span>
      <h2>{job?'Your application':'General enquiries'}</h2>
      <p>Pick one project you know well. Tell us what you worked on, a decision you made and what changed as a result.</p>
      <Link className="studio-action" href="/portfolio">Explore our projects <ArrowUpRight size={17}/></Link>
    </div>
    <details>
      <summary>Preview the application form</summary>
      <p><strong>Demo only.</strong> Nothing is sent or saved. Please use sample details and a test PDF.</p>
      <PublicForm action="application" jobSlug={job?.slug}/>
    </details>
  </section>
}

export function Careers({jobs,categories,search,category,uploads}:{jobs:Content[];categories:string[];search:string;category:string;uploads:boolean}){
  return <div className={styles.page}>
    <header className={styles.hero}>
      <div className="wrap">
        <div>
          <span className="mono eyebrow">Careers at Investaplay</span>
          <h1>Work with us<span>.</span></h1>
          <p>We build software for clients and run our own mobile games. Meet the people behind the studio and explore the work we do.</p>
          <div className={styles.links}>
            <a className="studio-action on-dark" href="#roles">Explore roles <ArrowDown size={18}/></a>
            <Link className="studio-action on-dark" href="/about#team">Meet the team <ArrowUpRight size={18}/></Link>
          </div>
        </div>
        <div className={styles.photos} aria-hidden="true">
          {['rajesh','rohit','vishal','manish','najmul'].map(name=><Image key={name} src={'/team/'+name+'.webp'} width={600} height={900} alt="" priority/>)}
        </div>
      </div>
    </header>
    <div className="wrap">
      <section id="roles" className={styles.roles}>
        <div className={styles.bar}>
          <h2>Studio roles</h2>
          <details open={!!(search||category)}>
            <summary><SlidersHorizontal size={17}/> Filter roles</summary>
            <form action="/careers/#roles" key={search+category}>
              <label>Search<input type="search" name="q" defaultValue={search} placeholder="Job title"/></label>
              <label>Department<select name="category" defaultValue={category}><option value="">All departments</option>
                {categories.map(c=><option key={c}>{c}</option>)}
              </select></label>
              <button className="button">Filter</button>
              <Link href="/careers/#roles">Reset</Link>
            </form>
          </details>
        </div>
        {jobs.map(job=><Link href={'/careers/'+job.slug} key={job.id} className={styles.role}>
          <div><span className="mono">{job.category}</span><h3>{job.title}</h3></div>
          <span><MapPin size={17}/>{textFields(job.fields).location||'Location to be confirmed'}</span>
          {job.summary.startsWith('Sample opening')&&<small>Sample role</small>}
          <ArrowUpRight aria-label="View role"/>
        </Link>)}
        {!jobs.length&&<p>{search||category?'No roles match these filters.':'There are no roles listed right now.'}</p>}
        {jobs.length>0&&jobs.every(job=>job.summary.startsWith('Sample opening'))&&<p>These examples show the kind of work we do. We have no active openings listed here.</p>}
      </section>
      {uploads?<Application/>:<Link href="/contact">Contact the studio</Link>}
    </div>
  </div>
}

export function CareerDetail({job,uploads}:{job:Content;uploads:boolean}){
  const fields=textFields(job.fields);
  return <div className={styles.page}>
    <header className={styles.hero}><div className="wrap">
      <div><Link className="studio-action on-dark leading-icon" href="/careers/#roles"><ArrowLeft/> Back to careers</Link>
        <h1>{job.title}<span>.</span></h1>
        <p>{job.category} {fields.location&&' / '+fields.location} {fields.employment&&' / '+fields.employment}</p>
      </div>
      <div><p>{job.summary}</p>
        {job.summary.startsWith('Sample opening')&&<strong>This role is an example. Applications are closed.</strong>}
      </div>
    </div></header>
    <div className="wrap">
      {job.body&&<RichText html={job.body}/>}
      {job.slug==='unity-developer'&&<section className={styles.roles}>
        <h2>Inside the work</h2>
        <p>Take LudoLion. Friends can share a phone or play online. A Unity developer working on a game like this needs to show whose turn it is, keep the board in sync and make each move easy to follow on a small screen.</p>
        <Link className="studio-action" href="/games/ludolion">Explore LudoLion <ArrowUpRight size={17}/></Link>
      </section>}
      {uploads?<Application job={job}/>:<Link href="/contact">Ask about this role</Link>}
    </div>
  </div>
}
