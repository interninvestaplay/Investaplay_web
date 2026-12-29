import {Walkthrough} from './walkthrough';
import Image from 'next/image';
import styles from './website-preview.module.css';

export function WebsitePreview({src,title,eager}:{src:string;title:string;eager:boolean}){
  return <Walkthrough poster={src} title={title}>
    <div className={'work-cover '+styles.cover}>
      <Image src={src} width={1440} height={900} alt="" loading={eager?'eager':'lazy'} decoding={eager?'sync':'async'}/>
    </div>
  </Walkthrough>;
}
