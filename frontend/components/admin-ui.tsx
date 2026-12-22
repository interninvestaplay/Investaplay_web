'use client';
import {adminAction} from '@/lib/api';
import {useRef,useState,type FormEvent} from 'react';
import {useRouter} from 'next/navigation';
import {Bar,BarChart,CartesianGrid,ResponsiveContainer,Tooltip,XAxis,YAxis} from 'recharts';

export const formValues=(form:FormData)=>Object.fromEntries(form);
export function iso(value:FormDataEntryValue|null){return value?new Date(String(value)).toISOString():null;}
export function ActionForm({action,children,label='Save',transform=formValues,confirm,after,refresh=true}:{action:string;children?:React.ReactNode;label?:string;transform?:(data:FormData)=>unknown;confirm?:string;after?:string;refresh?:boolean}) {
  const router=useRouter();
  const [status,setStatus]=useState('');
  const [busy,setBusy]=useState(false);
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if(confirm&&!window.confirm(confirm))return;
    setBusy(true);setStatus('');
    try {
      const data=transform(new FormData(event.currentTarget));
      const result=await adminAction(action,data);
      setStatus(result?.message||'Saved.');
      if(after)router.push(after);
      if(refresh)router.refresh();
    } catch(error){setStatus(error instanceof Error?error.message:'Could not save.');}
    finally{setBusy(false);}
  }
  return <form className="admin-form" onSubmit={submit}>{children}<button className="button" disabled={busy}>{busy?'Working…':label}</button><span role="status">{status}</span></form>;
}
export function Login({recovery}:{recovery:string}) {
  return <div className="login">
    {recovery?<ActionForm action="reset" label="Reset password" refresh={false}><input type="hidden" name="token" value={recovery}/><label>New password<input name="password" type="password" autoComplete="new-password" minLength={16} maxLength={200} required/></label></ActionForm>:<>
    <ActionForm action="login" label="Sign in"><label>Email<input type="email" name="email" autoComplete="username" required/></label><label>Password<input type="password" name="password" autoComplete="current-password" required maxLength={200}/></label><label>Authenticator or recovery code, if enabled<input name="code" autoComplete="one-time-code" maxLength={24}/></label></ActionForm>
    <details><summary>Recover password</summary><ActionForm action="recover" label="Send recovery link" refresh={false}><label>Email<input type="email" name="email" required/></label></ActionForm></details></>}
  </div>;
}
const fieldGroups:Record<string,[string,string][]> = {
  HOME:[['primaryCta','Primary button label'],['workCta','Portfolio button label']],
  PAGE:[],
  SERVICE:[['capabilities','Capabilities (comma separated)'],['technologies','Technologies'],['benefits','Benefits'],['process','Development process'],['industries','Relevant industries'],['timeline','Approved timeline'],['faq','Frequently asked questions']],
  PROJECT:[['client','Approved client name'],['industry','Industry'],['services','Service slugs (comma separated)'],['challenge','Business challenge'],['solution','Solution'],['process','Process'],['technologies','Technology stack'],['outcomes','Outcomes'],['results','Measurable results'],['testimonial','Approved testimonial'],['external','External project URL'],['trailer','Video URL'],['gallery','Gallery (one media path | alt text per line)']],
  GAME:[['status','Availability status'],['features','Approved features'],['trailer','Trailer URL'],['gallery','Authentic screenshots (one media path | alt text per line)'],['googlePlay','Google Play URL'],['appStore','App Store URL'],['faq','FAQs']],
  JOB:[['department','Department'],['location','Location'],['employment','Employment type'],['experience','Experience']],
  ARTICLE:[['author','Author']],
  FAQ:[],TEAM:[['role','Role / designation'],['linkedin','LinkedIn profile URL']],TESTIMONIAL:[],KNOWLEDGE:[],
  SETTINGS:[['brand','Company name'],['tagline','Tagline'],['ecosystem','Gaming ecosystem name'],['email','Email'],['phone','Phone'],['location','Office location'],['hours','Business hours'],['whatsapp','WhatsApp URL'],['social','Social profile URL'],['timeZone','Business time zone'],['currency','Currency'],['navigation','Navigation (one /path | label per line)'],['footer','Footer text'],['analytics','GA4 or Google Tag Manager ID'],['maintenance','Maintenance mode'],['assistant','Website assistant']],
};
type Editable={id:string;kind:string;slug:string;title:string;summary:string;body:string;category:string;tags:string[];fields:Record<string,string>;seoTitle:string;seoDescription:string;published:boolean;publishAt:string|null;position:number};
export function ContentEditor({item,initialKind='HOME'}:{item?:Editable;initialKind?:string}) {
  const [kind,setKind]=useState(item?.kind||initialKind);
  const [preview,setPreview]=useState(false);
  const [body,setBody]=useState(item?.body||'');
  const editor=useRef<HTMLDivElement>(null);
  const site=kind==='SETTINGS';
  const fields=[...(fieldGroups[kind]||[]),...(['PAGE','PROJECT','GAME','ARTICLE','TEAM'].includes(kind)?[['image','Featured image media path'],['imageAlt','Featured image alt text']] as [string,string][]:[])];
  function command(name:string){editor.current?.focus();document.execCommand(name);setBody(editor.current?.innerHTML??'');}
  return <ActionForm action="content" label={item?'Save changes':'Create entry'} after={item?undefined:'/admin?view=content'} transform={data=>{
    const raw=Object.fromEntries(data);
    const properties=Object.fromEntries(Object.entries(raw).filter(([key])=>key.startsWith('field.')).map(([key,value])=>[key.slice(6),String(value)]));
    return {...raw,kind,id:item?.id,slug:site?'site':raw.slug,title:site?'Website settings':raw.title,body:editor.current?.innerHTML??body,
      fields:properties,tags:String(raw.tags||'').split(',').map(x=>x.trim()).filter(Boolean),
      position:Number(raw.position||0),publishAt:iso(data.get('publishAt')),published:site||data.has('published')};
  }}>
    <div className="form-grid">
      <label>Content type<select name="kind" value={kind} disabled={!!item} onChange={e=>setKind(e.target.value)}>{Object.keys(fieldGroups).map(key=><option key={key}>{key}</option>)}</select></label>
      {!site&&<><label>Slug<input name="slug" defaultValue={item?.slug} pattern="[a-z0-9]+(?:-[a-z0-9]+)*" required maxLength={100}/></label><label>Title<input name="title" defaultValue={item?.title} required maxLength={180}/></label>
      <label>Category<input name="category" defaultValue={item?.category} maxLength={180}/></label><label>Tags, separated by commas<input name="tags" defaultValue={item?.tags.join(', ')}/></label><label>Display order<input type="number" name="position" defaultValue={item?.position??0}/></label>
      <label>Publish at (local time)<input type="datetime-local" name="publishAt" defaultValue={item?.publishAt?localDatetime(item.publishAt):undefined}/></label><label className="check"><input name="published" type="checkbox" defaultChecked={item?.published}/>Published or scheduled</label></>}
      <label>SEO title<input name="seoTitle" defaultValue={item?.seoTitle} maxLength={180}/></label><label>SEO description<input name="seoDescription" defaultValue={item?.seoDescription} maxLength={300}/></label>
    </div>
    {!site&&<><label>Summary<textarea name="summary" defaultValue={item?.summary}/></label>
    <div className="toolbar" aria-label="Text formatting"><button className="button ghost" type="button" onClick={()=>command('bold')}>Bold</button><button className="button ghost" type="button" onClick={()=>command('italic')}>Italic</button><button className="button ghost" type="button" onClick={()=>command('insertUnorderedList')}>List</button><button className="button ghost" type="button" aria-pressed={preview} onClick={()=>setPreview(!preview)}>Preview</button></div>
    <div contentEditable suppressContentEditableWarning role="textbox" aria-multiline="true" aria-label="Body content" ref={editor} onInput={()=>setBody(editor.current?.innerHTML??'')} dangerouslySetInnerHTML={{__html:item?.body||''}}/>
    {preview&&<div className="rich" dangerouslySetInnerHTML={{__html:cleanPreview(body)}}/>}</>}
    <div className="form-grid">{fields.map(([key,label])=><label key={key}>{label}{
      key==='status'||key==='maintenance'||key==='assistant'?<select name={'field.'+key} defaultValue={item?.fields[key]||''}>{(key==='status'?['','Live','Coming Soon','In Development','Temporarily Unavailable']:['','on','off']).map(value=><option key={value} value={value}>{value||'Default'}</option>)}</select>:
      ['gallery','navigation','capabilities','features','faq','process','outcomes'].includes(key)?<textarea name={'field.'+key} defaultValue={item?.fields[key]}/>:<input name={'field.'+key} defaultValue={item?.fields[key]}/>}</label>)}</div>
  </ActionForm>;
}
function cleanPreview(value:string) {
  if(typeof DOMParser==='undefined')return '';
  const document=new DOMParser().parseFromString(value,'text/html');
  const tags=new Set(['P','BR','STRONG','B','I','EM','H2','H3','H4','UL','OL','LI','BLOCKQUOTE','DIV']);
  for(const element of Array.from(document.body.querySelectorAll('*'))){
    if(!tags.has(element.tagName)){element.replaceWith(element.textContent||'');continue;}
    for(const attribute of Array.from(element.attributes))element.removeAttribute(attribute.name);
  }
  return document.body.innerHTML;
}
export function localDatetime(value:string){const date=new Date(value);return new Date(date.getTime()-date.getTimezoneOffset()*60000).toISOString().slice(0,16);}
export function LeadEditor({id,status,followUp,statuses}:{id:string;status:string;followUp:string|null;statuses:string[]}) {
  return <ActionForm action="lead" transform={data=>({...Object.fromEntries(data),id,followUp:iso(data.get('followUp'))})}>
    <label>Status<select name="status" defaultValue={status}>{statuses.map(status=><option key={status}>{status}</option>)}</select></label>
    <label>Follow-up (local time)<input type="datetime-local" name="followUp" defaultValue={followUp?localDatetime(followUp):undefined}/></label>
    <label>Communication or private note<textarea name="note" maxLength={10000}/></label>
  </ActionForm>;
}
export function SimpleEditor({id,kind,status,statuses,notes}:{id:string;kind:string;status:string;statuses:string[];notes:string}) {
  return <ActionForm action={kind} transform={data=>({...Object.fromEntries(data),id})}>
    <label>Status<select name="status" defaultValue={status}>{statuses.map(value=><option key={value}>{value}</option>)}</select></label><label>Private notes<textarea name="notes" defaultValue={notes} maxLength={10000}/></label>
  </ActionForm>;
}
export function DeleteButton({id,action,label='Delete'}:{id:string;action:string;label?:string}){
  return <ActionForm action={action} label={label} confirm="Delete this record?" transform={()=>({id})}/>;
}
export function SlotForm(){return <ActionForm action="slot" label="Add availability" transform={data=>({startsAt:iso(data.get('startsAt')),endsAt:iso(data.get('endsAt'))})}>
  <p>Enter times in this device’s time zone.</p><div className="form-grid"><label>Starts<input name="startsAt" type="datetime-local" required/></label><label>Ends<input name="endsAt" type="datetime-local" required/></label></div></ActionForm>;}
export function AvailabilityForm({timeZone}:{timeZone:string}) {
  return <ActionForm action="slot-batch" label="Create slots" transform={data=>({...Object.fromEntries(data),minutes:Number(data.get('minutes')),weekdays:data.getAll('weekdays').map(Number)})}>
    <div className="form-grid"><label>First date<input name="from" type="date" required/></label><label>Last date<input name="through" type="date" required/></label><label>Start time<input name="start" type="time" required/></label><label>End time<input name="end" type="time" required/></label><label>Minutes per appointment<input name="minutes" type="number" min="15" max="240" defaultValue={30} required/></label><label>Time zone<input name="timeZone" defaultValue={timeZone} required/></label></div>
    <fieldset><legend>Working days</legend><div className="actions">{['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((day,i)=><label className="check" key={day}><input type="checkbox" name="weekdays" value={i} defaultChecked={i>0&&i<6}/>{day}</label>)}</div></fieldset>
  </ActionForm>;
}
export function BlockSlot({id,blocked}:{id:string;blocked:boolean}) {
  return <ActionForm action="slot-block" label={blocked?'Unblock':'Block'} transform={()=>({id,blocked:!blocked})}/>;
}
export function UploadForm(){return <ActionForm action="media" label="Upload" transform={data=>data}>
  <div className="form-grid"><label>File<input name="file" type="file" accept="image/jpeg,image/png,image/webp,application/pdf" required/></label><label>Alternative text<input name="alt" maxLength={180}/></label><label>Category<input name="category" maxLength={180}/></label></div></ActionForm>;}
export function MarkRead({id}:{id:string}){return <ActionForm action="notification" label="Mark read" transform={()=>({id})}/>;}
export function PricingForm({options,rules}:{options:{slug:string;title:string}[];rules:{service:string;currency:string;minimum:number;maximum:number;enabled:boolean;features:unknown}[]}) {
  const [service,setService]=useState(options[0]?.slug||'');
  const item=rules.find(rule=>rule.service===service);
  return <ActionForm action="pricing" label="Save pricing rule" transform={data=>{
    const features=Object.fromEntries(String(data.get('features')||'').split('\n').filter(line=>line.trim()).map(line=>{
      const [key,number]=line.split('=').map(part=>part.trim());
      if(!key||!number||!Number.isFinite(Number(number)))throw new Error('Enter each adjustment as a key and number separated by =.');
      return [key,Number(number)];
    }));
    return {service,currency:data.get('currency'),minimum:Number(data.get('minimum')),maximum:Number(data.get('maximum')),enabled:data.has('enabled'),features};
  }}><label>Service<select value={service} onChange={e=>setService(e.target.value)}>{options.map(x=><option key={x.slug} value={x.slug}>{x.title}</option>)}</select></label>
    <div key={service} className="form-grid"><label>Currency code<input name="currency" defaultValue={item?.currency} pattern="[A-Z]{3}" required/></label><label>Minimum base price<input name="minimum" type="number" min="0" defaultValue={item?.minimum} required/></label><label>Maximum base price<input name="maximum" type="number" min="0" defaultValue={item?.maximum} required/></label>
    <label>Adjustments (feature:name, complexity:advanced or timeline:priority, followed by = and a value)<textarea name="features" defaultValue={Object.entries(item?.features||{}).map(([key,value])=>key+' = '+value).join('\n')}/></label><label className="check"><input type="checkbox" name="enabled" defaultChecked={item?.enabled}/>Enable estimates for this service</label></div>
  </ActionForm>;
}
export function Metrics({data}:{data:{name:string;value:number}[]}) {
  return <div className="chart" aria-label="Operational counts chart"><ResponsiveContainer width="100%" height={260}><BarChart data={data}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="name"/><YAxis allowDecimals={false}/><Tooltip/><Bar dataKey="value" fill="#a32d0e" radius={[3,3,0,0]}/></BarChart></ResponsiveContainer></div>;
}
