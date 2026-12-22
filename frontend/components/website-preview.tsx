'use client';

import Image from 'next/image';
import {useRef,useState} from 'react';
import {ArrowUpRight,Maximize2,X,ZoomIn,ZoomOut} from 'lucide-react';
import styles from './website-preview.module.css';

export function WebsitePreview({src,title,href,eager}:{src:string;title:string;href:string;eager:boolean}){
  const dialog=useRef<HTMLDialogElement>(null);
  const [zoom,setZoom]=useState(false);
  return <>
    <button type="button" className={'work-cover '+styles.cover} aria-haspopup="dialog"
      aria-label={'Preview '+title} onClick={()=>dialog.current?.showModal()}>
      <Image src={src} width={1440} height={900} alt="" loading={eager?'eager':'lazy'}/>
      <span><Maximize2 size={15}/>Preview</span>
    </button>
    <dialog ref={dialog} className={styles.preview} aria-label={title+' website preview'}
      onClose={()=>setZoom(false)} onClick={event=>{if(event.target===event.currentTarget)dialog.current?.close()}}>
      <div>
        <header>
          <strong>{title}</strong>
          <a href={href} target="_blank" rel="noopener noreferrer">Visit website <ArrowUpRight size={17}/></a>
          <button type="button" aria-label="Close preview" onClick={()=>dialog.current?.close()}><X size={22}/></button>
        </header>
        <div className={styles.viewport}>
          <button type="button" className={styles.image} aria-label={zoom?'Zoom out':'Zoom in'}
            aria-pressed={zoom} onClick={()=>setZoom(!zoom)}>
            <Image src={src} width={1440} height={900} alt={title+' homepage'}/>
            <span>{zoom?<ZoomOut/>:<ZoomIn/>}</span>
          </button>
        </div>
      </div>
    </dialog>
  </>;
}
