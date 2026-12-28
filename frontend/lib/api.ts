export type IntegrationRow={id:string;label:string;configured:boolean;note?:string};
export type SearchRow={keys:string[];clicks:number;impressions:number;ctr:number;position:number};
type Receipt={message:string;manageUrl?:string};
type Estimate={minimum:number;maximum:number;currency:string};

export const mediaUrl=(id:string)=>'/media/'+encodeURIComponent(id);
export const isMediaUrl=(url:string)=>/^\/media\/[\w.-]+$/.test(url);
export const leadsExportUrl='data:text/csv;charset=utf-8,name,email';

export const submitPublic:(action:'enquiry'|'booking'|'application',data:FormData)=>Promise<Receipt>=async action=>{
  return {message:'Demo only. No information was sent or saved.',
    manageUrl:action==='booking'?'/booking/manage/?token=demo':undefined};
}
export async function manageBooking(_token:string,slotId?:string):Promise<Receipt>{
  return {message:slotId?'Demo booking rescheduled.':'Demo booking cancelled.'};
}
export async function estimate(fields:{features:string[]}):Promise<Estimate>{
  const minimum=50000+fields.features.length*10000;
  return {minimum,maximum:minimum*2,currency:'INR'};
}
export async function slots(signal:AbortSignal){
  signal.throwIfAborted();
  return [1,2,3].map(day=>{
    const date=new Date();
    date.setUTCDate(date.getUTCDate()+day);
    date.setUTCHours(6,0,0,0);
    return {id:String(day),startsAt:date.toISOString()};
  });
}
export async function askAssistant(data:FormData){
  const question=String(Array.from(data.values())[0]);
  return /game|play/i.test(question)?'Explore LudoLion, QuizzyFox and RummyBee under Our Products.':'Visit Contact to share your project goals or Services to explore our work.';
}
export const adminAction:(action:string,data:unknown)=>Promise<{message?:string}>=async action=>{
  if(action==='login'||action==='logout'){
    sessionStorage.setItem('demo',String(action==='login'));
    window.location.assign('/admin/');
  }
  return {message:'Demo only. Changes are not stored.'};
}
export const updateFactor:(action:string,data:FormData)=>Promise<{secret?:string;codes?:string[];disabled?:boolean}>=async()=>{
  throw new Error('Unavailable in demo mode.');
}
export const checkIntegration:(feature:string)=>Promise<string>=async()=>'Offline demo';
export const searchReport:(data:FormData)=>Promise<SearchRow[]>=async()=>[];

export async function unwrap<T>(response:Response,fallback:string):Promise<T>{
  const result=await response.json();
  if(!response.ok)throw new Error(result.error||fallback);
  return result.data;
}
