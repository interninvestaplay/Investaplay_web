import {Facebook,Instagram,Linkedin,Youtube} from 'lucide-react';

function Discord(){
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" d="M5 4.6Q7 3.5 9 3l.8 1.6q2.2-.4 4.4 0L15 3q2 .5 4 1.6 3.7 5.6 3.6 12.6-2.5 2-5.8 3l-1.3-2.1 2.1-1.1-.6-.5q-5 2.4-10 0l-.6.5 2.1 1.1-1.3 2.1q-3.3-1-5.8-3Q1.3 10.2 5 4.6Zm5.5 7.8a1.8 2.1 0 1 0-3.6 0 1.8 2.1 0 1 0 3.6 0Zm6.6 0a1.8 2.1 0 1 0-3.6 0 1.8 2.1 0 1 0 3.6 0Z"/>
  </svg>;
}
function WhatsApp(){
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M3.7 17A9.6 9.6 0 1 1 7 20.3L2 22Z"/>
    <path stroke="none" fill="currentColor" d="M8 6.5c-3 1.8.2 7.6 4.3 9.6 3.5 1.8 5.5.3 5.5-1.6l-3.3-1.6-1.3 1.4q-2.4-1.2-3.4-3.5L11 9.4 9.6 6.5Z"/>
  </svg>;
}
function XLogo(){
  return <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" fill="none" aria-hidden="true"><path d="M3 3h5l13 18h-5L3 3Zm0 18 7.6-8.1M21 3l-7.5 8"/></svg>;
}

const channels=[
  ['Discord',Discord,'https://discord.gg/ms8whfHDg'],
  ['Instagram',Instagram,'https://www.instagram.com/investaplay_studios/'],
  ['YouTube',Youtube,'https://www.youtube.com/@investaplay'],
  ['WhatsApp Channel',WhatsApp,'https://whatsapp.com/channel/0029VbEAJ8N3rZZgUPUDXo1N'],
  ['LinkedIn',Linkedin,'https://www.linkedin.com/company/investaplay/'],
  ['Twitter / X',XLogo,'https://x.com/Investaplay'],
  ['Facebook',Facebook,'https://www.facebook.com/people/InvestAplay-Games-private-limited/61581808175283/'],
] as const;

export function SocialLinks(){
  return <nav aria-label="Social channels" className="studio-social">
    {channels.map(([label,Icon,url])=><a key={label} aria-label={label} title={label} href={url} target="_blank" rel="noopener noreferrer"><Icon/></a>)}
  </nav>;
}
