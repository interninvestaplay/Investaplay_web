'use client';

import {useState,type PointerEvent} from 'react';
import {Pause,Play} from 'lucide-react';
import styles from './sculpture.module.css';

// Paths follow the three pieces of the symbol in the studio wordmark.
const pieces=[
  {id:'arch',d:'M60 128 C66 128 66 137 59 139 C41 145 27 129 35 111 L68 41 C74 27 93 27 99 41 L132 111 C141 132 119 149 103 136 Q99 133 97 124 C94 117 104 114 107 119 L110 124 C114 131 125 127 121 117 L89 47 C87 41 80 41 78 47 L46 117 Q42 128 53 128 Z'},
  {id:'tip',d:'M81 56 Q83 52 86 56 L98 83 Q100 89 94 87 L77 76 Q74 74 76 69 Z'},
  {id:'play',d:'M68 86 Q68 79 74 82 L101 100 Q106 103 101 106 L74 125 Q68 128 68 121 Z'}
];

export function Sculpture(){
  const [paused,setPaused]=useState(false);
  function tilt(event:PointerEvent<HTMLDivElement>){
    if(paused||event.pointerType!=='mouse')return;
    const el=event.currentTarget;
    const box=el.getBoundingClientRect();
    el.style.setProperty('--pitch',(0.5-(event.clientY-box.top)/box.height)*22+'deg');
    el.style.setProperty('--yaw',((event.clientX-box.left)/box.width-0.5)*30+'deg');
  }
  return <div className={styles.stage} data-paused={paused} onPointerMove={tilt}
    onPointerLeave={({currentTarget})=>{currentTarget.style.removeProperty('--pitch');currentTarget.style.removeProperty('--yaw')}}>
    <div className={styles.tilt} aria-hidden="true">
    <svg viewBox="12 19 143 143" fill="none">
      <defs>
        <linearGradient id="arch-face" x1="0" y1="0" x2=".85" y2="1">
          <stop stopColor="#23e1ff"/><stop offset=".34" stopColor="#279dff"/>
          <stop offset=".72" stopColor="#644eff"/><stop offset="1" stopColor="#ba53ff"/>
        </linearGradient>
        <linearGradient id="tip-face" x2=".3" y2="1">
          <stop stopColor="#f5c4ff"/><stop offset="1" stopColor="#7843ff"/>
        </linearGradient>
        <linearGradient id="play-face" x2=".28" y2="1">
          <stop stopColor="#162892"/><stop offset=".58" stopColor="#066cda"/><stop offset="1" stopColor="#15f3ff"/>
        </linearGradient>
        <linearGradient id="rim" x2=".66" y2="1">
          <stop stopColor="#fff"/><stop offset=".52" stopColor="#8bbdff" stopOpacity=".2"/><stop offset="1" stopColor="#fff" stopOpacity=".55"/>
        </linearGradient>
        <linearGradient id="gleam">
          <stop stopColor="white" stopOpacity="0"/><stop offset=".5" stopColor="white" stopOpacity=".65"/><stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
        {pieces.map(({id,d})=><path key={id} id={'studio-'+id} d={d}/>)}
        <clipPath id="studio-mask">{pieces.map(({id})=><use key={id} href={'#studio-'+id}/>)}</clipPath>
      </defs>
      <g className={styles.symbol}>
        {pieces.map(({id})=><g key={id} className={styles[id]}>
          <use href={'#studio-'+id} y="3" fill="#312072" stroke="#5945b9" strokeWidth=".35"/>
          <use href={'#studio-'+id} y="1.6" fill="#292890"/>
          <use href={'#studio-'+id} fill={'url(#'+id+'-face)'} stroke="url(#rim)" strokeWidth=".6"/>
        </g>)}
        <use href="#studio-arch" className={styles.trace} fill="none" stroke="#d4faff" strokeWidth=".85" strokeLinecap="round" strokeDasharray="26 600"/>
        <g clipPath="url(#studio-mask)">
          <path className={styles.shine} d="M-24 20H6L-36 150H-66Z" fill="url(#gleam)"/>
        </g>
      </g>
    </svg>
    </div>
    <button className={styles.control} type="button" aria-label={paused?'Play logo animation':'Pause logo animation'} onClick={()=>setPaused(!paused)}>
      {paused?<Play size={16}/>:<Pause size={16}/>}
    </button>
  </div>
}
