import type {IntegrationRow} from './api';
import type {Content} from './content';
import {catalog} from './catalog';

type Person={id:string;name:string;email:string;status:string};
type Slot={id:string;startsAt:string;endsAt:string;blocked:boolean};
type Lead=Person & {company:string;phone:string;service:string;budget:string;timeline:string;
  description:string;briefId:string|null;followUp:string|null;activities:{id:string;createdAt:string;note:string}[]};
type Booking=Person & {slot:Slot;purpose:string;notes:string;calendarError:string|null;calendarSyncedVersion:number;calendarVersion:number};
type Application=Person & {jobSlug:string;message:string;resumeId:string;notes:string};
type Delivery={id:string;subject:string;state:string;attempts:number;createdAt:string;nextAttempt:string;logs:{id:string;createdAt:string;result:string}[]};

export type Panel=
  | {view:'content';item:Content|null;types:string[];rows:Content[]}
  | {view:'leads';rows:Lead[];allStatuses:string[]}
  | {view:'bookings';rows:Booking[];slots:Slot[];statuses:string[];timeZone:string;calendar:boolean}
  | {view:'applications';rows:Application[];statuses:string[]}
  | {view:'media';uploads:boolean;rows:{id:string;name:string;size:number;category:string;alt:string}[];categories:{category:string}[]}
  | {view:'pricing';options:{slug:string;title:string}[];rules:{service:string;currency:string;minimum:number;maximum:number;enabled:boolean;features:unknown}[]}
  | {view:'notifications';rows:{id:string;message:string;createdAt:string;readAt:string|null}[];due:{id:string;email:string;name:string;followUp:string|null}[]}
  | {view:'integrations';rows:IntegrationRow[]}
  | {view:'search';configured:boolean}
  | {view:'delivery';rows:Delivery[];smtp:boolean}
  | {view:'profile';enabled:boolean;available:boolean}
  | {view:'overview';stats:[string,number][];activity:{id:string;action:string;createdAt:string}[];enquiries:number;won:number};


export function dashboard({view,edit,q,filter,page}:Record<string,string>):Panel{
  const rows=catalog.filter(row=>(!filter||row.kind===filter)&&row.title.toLowerCase().includes(q.toLowerCase()));
  const start=(Number(page)-1)*20;
  switch(view){
    case 'content':return {view,item:catalog.find(row=>row.id===edit)??null,types:[...new Set(catalog.map(row=>row.kind))],rows:rows.slice(start,start+21)};
    case 'leads':return {view,rows:[],allStatuses:[]};
    case 'bookings':return {view,rows:[],slots:[],statuses:[],timeZone:'Asia/Kolkata',calendar:false};
    case 'applications':return {view,rows:[],statuses:[]};
    case 'media':return {view,uploads:false,rows:[],categories:[]};
    case 'pricing':return {view,options:catalog.filter(row=>row.kind==='SERVICE'),rules:[]};
    case 'notifications':return {view,rows:[],due:[]};
    case 'integrations':return {view,rows:[]};
    case 'search':return {view,configured:false};
    case 'delivery':return {view,rows:[],smtp:false};
    case 'profile':return {view,enabled:false,available:false};
    default:return {view:'overview',stats:[['Content',catalog.length]],activity:[],enquiries:0,won:0};
  }
}
