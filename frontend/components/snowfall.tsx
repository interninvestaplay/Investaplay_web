import {Snowflake} from 'lucide-react';

export function Snowfall() {
  return <div className="snowfall" aria-hidden="true">
    {Array.from({length:42},(_,i)=>{
      const crystal=i%2===0;
      const size=crystal?24+i%19:4+i%5;
      return <span key={i} style={{
        left:((i*37+3)%100)+'%',
        width:size,height:size,
        opacity:crystal?.58+(i*13%32)/100:.5,
        animationDuration:(10+i*7%13)+'s',
        animationDelay:-((i*43+11)%100)/100*(10+i*7%13)+'s',
      }}>{crystal&&<Snowflake size={size} strokeWidth={1.8}/>}</span>;
    })}
  </div>;
}
