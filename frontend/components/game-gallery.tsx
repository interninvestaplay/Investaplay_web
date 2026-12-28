'use client';

import Image from 'next/image';
import {useRef,useState} from 'react';
import {ChevronLeft,ChevronRight,Maximize2,X} from 'lucide-react';

type Screen={src:string;width:number;height:number;caption:string};

export function GameGallery({screens,title}:{screens:readonly Screen[];title:string}){
  const dialog=useRef<HTMLDialogElement>(null);
  const touch=useRef<number|null>(null);
  const [index,setIndex]=useState(0);
  const current=screens[index];
  const step=(direction:number)=>setIndex(i=>(i+direction+screens.length)%screens.length);
  return <section className="wrap game-gallery" aria-labelledby="app-screens">
    <h2 id="app-screens">Inside {title}</h2>
    <div className="game-strip">
      {screens.map(({src,width,height,caption},i)=><button type="button" key={src} aria-label={'Enlarge '+caption} onClick={()=>{
        setIndex(i);
        dialog.current?.showModal();
      }}>
        <Image src={src} width={width} height={height} alt={title+' '+caption} unoptimized/>
        <span>{caption}<Maximize2 size={16}/></span>
      </button>)}
    </div>
    <dialog ref={dialog} className="screen-viewer" aria-label={title+' screenshots'}
      onClick={e=>{if(e.target===dialog.current)dialog.current.close();}}
      onKeyDown={e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1);}}>
      <div>
        <button type="button" aria-label="Close gallery" onClick={()=>dialog.current?.close()}><X/></button>
        <Image src={current.src} width={current.width} height={current.height} alt={title+' '+current.caption} unoptimized
          onTouchStart={e=>{touch.current=e.touches.length===1?e.touches[0].clientX:null;}}
          onTouchEnd={e=>{
            if(touch.current===null)return;
            const dx=e.changedTouches[0].clientX-touch.current;
            if(Math.abs(dx)>50)step(dx<0?1:-1);
            touch.current=null;
          }}/>
        <div>
          <button type="button" aria-label="Previous screenshot" onClick={()=>step(-1)}><ChevronLeft/></button>
          <span aria-live="polite">{index+1} / {screens.length} &middot; {current.caption}</span>
          <button type="button" aria-label="Next screenshot" onClick={()=>step(1)}><ChevronRight/></button>
        </div>
      </div>
    </dialog>
  </section>;
}
