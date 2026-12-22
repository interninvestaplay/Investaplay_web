'use client';
import {submitPublic,manageBooking,estimate,slots as fetchSlots} from '@/lib/api';
import {useEffect,useState,type FormEvent} from 'react';
import Link from 'next/link';
import {useForm} from 'react-hook-form';
import {ArrowUpRight} from 'lucide-react';
export type Option={value:string;label:string};
const options=(items:Option[])=>items.map(item=><option key={item.value} value={item.value}>{item.label}</option>);
function useSlots(timeZone:string,active:boolean) {
  const [slots,setSlots]=useState<Option[]>([]);
  const [loading,setLoading]=useState(active);
  const [error,setError]=useState('');
  useEffect(()=>{
    if(!active)return;
    const controller=new AbortController();
    fetchSlots(controller.signal).then(data=>{
      const display=new Intl.DateTimeFormat(undefined,{dateStyle:'full',timeStyle:'short',timeZone});
      setSlots(data.map(item=>({value:item.id,label:display.format(new Date(item.startsAt))})));
    }).catch(()=>{if(!controller.signal.aborted)setError('Could not load available appointments.');}).finally(()=>{if(!controller.signal.aborted)setLoading(false);});
    return ()=>controller.abort();
  },[active,timeZone]);
  return {slots,loading,error};
}
export function PublicForm({action,selectedService,services=[],jobSlug='general',timeZone='Asia/Kolkata',brief='',uploads=false}:{action:'enquiry'|'booking'|'application';selectedService?:string;services?:Option[];jobSlug?:string;timeZone?:string;brief?:string;uploads?:boolean}) {
  const [message,setMessage]=useState('');
  const [manage,setManage]=useState('');
  const [busy,setBusy]=useState(false);
  const booking=action==='booking';
  const application=action==='application';
  const [zone,setZone]=useState(timeZone);
  const {slots,loading,error}=useSlots(zone,booking);
  const [localZone,setLocalZone]=useState(timeZone);
  useEffect(()=>setLocalZone(Intl.DateTimeFormat().resolvedOptions().timeZone),[]);
  const {register}=useForm();
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();setBusy(true);setMessage('');setManage('');
    const form=event.currentTarget;
    const data=new FormData(form);
    try {
      const result=await submitPublic(action,data);
      setMessage(result.message);setManage(result.manageUrl??'');form.reset();
    } catch(error){setMessage(error instanceof Error?error.message:'Please try again.');}
    finally{setBusy(false);}
  }
  return <form className="site-form" onSubmit={submit}>
    {booking&&<><label>Time zone<select value={zone} onChange={event=>setZone(event.target.value)}><option>{timeZone}</option>{localZone!==timeZone&&<option>{localZone}</option>}</select></label>{loading?<p>Loading available times…</p>:error?<p role="alert">{error}</p>:slots.length?<label>Available date and time<select name="slotId" required><option value="">Select a slot</option>{options(slots)}</select></label>:<p>No appointments are available. <Link className="text-link" href="/contact">Contact the studio</Link>.</p>}</>}
    <div className="form-grid"><label>Full name<input {...register('name')} autoComplete="name" required minLength={2} maxLength={180}/></label><label>Email<input {...register('email')} autoComplete="email" type="email" required maxLength={254}/></label>
    {action==='enquiry'&&<><label>Company<input name="company" autoComplete="organization" maxLength={180}/></label><label>Phone<input name="phone" type="tel" autoComplete="tel" maxLength={180}/></label>
      <label>Service<select name="service" required key={selectedService} defaultValue={selectedService}><option value="">Select a service</option>{options(services)}<option value="not-sure">Help me decide</option></select></label><label>Estimated budget<input name="budget" maxLength={180}/></label><label>Project timeline<input name="timeline" maxLength={180}/></label></>}</div>
    {application&&<input type="hidden" name="jobSlug" value={jobSlug}/>}
    <label>{booking?'Consultation purpose':application?'Tell us about your experience':'Project description'}<textarea name={booking?'purpose':application?'message':'description'} required minLength={booking||application?5:12} maxLength={10000} key={brief} defaultValue={brief}/></label>
    {(application||action==='enquiry'&&uploads)&&<label>{application?'Resume (PDF, up to 8 MB)':'Optional project brief (PDF, up to 8 MB)'}<input name="file" type="file" accept="application/pdf" required={application}/></label>}
    <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
    <label className="check"><input name="consent" type="checkbox" required/><span>I agree that Investaplay Studios may use my details to respond to this request. <Link className="text-link" href="/privacy">Privacy policy</Link></span></label>
    <button className="button" disabled={busy||booking&&!slots.length}>{busy?'Sending…':booking?'Request booking':application?'Test form':'Send enquiry'} <ArrowUpRight size={16}/></button>
    <p role="status">{message}</p>{manage&&<a className="text-link" href={manage}>Save your booking management link ↗</a>}
  </form>;
}
export function ManageBooking({timeZone}:{timeZone:string}) {
  const token=new URLSearchParams(typeof window==='undefined'?'':window.location.search).get('token')||'';
  const {slots,loading,error}=useSlots(timeZone,true);
  const [message,setMessage]=useState('');
  const [busy,setBusy]=useState(false);
  const [cancelled,setCancelled]=useState(false);
  async function update(slotId?:string) {
    if(!slotId&&!window.confirm('Cancel your consultation?'))return;
    setBusy(true);
    try {const result=await manageBooking(token,slotId);setMessage(result.message);setCancelled(!slotId);}
    catch(error){setMessage(error instanceof Error?error.message:'Please try again.');}
    finally{setBusy(false);}
  }
  return <div className="site-form">{!cancelled&&<><form onSubmit={e=>{e.preventDefault();void update(String(new FormData(e.currentTarget).get('slotId')));}}>
    <label>New time ({timeZone})<select name="slotId" required><option value="">{loading?'Loading…':'Select a time'}</option>{options(slots)}</select></label><p role="alert">{error}</p>
    <button className="button" disabled={busy||!slots.length}>Reschedule</button></form><button type="button" className="button ghost" disabled={busy} onClick={()=>void update()}>Cancel consultation</button></>}<p role="status">{message}</p></div>;
}
export function Estimator({services}:{services:Option[]}) {
  const [step,setStep]=useState(0);
  const [selection,setSelection]=useState<Record<string,unknown>>({});
  const [result,setResult]=useState<{minimum:number;maximum:number;currency:string}|null>(null);
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  const [featureList,setFeatureList]=useState('');
  const brief=Object.entries(selection).filter(([,value])=>String(value)).map(([key,value])=>key+': '+String(value)).join('\n');
  async function advance(e:FormEvent<HTMLFormElement>) {
    e.preventDefault();setError('');
    const fields={...selection,...Object.fromEntries(new FormData(e.currentTarget)),features:featureList.split(',').map(item=>item.trim()).filter(Boolean)};
    setSelection(fields);
    if(step===0){setStep(1);return;}
    setBusy(true);
    try{setResult(await estimate(fields));setStep(2);}
    catch(error){setError(error instanceof Error?error.message:'Please try again.');}
    finally{setBusy(false);}
  }
  async function pdf(){
    const {jsPDF}=await import('jspdf');
    const doc=new jsPDF();doc.text('Investaplay Studios · Project brief',16,20);
    const lines:string[]=doc.splitTextToSize(brief,178);
    for(let i=0;i<lines.length;i+=42){if(i)doc.addPage();doc.text(lines.slice(i,i+42),16,i?20:35);}
    doc.save('investaplay-project-brief.pdf');
  }
  return <div className="site-form"><p className="mono">Step {step+1} of 3</p>{step<2?<form key={step} onSubmit={advance}><div className="form-grid">
    {step===0?<><label>Service<select name="service" defaultValue={String(selection.service??'')} required><option value="">Select</option>{options(services)}</select></label><label>Project type<input name="type" defaultValue={String(selection.type??'')} maxLength={180}/></label><label>Platform<input name="platform" defaultValue={String(selection.platform??'')} maxLength={180}/></label><label>Features, separated by commas<input value={featureList} onChange={e=>setFeatureList(e.target.value)} maxLength={900}/></label></>:<>
    <label>Complexity<select name="complexity" defaultValue={String(selection.complexity??'standard')}>{['standard','advanced','complex'].map(x=><option key={x}>{x}</option>)}</select></label><label>Design requirements<input name="design" defaultValue={String(selection.design??'')} maxLength={180}/></label><label>Third-party integrations<input name="integrations" defaultValue={String(selection.integrations??'')} maxLength={180}/></label><label>Timeline<select name="timeline" defaultValue={String(selection.timeline??'flexible')}><option>flexible</option><option>priority</option></select></label><label>Maintenance<input name="maintenance" defaultValue={String(selection.maintenance??'')} maxLength={180}/></label></>}</div>
    {step>0&&<button type="button" className="button ghost" onClick={()=>setStep(0)}>Back</button>}<button className="button" disabled={busy}>{busy?'Calculating…':step===0?'Continue':'Get estimate'} ↗</button><p role="alert">{error}</p></form>:<>
    <h2>{result?new Intl.NumberFormat(undefined,{style:'currency',currency:result.currency,maximumFractionDigits:0}).formatRange(result.minimum,result.maximum):'Request a quotation'}</h2><p>{result?'This estimate is indicative. A binding quotation requires a reviewed scope.':'The studio can prepare a quotation after reviewing your scope.'}</p><pre>{brief}</pre>
    <div className="actions"><button className="button" onClick={()=>void pdf()}>Download PDF brief</button><a className="button ghost" href={'/contact?brief='+encodeURIComponent(brief)}>Submit as enquiry</a><Link className="button ghost" href="/booking">Book a consultation</Link><button className="text-link" onClick={()=>{setStep(0);setSelection({});setFeatureList('');}}>Restart</button></div></>}</div>;
}
