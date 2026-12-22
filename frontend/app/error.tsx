'use client';
export default function ErrorPage({reset}:{reset:()=>void}){return <main id="main" className="wrap page-head"><h1 className="display">Something went wrong<span className="dot">.</span></h1><button className="button" onClick={reset}>Try again</button></main>;}
