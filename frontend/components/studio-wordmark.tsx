import Image from 'next/image';

export const studioName = 'Investaplay Studios';

export function StudioWordmark({name=studioName,navigation=false}:{name?:string;navigation?:boolean}) {
  return <span className={navigation?'nav-lockup':'studio-wordmark'} role="img" aria-label={name}>
    <Image className="nav-symbol" src="/studio-icon.svg" width={104} height={111} alt="" unoptimized/>
    <span className="nav-name">Investaplay<small>Studios</small></span>
  </span>;
}
