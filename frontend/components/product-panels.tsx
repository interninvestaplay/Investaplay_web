import {quizzyFoxIcon,quizzyFoxStoreUrl} from '@/lib/quizzyfox';
import {RummyCountdown,RummySplash} from '@/components/rummy-launch';
import type {Content} from '@/lib/content';
import {Cta} from './public';
import Image from 'next/image';
import {ludoLionIcon,ludoLionStoreUrl,ludoLionSummary} from '@/lib/ludolion';
import {StoreButtons} from './store-badges';

export function ProductPanels({items}:{items:Content[]}) {
  return <div className="product-panels">{items.map((item,i)=><article key={item.id} className={'product-panel '+item.slug} data-reveal="">
    <div className="product-copy"><span className="mono">{String(i+1).padStart(2,'0')} / {item.category}</span>
      <h3>{item.title}</h3>{item.slug==='rummybee'?<RummyCountdown/>:<p>{item.slug==="ludolion"&&item.summary==="Royal navy and gold concept."?ludoLionSummary:item.summary}</p>}<Cta href={'/games/'+item.slug} ghost>Explore {item.title}</Cta>{(item.slug==="quizzyfox"||item.slug==="ludolion")&&<div className="actions"><StoreButtons play={item.slug==="quizzyfox"?quizzyFoxStoreUrl:ludoLionStoreUrl} showAppleSoon/></div>}
    </div><div className="product-visual">{item.slug==="rummybee"?<RummySplash/>:item.slug==="ludolion"?<div className="product-stage"><Image className="ludolion-panel-icon" src={ludoLionIcon} alt="LudoLion app icon" width={260} height={260} unoptimized/></div>:item.slug==="quizzyfox"?<div className="product-stage"><Image src={quizzyFoxIcon} width={192} height={192} alt="QuizzyFox app icon" unoptimized/></div>:null}</div>
  </article>)}</div>;
}
