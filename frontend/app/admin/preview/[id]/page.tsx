import {notFound} from 'next/navigation';
import Link from 'next/link';
import {catalog} from '@/lib/catalog';
export function generateStaticParams(){return catalog.map(({id})=>({id}));}
import {textFields} from '@/lib/content';
import {DetailFields,Intro,RichText} from '@/components/public';
import {GamePreview} from '@/components/interactions';

export const metadata={title:'Content preview',robots:{index:false,follow:false}};
export default async function Preview({params}:{params:Promise<{id:string}>}) {
  const {id}=await params;
  const item=catalog.find(row=>row.id===id);
  if(!item)notFound();
  return <main id="main"><div className="wrap"><div className="actions"><Link className="button ghost" href={'/admin?view=content&edit='+id}>Back to editor</Link><span className="mono">Saved content preview</span></div></div>
    <Intro label={item.category||item.kind} title={item.title} summary={item.summary}/>
    <section className="wrap section body-section">{item.kind==='GAME'&&<GamePreview slug={item.slug} title={item.title}/>}<RichText html={item.body}/><DetailFields fields={textFields(item.fields)}/></section>
  </main>;
}
