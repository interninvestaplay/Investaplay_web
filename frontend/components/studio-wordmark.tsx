import Image from 'next/image';

export const studioName = 'Investaplay Studios';

export function StudioWordmark({name=studioName,navigation=false}:{name?:string;navigation?:boolean}) {
  if(navigation)return <span className="nav-lockup" role="img" aria-label={name}>
    <span className="nav-symbol">
      <Image src="/investaplay-studios-wordmark.png" width={727} height={217} alt="" unoptimized/>
    </span>
    <span className="nav-name">Investaplay<small>Studios</small></span>
  </span>;
  return <span className="studio-wordmark">
    <Image src="/investaplay-studios-wordmark.png" width={727} height={217} alt={name} unoptimized/>
  </span>;
}
