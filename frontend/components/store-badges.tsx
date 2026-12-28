export function GooglePlayIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285F4" d="M3.6 2.3A1.7 1.7 0 0 0 3 3.7v16.6a1.7 1.7 0 0 0 .6 1.4l.1.1 9.3-9.3v-.2L3.7 2.2z"/>
    <path fill="#FBBC05" d="m16.1 15.6-3.1-3.1v-.2l3.1-3.1.1.1 3.7 2.1c1 .6 1 1.6 0 2.2l-3.7 2.1z"/>
    <path fill="#EA4335" d="m16.2 15.5-3.2-3.2-9.4 9.4c.4.4 1 .4 1.7 0l10.9-6.2"/>
    <path fill="#34A853" d="M16.2 8.5 5.3 2.3c-.7-.4-1.3-.4-1.7 0l9.4 9.4z"/>
  </svg>;
}

export function AppStoreIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16.4 12.7c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5.8-3.1.8-.7 0-1.7-.8-2.8-.7-1.4 0-2.7.8-3.4 2.1-1.5 2.5-.4 6.3 1 8.3.7 1 1.5 2.1 2.6 2.1 1-.1 1.5-.7 2.7-.7 1.2 0 1.6.7 2.7.7 1.1 0 1.9-1 2.6-2 .8-1.2 1.1-2.3 1.1-2.4 0-.1-2.2-.9-2.2-3.3zM14.3 6.3c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2z"/>
  </svg>;
}

export function StoreButtons({play,apple,showAppleSoon=false}:{play?:string;apple?:string;showAppleSoon?:boolean}) {
  if(!play&&!apple&&!showAppleSoon)return null;
  return <div className="store-pair">
    {play&&<a className="store-link" href={play}><GooglePlayIcon/><span><small>Get it on</small>Google Play</span></a>}
    {apple?<a className="store-link" href={apple}><AppStoreIcon/><span><small>Download on the</small>App Store</span></a>
      :showAppleSoon&&<span className="store-pending"><AppStoreIcon/><span><small>Coming soon</small>App Store</span></span>}
  </div>;
}
