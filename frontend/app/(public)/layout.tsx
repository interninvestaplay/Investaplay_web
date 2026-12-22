import Link from 'next/link';

import {settings,siteOrigin,textFields} from '@/lib/content';
import {Nav} from '@/components/nav';
import {StudioWordmark,studioName} from '@/components/studio-wordmark';
import {siteConfig} from '@/lib/content';
import {AnalyticsConsent} from '@/components/analytics';
import {Assistant,PublicMotion} from '@/components/interactions';
import type {Metadata} from 'next';
import {Cta,JsonLd} from '@/components/public';


import './prototype.css';


const standard=[['/services','Services'],['/portfolio','Our Work'],['/games','Our Products'],['/about','About Studio'],['/careers','Careers']];

export async function generateMetadata():Promise<Metadata> {
  const site=await settings();
  const config=textFields(site?.fields??null);
  const brand=config.brand&&config.brand!=='Investaplay Studio'?config.brand:studioName;
  return {title:{default:site?.seoTitle||brand+' — Build Beyond Ordinary',template:'%s | '+brand},description:site?.seoDescription||undefined};
}
export default async function PublicLayout({children}:{children:React.ReactNode}) {
  const config=textFields((await settings())?.fields??null);
  const brand=config.brand&&config.brand!=='Investaplay Studio'?config.brand:studioName;
  const links=config.navigation?config.navigation.split('\n').flatMap(line=>{
    const [href,label]=line.split('|');
    return /^\/[a-zA-Z0-9/-]*$/.test(href)&&!href.startsWith('//')&&label?[{href,label}]:[];
  }):standard.map(([href,label])=>({href,label}));
  return <div className="studio-public"><Nav links={links} brand={brand}/><PublicMotion/>
    <main id="main">{config.maintenance==='on'?<section className="wrap page-head"><h1 className="display">The studio is undergoing maintenance<span className="dot">.</span></h1><p>Check back shortly.</p></section>:children}</main>
    <footer className="dark"><div className="wrap footer"><div>{brand===studioName?<StudioWordmark/>:<span className="mono eyebrow">{brand}</span>}<h2>{config.tagline||'Build Beyond Ordinary.'}</h2><Cta href="/contact">Start a project</Cta></div><div className="footer-links"><Link href="/insights">Insights</Link><Link href="/booking">Consultation</Link><Link href="/support">Player support</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div><small>© {new Date().getFullYear()} {brand}</small>{config.footer&&<p>{config.footer}</p>}{(await siteConfig()).analytics&&<AnalyticsConsent id={config.analytics}/>}</div></footer>
    {config.assistant!=='off'&&config.maintenance!=='on'&&<Assistant/>}
    <JsonLd value={{'@context':'https://schema.org','@type':'Organization',name:brand,url:siteOrigin(),...(brand===studioName&&{logo:new URL('/investaplay-studios-wordmark.png',siteOrigin()).href})}}/>
  </div>;
}
