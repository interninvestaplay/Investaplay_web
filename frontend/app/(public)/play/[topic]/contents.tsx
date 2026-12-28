'use client';
import {useState} from 'react';
import {Search} from 'lucide-react';

export function Contents({items}:{items:string[]}){
  const [q,setQ]=useState('');
  const results=items.map((text,i)=>({text,i})).filter(({text})=>text.toLowerCase().includes(q.trim().toLowerCase()));
  return <nav className="page-index" aria-label="On this page">
    <strong>On this page</strong>
    {items.length>8&&<label><Search size={16}/><input type="search" placeholder="Find a section" aria-label="Find a section" value={q} onChange={e=>setQ(e.target.value)}/></label>}
    <div>{results.map(({text,i})=><a key={i} href={'#part-'+i}>{text}</a>)}
    {!results.length&&<p>No matching sections</p>}</div>
  </nav>;
}
