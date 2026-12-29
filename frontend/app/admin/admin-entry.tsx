import {Suspense} from 'react';
import Admin from './dashboard';
export const metadata={title:'Studio administration',robots:{index:false,follow:false},referrer:'no-referrer' as const};
export default function Page(){return <Suspense><Admin/></Suspense>;}
