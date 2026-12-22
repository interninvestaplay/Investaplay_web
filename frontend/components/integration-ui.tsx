'use client';
import {updateFactor,checkIntegration,searchReport,type IntegrationRow,type SearchRow} from '@/lib/api';
import {useState,type FormEvent} from 'react';
import Link from 'next/link';

export function FactorSettings({enabled,available}:{enabled:boolean;available:boolean}){
  const [secret,setSecret]=useState('');
  const [codes,setCodes]=useState<string[]>([]);
  const [done,setDone]=useState(false);
  const [message,setMessage]=useState('');
  const [busy,setBusy]=useState(false);
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();setBusy(true);setMessage('');
    const form=event.currentTarget;
    try{
      const action=enabled?'disable':secret?'confirm':'start';
      const result=await updateFactor(action,new FormData(form));
      if(result.secret)setSecret(result.secret);
      if(result.codes){setCodes(result.codes);setSecret('');setDone(true);}
      if(result.disabled)setDone(true);
      form.reset();
    }catch(error){setMessage(error instanceof Error?error.message:'Could not update authentication.');}
    finally{setBusy(false);}
  }
  return <section><h2>Two-factor authentication</h2>
    {done?<><p>{codes.length?'Save these one-time recovery codes somewhere private before signing in again.':'Two-factor authentication is disabled.'}</p>{codes.length>0&&<ul className="factor-codes">{codes.map(code=><li key={code}><code>{code}</code></li>)}</ul>}<Link className="button" href="/admin">Sign in again</Link></>:<>
      <p>{enabled?'Enabled. Disabling requires your password and a fresh authenticator or recovery code.':available?'Add a second factor using a TOTP authenticator app.':'Configure APP_DATA_KEY to enable enrollment.'}</p>
      {secret&&<p>Enter this key manually in your authenticator as a time-based account with six digits and a 30-second period. <code className="factor-secret">{secret}</code></p>}
      {available&&<form className="admin-form" onSubmit={submit}>
        <label>Current password<input type="password" name="password" autoComplete="current-password" required maxLength={200}/></label>
        {(enabled||secret)&&<label>{enabled?'Authenticator or recovery code':'Current authenticator code'}<input name="code" autoComplete="one-time-code" inputMode={enabled?'text':'numeric'} required maxLength={24}/></label>}
        <button className="button" disabled={busy}>{enabled?'Disable two-factor authentication':secret?'Confirm enrollment':'Start enrollment'}</button>
        <span role="status">{message}</span>
      </form>}
    </>}
  </section>;
}

export function IntegrationStatus({rows}:{rows:IntegrationRow[]}){
  const [results,setResults]=useState<Record<string,string>>({});
  async function check(feature:string){
    setResults(previous=>({...previous,[feature]:'Checking connection…'}));
    let status:string;
    try{status=await checkIntegration(feature);}
    catch(error){status=error instanceof Error?error.message:'Connection check failed.';}
    setResults(previous=>({...previous,[feature]:status}));
  }
  return <div className="integration-grid">{rows.map(row=><article className="integration-card" key={row.id}>
    <h2>{row.label}</h2><p className="mono">{row.configured?'Configured':'Disabled'}</p>
    {row.note&&<p>{row.note}</p>}
    {row.configured&&row.id!=='analytics'&&<button type="button" className="button ghost" disabled={results[row.id]==='Checking connection…'} onClick={()=>void check(row.id)}>Check connection</button>}
    {results[row.id]&&<p role="status">{results[row.id]}</p>}
  </article>)}</div>;
}
export function SearchConsole({configured}:{configured:boolean}){
  const [rows,setRows]=useState<SearchRow[]|null>(null);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const date=(days:number)=>new Date(Date.now()-days*86_400_000).toISOString().slice(0,10);
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();setBusy(true);setError('');setRows(null);
    try{setRows(await searchReport(new FormData(event.currentTarget)));}
    catch(error){setError(error instanceof Error?error.message:'Search Console is unavailable.');}
    finally{setBusy(false);}
  }
  if(!configured)return <p>Configure an authorized Search Console property and OAuth credentials to view reports.</p>;
  return <><form className="filter" onSubmit={submit}>
    <label>Start date<input name="startDate" type="date" defaultValue={date(30)} required/></label>
    <label>End date<input name="endDate" type="date" defaultValue={date(3)} required/></label>
    <label>Group by<select name="dimension"><option value="date">Date</option><option value="page">Page</option><option value="query">Query</option></select></label>
    <button className="button" disabled={busy}>{busy?'Loading report…':'Load report'}</button>
    </form><p role="status">{error||(!rows?'':rows.length?rows.length+' rows returned.':'No data for the selected dates.')}</p>
    {!!rows?.length&&<div className="search-results" tabIndex={0} role="region" aria-label="Google Search Console results"><table><thead><tr>{['Group','Clicks','Impressions','CTR','Position'].map(name=><th key={name} scope="col">{name}</th>)}</tr></thead><tbody>
    {rows.map(row=><tr key={JSON.stringify(row.keys)}><th scope="row">{row.keys.join(' · ')}</th><td>{row.clicks}</td><td>{row.impressions}</td><td>{new Intl.NumberFormat(undefined,{style:'percent',maximumFractionDigits:2}).format(row.ctr)}</td><td>{row.position.toFixed(1)}</td></tr>)}
    </tbody></table></div>}</>;
}
