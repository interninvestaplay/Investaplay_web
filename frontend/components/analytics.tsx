'use client';

import {useEffect,useState} from 'react';
import {usePathname} from 'next/navigation';

type DataLayer=unknown[];
type TrackingWindow=Window&{dataLayer?:DataLayer};
export function AnalyticsConsent({id}:{id:string}) {
  const [choice,setChoice]=useState<string|null>(null);
  const [show,setShow]=useState(false);
  const path=usePathname();
  useEffect(()=>{
    const saved=localStorage.getItem('studio-analytics-consent');
    setChoice(saved);
    setShow(!saved);
  },[]);
  useEffect(()=>{
    if(choice!=='yes'||path==='/booking/manage'||new URLSearchParams(window.location.search).has('brief'))return;
    const tracking=window as TrackingWindow;
    tracking.dataLayer??=[];
    if(id.startsWith('GTM-')){
      if(!document.getElementById('studio-tracking')){
        tracking.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
        const script=document.createElement('script');
        script.id='studio-tracking';script.async=true;script.src='https://www.googletagmanager.com/gtm.js?id='+id;
        document.head.appendChild(script);
      }
      tracking.dataLayer.push({event:'studio_page_view',page_path:path});
      return;
    }
    function gtag(...commands:unknown[]){tracking.dataLayer?.push(commands);}
    if(!document.getElementById('studio-tracking')){
      gtag('js',new Date());
      gtag('config',id,{send_page_view:false});
      const script=document.createElement('script');
      script.id='studio-tracking';script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+id;
      document.head.appendChild(script);
    }
    gtag('event','page_view',{page_path:path,page_location:window.location.origin+path});
  },[choice,id,path]);
  function save(value:string) {
    localStorage.setItem('studio-analytics-consent',value);
    setChoice(value);setShow(false);
    if(choice==='yes'&&value==='no')window.location.reload();
  }
  if(path==='/booking/manage')return null;
  return <div className="analytics-choice">{show?<div role="group" aria-label="Analytics preference"><p>Allow optional analytics to help us understand how the site is used?</p><button type="button" className="button" onClick={()=>save('yes')}>Allow analytics</button> <button type="button" className="button ghost" onClick={()=>save('no')}>Decline</button></div>:<button type="button" className="text-link" onClick={()=>setShow(true)}>Analytics preferences</button>}</div>;
}
