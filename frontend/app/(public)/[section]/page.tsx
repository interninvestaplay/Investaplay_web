import type {Metadata} from 'next';
import {ServicesPage} from '@/components/services';
import {entry,list} from '@/lib/content';
import {notFound} from 'next/navigation';
import AboutStudio from './about-studio';
import Section from './section';

const titles:Record<string,[string,string]> = {
  about:['About the studio','Good technology starts with good people'],
  services:['Technology services','From idea to execution'],
  portfolio:['Selected work','Good work speaks for itself'],
  games:['PlayzyFox','One ecosystem. Many ways to play'],
  careers:['Careers','Build your next chapter with us'],
  insights:['Insights','Notes from the studio'],
  contact:['Contact the studio','Have something ambitious in mind?'],
  booking:['Consultation','Make time for the next step'],
  support:['FAQ and player support','How can we help?'],
  privacy:['Legal','Privacy policy'],
  terms:['Legal','Terms and conditions'],
  maintenance:['Studio update','Scheduled maintenance'],
};
type Props={params:Promise<{section:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata> {
  const {section}=await params;
  if(!Object.hasOwn(titles,section))return {};
  const item=await entry('PAGE',section);
  const title=item?.seoTitle||(section==='about'?'About the studio':item?.title)||titles[section][0];
  const description=item?.seoDescription||item?.summary||undefined;
  return {title,description,alternates:{canonical:'/'+section},openGraph:{title,description},robots:section==='maintenance'?{index:false,follow:false}:undefined};
}
export function generateStaticParams(){return Object.keys(titles).map(section=>({section}));}
export default async function Page({params}:Props){
  const {section}=await params;
  if(!Object.hasOwn(titles,section))notFound();
  if(section==='about')return <AboutStudio/>;
  if(section==='services')return <ServicesPage items={list('SERVICE')}/>;
  return <Section section={section} title={titles[section]}/>;
}
