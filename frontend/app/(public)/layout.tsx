import {SocialLinks} from '@/components/social-links';
import Link from 'next/link';

import {settings,siteOrigin,textFields} from '@/lib/content';
import {Nav} from '@/components/nav';
import {StudioWordmark,studioName} from '@/components/studio-wordmark';
import {siteConfig} from '@/lib/content';
import {AnalyticsConsent} from '@/components/analytics';
import {Assistant,PublicMotion} from '@/components/interactions';
import type {Metadata} from 'next';
import {ArrowUpRight} from 'lucide-react';
import {JsonLd} from '@/components/public';


import './prototype.css';
import './games.css';
import './actions.css';


const legalLinks = [
    ['Privacy Policy','privacy-policy'],['Account Deletion & Data Retention','delete-account'],
    ['Leaderboard Policy','leaderboard-policy'],['Terms & Conditions','terms'],
    ['Cookie Policy','cookie-policy'],
] as const;

const standard=[['/services','Services'],['/portfolio','Our Work'],['/games','Our Products'],['/about','About Studio'],['/careers','Careers']];

export async function generateMetadata():Promise<Metadata> {
  const site=await settings();
  const config=textFields(site?.fields??null);
  const brand=config.brand&&config.brand!=='Investaplay Studio'?config.brand:studioName;
  return {title:{default:site?.seoTitle||brand+' — Build Beyond Ordinary',template:'%s | '+brand},...(site?.seoDescription && {description:site.seoDescription})};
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
    <footer className="dark studio-footer">
    <div className="wrap footer">
    <div className="footer-brand">
      <Link className="brand" href="/">{brand===studioName?<StudioWordmark navigation/>:<span>{brand}</span>}</Link>
      <h2>{config.tagline||'Build Beyond Ordinary.'}</h2>
      <Link className="studio-action" href="/contact">Start a project <ArrowUpRight size={19}/></Link>
    </div>
    <nav className="footer-group" aria-label="Explore">
      <h3>Explore</h3>
      {links.map(({href,label})=><Link key={href} href={href}>{label}</Link>)}
    </nav>
    <nav className="footer-group" aria-label="Legal">
      <h3>Legal</h3>
      {legalLinks.map(([label,path])=><Link key={path} href={'/play/'+path+'/'} prefetch={false}>{label}</Link>)}
    </nav>
    <div className="footer-base">
      <SocialLinks/>
      <div><small>&copy; {new Date().getFullYear()} {brand}</small>{config.footer&&<p>{config.footer}</p>}</div>
    </div>
    {(await siteConfig()).analytics&&<AnalyticsConsent id={config.analytics}/>}
    </div>
    </footer>
    {config.assistant!=='off'&&config.maintenance!=='on'&&<Assistant/>}
    <JsonLd value={{'@context':'https://schema.org','@type':'Organization',name:brand,url:siteOrigin(),...(brand===studioName&&{logo:new URL('/studio-icon.png',siteOrigin()).href})}}/>
  </div>;
}
