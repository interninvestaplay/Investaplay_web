'use client';

import Image from 'next/image';
import {useEffect,useState} from 'react';

const launch='2027-01-15T00:00:00+05:30';
const target=Date.parse(launch);

export function RummySplash(){
  return <Image className="bee-splash" src="/rummybee.jpeg" alt="RummyBee splash screen" width={1280} height={720} unoptimized/>;
}

export function RummyCountdown(){
  const [remaining,setRemaining]=useState<number|null>(null);
  useEffect(()=>{
    let timer:number;
    function tick(){
      const left=target-Date.now();
      setRemaining(Math.max(0,Math.ceil(left/1000)));
      if(left>0)timer=window.setTimeout(tick,Math.min(left,1000));
    }
    tick();
    return ()=>window.clearTimeout(timer);
  },[]);
  if(remaining===0)return <div className="bee-launch" role="status">RummyBee release update · Store link pending</div>;
  const seconds=remaining??0;
  const values=[Math.floor(seconds/86400),Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60];
  return <div className="bee-launch">
    <time dateTime={launch}>Launch date · 15 January 2027 · 12 AM IST</time>
    <div role="timer" aria-label="Time until RummyBee launch" className="bee-clock">
      {['Days','Hours','Minutes','Seconds'].map((label,i)=><span key={label}>
        <b>{remaining===null?'--':String(values[i]).padStart(2,'0')}</b>{label}
      </span>)}
    </div>
  </div>;
}
