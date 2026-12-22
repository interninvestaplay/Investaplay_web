'use client';
import {useEffect,useState} from 'react';
import {usePathname} from 'next/navigation';

export function useQuery(){
  const path=usePathname();
  const [ready,setReady]=useState(false);
  useEffect(()=>setReady(true),[path]);
  return ready?Object.fromEntries(new URLSearchParams(window.location.search)):{};
}
