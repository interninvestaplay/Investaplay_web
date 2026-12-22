'use client';
import {useSearchParams} from 'next/navigation';
import {mediaUrl,leadsExportUrl} from '@/lib/api';
import {StudioWordmark} from '@/components/studio-wordmark';
import Link from 'next/link';
import './admin.css';
import {FactorSettings,IntegrationStatus,SearchConsole} from '@/components/integration-ui';
import {ActionForm,AvailabilityForm,BlockSlot,ContentEditor,DeleteButton,LeadEditor,Login,MarkRead,Metrics,PricingForm,SimpleEditor,SlotForm,UploadForm} from '@/components/admin-ui';
import {dashboard,type Panel} from '@/lib/dashboard';
import {textFields} from '@/lib/content';

const navigation=[['overview','Overview'],['content','Content'],['leads','Enquiries & leads'],['bookings','Consultations'],['applications','Recruitment'],['media','Media library'],['pricing','Estimator pricing'],['notifications','Notifications'],['integrations','Integrations'],['search','Search Console'],['delivery','Email delivery'],['profile','Profile']];
type Search=Record<string,string|string[]|undefined>;
const perPage=20;
function query(search:Search,name:string){return typeof search[name]==='string'?search[name].slice(0,180):'';}
function Filters({view,q,filter,options}:{view:string;q:string;filter:string;options:string[]}) {
  return <form className="filter"><input type="hidden" name="view" value={view}/><label>Search<input name="q" defaultValue={q}/></label>
    {!!options.length&&<label>Filter<select name="filter" defaultValue={filter}><option value="">All</option>{options.map(value=><option key={value}>{value}</option>)}</select></label>}<button className="button">Apply</button></form>;
}
function Pager({view,q,filter,page,more}:{view:string;q:string;filter:string;page:number;more:boolean}) {
  const href=(value:number)=>'/admin?'+new URLSearchParams({view,q,filter,page:String(value)});
  return <div className="actions">{page>1&&<Link className="button ghost" href={href(page-1)}>Previous</Link>}{more&&<Link className="button ghost" href={href(page+1)}>Next</Link>}<span className="mono">Page {page}</span></div>;
}
const empty=<p>No records found.</p>;
const date=(value:string)=>new Intl.DateTimeFormat('en-IN',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Kolkata'}).format(new Date(value))+' IST';

export default function Admin(){
  const search=Object.fromEntries(useSearchParams());
  const view=query(search,'view')||'overview',q=query(search,'q'),filter=query(search,'filter');
  const page=Math.min(1000,Math.max(1,Number.parseInt(query(search,'page'))||1));
  const edit=query(search,'edit');
  if(typeof window==='undefined'||sessionStorage.getItem('demo')!=='true'||query(search,'recovery'))return <main id="main" className="wrap admin-login"><Link className="brand" href="/"><StudioWordmark/></Link><h1>Studio administration.</h1><p>Local demo. Use a sample email and dummy password. Changes are not saved.</p><Login recovery={query(search,'recovery')}/></main>;
  const unread=0, data=dashboard({view,q,filter,edit,page:String(page)});
  return <main id="main" className="admin-shell">
    <aside className="admin-side"><Link className="brand" href="/"><StudioWordmark/></Link><details open><summary>Studio navigation</summary><nav aria-label="Admin navigation">{navigation.map(([key,label])=><Link className={key===view?'active':''} key={key} href={'/admin?view='+key}>{label}{key==='notifications'&&unread>0?' ('+unread+')':''}</Link>)}</nav></details><ActionForm action="logout" label="Sign out"/></aside>
    <section className="admin-main"><span className="mono eyebrow">Administration</span><h1>{navigation.find(([key])=>key===view)?.[1]||'Overview'}</h1>
      {panel(data,view,q,filter,edit,page,'demo@example.com',query(search,'layout'))}
    </section>
  </main>;
}
function panel(data:Panel,view:string,q:string,filter:string,edit:string,page:number,adminEmail:string,layout:string) {
  const pagination=(length:number)=><Pager view={view} q={q} filter={filter} page={page} more={length>perPage}/>;
  if(data.view==='content'){
    const {types,item,rows}=data;
    if(edit)return <><div className="actions"><Link className="text-link" href="/admin?view=content">Back to content</Link>{item&&<Link className="button ghost" href={'/admin/preview/'+item.id}>Preview saved content</Link>}</div><ContentEditor key={item?.id||edit} item={item?{...item,body:item.body,fields:textFields(item.fields),publishAt:item.publishAt}:undefined} initialKind={edit==='site'?'SETTINGS':undefined}/></>;
    return <><div className="actions"><Link className="button" href="/admin?view=content&edit=new">New entry</Link><Link className="button ghost" href="/admin?view=content&edit=site">Website settings</Link></div><Filters view={view} q={q} filter={filter} options={types}/>{!rows.length&&empty}
      {rows.slice(0,perPage).map(item=><div className="admin-row" key={item.id}><div><b>{item.title}</b><small>{item.kind} / {item.slug} · {item.published?item.publishAt&&new Date(item.publishAt)>new Date()?'Scheduled':'Published':'Draft'}</small></div><Link className="button ghost" href={'/admin?view=content&edit='+item.id}>Edit</Link><DeleteButton action="content-delete" id={item.id}/></div>)}{pagination(rows.length)}</>;
  }
  if(data.view==='leads'){
    const {rows,allStatuses}=data;
    const render=(item:typeof rows[number])=><details key={item.id}><summary>{item.name} · {item.status.toLowerCase().replaceAll('_',' ')}</summary><p>{item.email} · {item.company} · {item.phone}</p><p>{item.service} · {item.budget} · {item.timeline}</p><p>{item.description}</p>{item.briefId&&<a className="text-link" href={mediaUrl(item.briefId)}>Download project brief</a>}{item.activities.map(note=><p key={note.id}><time>{date(note.createdAt)}</time> · {note.note}</p>)}<LeadEditor id={item.id} status={item.status} statuses={allStatuses} followUp={item.followUp}/></details>;
    return <><div className="actions"><a className="button ghost" href={leadsExportUrl} download>Export CSV</a><Link className="button ghost" href={'/admin?'+new URLSearchParams({view,q,filter,layout:layout==='board'?'list':'board'})}>{layout==='board'?'List view':'Kanban view'}</Link></div><Filters view={view} q={q} filter={filter} options={allStatuses}/>{!rows.length&&empty}
    {layout==='board'?<div className="kanban">{allStatuses.map(status=><section key={status}><h2>{status.replaceAll('_',' ')}</h2>{rows.slice(0,perPage).filter(item=>item.status===status).map(render)}</section>)}</div>:rows.slice(0,perPage).map(render)}{pagination(rows.length)}</>;
  }
  if(data.view==='bookings'){
    const {rows,slots,statuses,timeZone}=data;
    return <><details><summary>Manage availability</summary><SlotForm/><details><summary>Generate slots for working days</summary><AvailabilityForm timeZone={timeZone}/></details>{slots.map(slot=><div className="admin-row" key={slot.id}><span>{date(slot.startsAt)} – {date(slot.endsAt)}{slot.blocked?' · Blocked':''}</span><BlockSlot id={slot.id} blocked={slot.blocked}/><DeleteButton action="slot-delete" id={slot.id}/></div>)}</details><Filters view={view} q={q} filter={filter} options={statuses}/>{!rows.length&&empty}{rows.slice(0,perPage).map(item=><details key={item.id}><summary>{item.name} · {date(item.slot.startsAt)} · {item.status}</summary><p>{item.email}</p><p>{item.purpose}</p>{data.calendar&&<p className="mono">{item.calendarError|| (item.calendarVersion===item.calendarSyncedVersion?'Calendar synced':'Calendar sync queued')}</p>}<SimpleEditor id={item.id} kind="booking" status={item.status} statuses={item.status==='CANCELLED'?['CANCELLED']:statuses} notes={item.notes}/></details>)}{pagination(rows.length)}</>;
  }
  if(data.view==='applications'){
    const {rows,statuses}=data;
    return <><Link className="text-link" href="/admin?view=content&filter=JOB">Manage job openings</Link><Filters view={view} q={q} filter={filter} options={statuses}/>{!rows.length&&empty}
    {rows.slice(0,perPage).map(item=><details key={item.id}><summary>{item.name} · {item.jobSlug} · {item.status}</summary><p>{item.email}</p><p>{item.message}</p><a className="text-link" href={mediaUrl(item.resumeId)}>Download private resume</a><SimpleEditor id={item.id} kind="application" status={item.status} statuses={statuses} notes={item.notes}/></details>)}{pagination(rows.length)}</>;
  }
  if(data.view==='media'){
    const {rows,categories}=data;
    return <>{data.uploads?<UploadForm/>:<p>Configure S3-compatible storage to upload media.</p>}<Filters view={view} q={q} filter={filter} options={categories.map(item=>item.category)}/>{!rows.length&&empty}
    {rows.slice(0,perPage).map(item=><div key={item.id} className="admin-row"><div><a className="text-link" href={mediaUrl(item.id)}>{item.name}</a><small>{item.size.toLocaleString()} bytes · {item.category} · {item.alt}</small><code>{mediaUrl(item.id)}</code></div><DeleteButton action="media-delete" id={item.id}/></div>)}{pagination(rows.length)}</>;
  }
  if(data.view==='pricing'){
    const {options,rules}=data;
    return options.length?<PricingForm options={options} rules={rules}/>:<p>Publish a service before configuring pricing.</p>;
  }
  if(data.view==='notifications'){
    const {rows,due}=data;
    return <><h2>Due follow-ups</h2>{due.length?due.map(item=><p key={item.id}><Link className="text-link" href={'/admin?view=leads&q='+encodeURIComponent(item.email)}>{item.name}</Link> · {item.followUp&&date(item.followUp)}</p>):empty}
    <h2>Inbox</h2>{!rows.length&&empty}{rows.slice(0,perPage).map(item=><div className="admin-row" key={item.id}><p>{item.message}<small>{date(item.createdAt)}</small></p>{!item.readAt&&<MarkRead id={item.id}/>}</div>)}{pagination(rows.length)}</>;
  }
  if(data.view==='integrations')return <IntegrationStatus rows={data.rows}/>;
  if(data.view==='search')return <SearchConsole configured={data.configured}/>;
  if(data.view==='delivery'){
    const {rows}=data;
    return <><p>{data.smtp?'SMTP configured. Start the integration worker to process queued messages.':'SMTP disabled.'}</p>{!rows.length&&empty}
      {rows.slice(0,perPage).map(item=><details key={item.id}><summary>{item.subject} · {item.state}</summary><p>{date(item.createdAt)} · {item.attempts} attempts</p>{item.state==='QUEUED'&&<p>Next eligible attempt {date(item.nextAttempt)}</p>}{item.logs.map(log=><p key={log.id}>{date(log.createdAt)} · {log.result}</p>)}</details>)}{pagination(rows.length)}</>;
  }
  if(data.view==='profile'){
    return <><p>{adminEmail}</p><FactorSettings enabled={data.enabled} available={data.available}/><h2>Change password</h2><ActionForm action="password" label="Change password"><label>Current password<input name="current" type="password" autoComplete="current-password" required/></label><label>New password<input name="next" type="password" autoComplete="new-password" minLength={16} maxLength={200} required/></label></ActionForm></>;
  }
  const {stats,activity,enquiries,won}=data;
  return <><div className="stat-grid">{stats.map(([name,value])=><div key={name}><span className="mono">{name}</span><strong>{value}</strong></div>)}</div><p>{enquiries?'Lead conversion: '+new Intl.NumberFormat('en',{style:'percent',maximumFractionDigits:1}).format(won/enquiries):'Lead conversion will appear after the first enquiry.'}</p><Metrics data={stats.slice(0,5).map(([name,value])=>({name,value}))}/><h2>Recent activity</h2>{activity.length?activity.map(event=><p key={event.id}>{event.action} · {date(event.createdAt)}</p>):empty}</>;
}
