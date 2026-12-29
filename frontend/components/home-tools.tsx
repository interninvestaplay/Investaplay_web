'use client';

import {prepareDraft} from '@/lib/email-draft';
import {useRef,useState,type ReactNode} from 'react';
import {ArrowUpRight,ChevronLeft,ChevronRight} from 'lucide-react';
import Link from 'next/link';

export function Showcase({name,labels,children}:{name:string;labels:string[];children:ReactNode[]}){
  const [active,setActive]=useState(0);
  const tabs=useRef<HTMLDivElement>(null);
  if(!labels.length)return null;
  return <div className="showcase">
    <div role="tablist" aria-label={name} ref={tabs} onKeyDown={e=>{
      const next=({ArrowLeft:active-1,ArrowRight:active+1,Home:0,End:labels.length-1} as Record<string,number>)[e.key];
      if(next===undefined)return;
      e.preventDefault();
      const index=(next+labels.length)%labels.length;
      setActive(index);
      tabs.current?.querySelectorAll('button')[index].focus();
    }}>
      {labels.map((label,i)=><button key={label} role="tab" type="button" id={name+'-tab-'+i}
        aria-selected={i===active} tabIndex={i===active?0:-1} aria-controls={name+'-'+i} onClick={()=>setActive(i)}>{label}</button>)}
    </div>
    {children.map((child,i)=><div key={labels[i]} role="tabpanel" id={name+'-'+i} aria-labelledby={name+'-tab-'+i} hidden={i!==active}>
      {i===active&&child}
    </div>)}
  </div>;
}

export function TeamRail({children}:{children:ReactNode}){
  const rail=useRef<HTMLDivElement>(null);
  const [position,setPosition]=useState(0);
  function move(direction:number){
    const grid=rail.current?.querySelector('.people-grid');
    if(!grid)return;
    const cards=grid.querySelectorAll('article');
    if(cards.length<2)return;
    const step=cards[1].offsetLeft-cards[0].offsetLeft;
    grid.scrollBy({left:step*direction,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  return <div ref={rail} className="team-rail" onScrollCapture={event=>{
    const grid=event.target as HTMLElement;
    if(grid.classList.contains('people-grid'))setPosition(grid.scrollLeft<=1?0:grid.scrollLeft+grid.clientWidth>=grid.scrollWidth-1?2:1);
  }}>
    {children}
    <div className="rail-controls">
      <button type="button" aria-label="Previous team member" disabled={position===0} onClick={()=>move(-1)}><ChevronLeft/></button>
      <button type="button" aria-label="Next team member" disabled={position===2} onClick={()=>move(1)}><ChevronRight/></button>
    </div>
  </div>;
}

export function ProjectDraft({email,services}:{email:string;services:string[]}){
  const [draft,setDraft]=useState<ReturnType<typeof prepareDraft>>();
  return <form className="project-draft" onChange={()=>setDraft(undefined)} onSubmit={e=>{
    e.preventDefault();
    const values=new FormData(e.currentTarget);
    const subject='Project enquiry - '+values.get('service');
    const body=[values.get('description'),'','From: '+values.get('name'),'Reply to: '+values.get('email')].join('\n');
    setDraft(prepareDraft(email,subject,body));
  }}>
    <div className="form-grid">
      <label>Your name<input required name="name" autoComplete="name" maxLength={80}/></label>
      <label>Email<input required name="email" autoComplete="email" type="email" maxLength={160}/></label>
    </div>
    <label>What do you need?<select name="service"><option>Help planning a project</option>{services.map(service=><option key={service}>{service}</option>)}</select></label>
    <label>Project brief<textarea name="description" required maxLength={700} rows={3} placeholder="What should people be able to do? Include a timeline or budget if you have one."/></label>
    <div className="draft-actions">
      <button type="submit" className="button">Prepare email <ArrowUpRight size={18}/></button>
      <small>Review and send in your email app. <Link href="/play/privacy-policy/">Privacy policy</Link></small>
    </div>
    {draft&&<details open><summary role="status">{draft.manual?'Brief too long to open automatically. Copy and send it manually.':'Email app did not open?'}</summary><p>Copy this brief into an email to {email}. Attach any files before sending.</p><pre>{draft.text}</pre></details>}
  </form>;
}
