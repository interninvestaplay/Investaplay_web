import type {Metadata} from 'next';
import {siteOrigin} from '@/lib/content';
import './studio.css';

export const metadata: Metadata = {
  metadataBase:new URL(siteOrigin()),
  title:{default:'Investaplay Studios — Build Beyond Ordinary',template:'%s | Investaplay Studios'},
  description:'Investaplay Studios designs and engineers digital products for businesses and creates games of its own.',
  icons:{icon:'/favicon.png',apple:'/favicon.png'},
};

export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body><a className="skip" href="#main">Skip to content</a>{children}</body></html>;
}
