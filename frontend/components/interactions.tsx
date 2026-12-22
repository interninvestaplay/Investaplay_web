'use client';
import {MessageCircle} from 'lucide-react';
import {askAssistant} from '@/lib/api';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';

export function PublicMotion() {
  const path=usePathname();
  const previous=useRef(path);
  const progress=useRef<HTMLDivElement>(null);
  const [transition,setTransition]=useState<string|null>(null);
  useEffect(()=>{
    const changed=previous.current!==path;
    previous.current=path;
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    if(reduce.matches)return;
    if(changed)setTransition(path);
    const main=document.querySelector('.studio-public main');
    if(!main)return;
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting){
        entry.target.classList.add('studio-reveal');
        observer.unobserve(entry.target);
      }
    },{rootMargin:'0px 0px 70px'});
    const elements=main.querySelectorAll('[data-reveal], .page-head, .body-section > .editorial-card, .game-top');
    elements.forEach(element=>observer.observe(element));
    const timer=setTimeout(()=>setTransition(null),680);
    return ()=>{observer.disconnect();clearTimeout(timer);};
  },[path]);
  useEffect(()=>{
    const query=matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
    const root=document.querySelector('.studio-public');
    if(!root)return;
    function move(event:Event){
      if(!query.matches)return;
      const e=event as PointerEvent;
      const button=(e.target as Element).closest<HTMLElement>('a.button:not(.nav-cta)');
      if(!button)return;
      const r=button.getBoundingClientRect();
      button.style.setProperty('--magnet-x',((e.clientX-r.left-r.width/2)*.11)+'px');
      button.style.setProperty('--magnet-y',((e.clientY-r.top-r.height/2)*.19)+'px');
    }
    function out(event:Event){
      const e=event as PointerEvent;
      const button=(e.target as Element).closest<HTMLElement>('a.button');
      if(!button||(e.relatedTarget instanceof Node&&button.contains(e.relatedTarget)))return;
      button.style.removeProperty('--magnet-x');button.style.removeProperty('--magnet-y');
    }
    root.addEventListener('pointermove',move,{passive:true});
    root.addEventListener('pointerout',out,{passive:true});
    return ()=>{root.removeEventListener('pointermove',move);root.removeEventListener('pointerout',out);};
  },[]);
  useEffect(()=>{
    function update(){
      const range=document.documentElement.scrollHeight-window.innerHeight;
      const fraction=range>0?Math.max(0,Math.min(1,window.scrollY/range)):0;
      if(progress.current)progress.current.style.transform='scaleX('+fraction+')';
    }
    update();
    window.addEventListener('scroll',update,{passive:true});
    window.addEventListener('resize',update);
    return ()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update);};
  },[path]);
  return <><div ref={progress} className="studio-progress" aria-hidden="true"/>{transition&&<div key={transition} className="studio-wipe" aria-hidden="true"/>}</>;
}

const quizQuestions=[
  {question:'Which planet is known as the Red Planet?',options:['Venus','Mars','Neptune'],answer:1},
  {question:'How many sides does a hexagon have?',options:['Five','Six','Seven'],answer:1},
  {question:'Which ocean is the largest?',options:['Atlantic','Indian','Pacific'],answer:2},
];
const sampleHand=['Q♥','K♥','A♥','9♣','7♦'];

export function GamePreview({slug,title}:{slug:string;title:string}) {
  const [screen,setScreen]=useState(0);
  const [race,setRace]=useState({position:0,face:0,rolls:0});
  const [question,setQuestion]=useState(0);
  const [answer,setAnswer]=useState<number|null>(null);
  const [score,setScore]=useState(0);
  const [hand,setHand]=useState<number[]>([]);
  const [meld,setMeld]=useState('');
  const labels=slug==='ludolion'?['Board','Lobby','Result']:slug==='quizzyfox'?['Question','Topics','Result']:['Table','Hand','Meld'];
  const quiz=quizQuestions[question];
  function roll(){
    const face=1+Math.floor(Math.random()*6);
    setRace(current=>({face,position:Math.min(11,(current.position===11?0:current.position)+face),rolls:current.rolls+1}));
  }
  function nextQuestion(){
    if(question===quizQuestions.length-1){setScreen(2);return;}
    setQuestion(question+1);setAnswer(null);
  }
  function resetQuiz(){setQuestion(0);setAnswer(null);setScore(0);setScreen(0);}
  return <div className={'game-art '+slug}>
    <div className="phone">
      <div className="phone-notch"/><strong>{title}</strong><span className="mono">{labels[screen]}</span>
      {slug==='ludolion'&&(screen===0?<><div className="board race-board" aria-hidden="true">{Array.from({length:12},(_,i)=><i className={i===race.position?'race-token':''} key={i}/>)}</div>
        <div className="dice-row"><span className="dice-face" aria-hidden="true" key={race.rolls}>{race.face||'–'}</span><button type="button" onClick={roll}>Roll the dice</button></div>
        <span className="game-feedback" role="status">{race.position===11?'Home! Roll again to restart.':race.face?'Rolled '+race.face+'. '+(11-race.position)+' squares to home.':'Roll to move your token.'}</span></>:<div className="screen-copy">{screen===1?'Start a practice race from the Board tab.':race.position===11?'You reached home.':'Finish a practice race to reach home.'}</div>)}
      {slug==='quizzyfox'&&(screen===0?<div className="quiz"><b>{quiz.question}</b>{quiz.options.map((name,i)=><button key={name} type="button" aria-pressed={answer===i} onClick={()=>{if(answer===null){setAnswer(i);if(i===quiz.answer)setScore(score+1);}}}>{name}</button>)}
        <span role="status">{answer===null?'':answer===quiz.answer?'Correct!':'Not quite.'}</span>{answer!==null&&<button type="button" onClick={nextQuestion}>{question===quizQuestions.length-1?'See score':'Next question'}</button>}</div>:screen===1?<div className="screen-copy">Science · Numbers · Geography</div>:<div className="quiz"><p>Score {score} / {quizQuestions.length}</p><button type="button" onClick={resetQuiz}>Play again</button></div>)}
      {slug==='rummybee'&&(screen===2?<div className="screen-copy">Select three cards of the same suit in sequence on the Table or Hand tab.</div>:<>
        <div className="rummy-hand">{sampleHand.map((card,i)=><button key={card} aria-pressed={hand.includes(i)} type="button" onClick={()=>{setHand(current=>current.includes(i)?current.filter(index=>index!==i):[...current,i]);setMeld('');}}>{card}</button>)}</div>
        <button className="meld-button" type="button" onClick={()=>setMeld(hand.length!==3?'Select exactly three cards.':hand.includes(0)&&hand.includes(1)&&hand.includes(2)?'A clean meld!':'Try three cards in sequence of the same suit.')}>Check meld</button>
        <span className="game-feedback" role="status">{meld}</span>
      </>)}
    </div>
    <div className="preview-buttons">{labels.map((label,i)=><button type="button" key={label} aria-pressed={screen===i} onClick={()=>setScreen(i)}>{label}</button>)}</div>
    <p className="mono">Concept preview</p>
  </div>;
}

export function Assistant() {
  const path=usePathname().split('/')[1];
  const compactChat=!path||path==='about'||path==='services'||path==='careers';
  const [open,setOpen]=useState(false);
  const [answer,setAnswer]=useState('');
  const [busy,setBusy]=useState(false);
  const question=useRef<HTMLInputElement>(null);
  return <div className="assistant"><button className={compactChat&&!open?'button studio-chat':'button'} title={compactChat&&!open?'Ask the studio':undefined} type="button" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'Close assistant':compactChat?<><MessageCircle aria-hidden="true"/><span className="sr-only">Ask the studio</span></>:'Ask the studio'}</button>
  {open&&<div className="assistant-panel"><p>Ask about services, games or consultations.</p><form onSubmit={async e=>{
    e.preventDefault();setBusy(true);const data=new FormData(e.currentTarget);
    try {setAnswer(await askAssistant(data));}
    catch {setAnswer('The assistant is unavailable. Contact the studio for help.');}
    finally {setBusy(false);}
  }}><label>Language<select name="language"><option>English</option><option>Hindi</option><option>Hinglish</option></select></label><label>Question<input name="question" ref={question} required minLength={2} maxLength={550}/></label><button className="button" disabled={busy}>{busy?'Sending…':'Send'}</button></form><p role="status">{answer}</p><Link className="text-link" href="/contact">Contact the studio ↗</Link></div>}</div>;
}
