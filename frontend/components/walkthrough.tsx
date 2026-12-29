'use client';

import {useEffect,useRef,useState,type ReactNode} from 'react';
import {Pause,Play} from 'lucide-react';
import styles from './walkthrough.module.css';

type NetworkInformation = EventTarget & {
  saveData?: boolean;
  effectiveType?: string;
};

export function Walkthrough({poster,title,children}:{poster:string;title:string;children:ReactNode}){
  const video=useRef<HTMLVideoElement>(null);
  const [paused,setPaused]=useState<boolean|null>(null);
  const [playing,setPlaying]=useState(false);
  const [failed,setFailed]=useState(false);
  const source=poster.replace(/\.webp$/,'.mp4');

  useEffect(()=>{
    const el=video.current;
    if(!el||failed)return;
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const connection=(navigator as Navigator & {connection?:NetworkInformation}).connection;
    let visible=false,active=true;
    function sync(){
      if(!el)return;
      const slowConnection=Boolean(
        connection?.saveData||
        connection?.effectiveType==='slow-2g'||
        connection?.effectiveType==='2g'||
        connection?.effectiveType==='3g',
      );
      const stop=paused??(motion.matches||slowConnection);
      if(stop||!visible||document.hidden||document.querySelector('dialog[open]')){
        el.pause();
        return;
      }
      if(!el.hasAttribute('src'))el.src=source;
      el.play().catch(()=>{if(active)setPlaying(false);});
    }
    const observer=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting&&entry.intersectionRatio>=.12;
      sync();
    },{threshold:[0,.12]});
    observer.observe(el);
    const dialogs=new MutationObserver(sync);
    document.querySelectorAll('dialog').forEach(dialog=>dialogs.observe(dialog,{attributes:true,attributeFilter:['open']}));
    document.addEventListener('visibilitychange',sync);
    motion.addEventListener('change',sync);
    connection?.addEventListener?.('change',sync);
    return ()=>{
      active=false;observer.disconnect();dialogs.disconnect();el.pause();
      document.removeEventListener('visibilitychange',sync);
      motion.removeEventListener('change',sync);
      connection?.removeEventListener?.('change',sync);
    };
  },[paused,failed,source]);

  return <div className={styles.frame}>
    {children}
    {!failed&&<>
      <video ref={video} muted playsInline loop preload="none" aria-hidden="true"
        onPlaying={()=>setPlaying(true)} onPause={()=>setPlaying(false)}
        onLoadedData={e=>e.currentTarget.classList.add(styles.ready)}
        onError={()=>setFailed(true)}/>
      <button type="button" className={styles.toggle} aria-label={(playing?'Pause ':'Play ')+title+' walkthrough'}
        onClick={()=>setPaused(playing)}>
        {playing?<Pause size={17}/>:<Play size={17}/>}
      </button>
    </>}
  </div>;
}
