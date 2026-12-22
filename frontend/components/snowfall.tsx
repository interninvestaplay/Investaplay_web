import {Snowflake} from 'lucide-react';

export function Snowfall() {
  return <div className="snowfall" aria-hidden="true">
    {Array.from({length:42},(_,i)=>{
      const crystal=i%3===0;
      const size=2*(crystal?12+i%11:3+i%4);
      return <span key={i} style={{
        left:((i*37+3)%100)+'%',
        width:size,height:size,
        opacity:.34+(i*13%42)/100,
        animationDuration:(10+i*7%13)+'s',
        animationDelay:-(i*4.73%10)+'s',
      }}>{crystal&&<Snowflake size={size} strokeWidth={1.5}/>}</span>;
    })}
  </div>;
}
