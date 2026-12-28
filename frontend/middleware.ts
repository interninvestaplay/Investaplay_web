import {NextRequest,NextResponse} from 'next/server';

export function middleware(request:NextRequest) {
  const nonce=crypto.randomUUID().replaceAll('-','');
  const policy=[
    "default-src 'self'",
    "script-src 'self' 'nonce-"+nonce+"' 'strict-dynamic'"+(process.env.NODE_ENV==='development'?" 'unsafe-eval'":""),
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self'",
    "img-src 'self' data: blob: https://www.google-analytics.com",
    "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com"+(process.env.NODE_ENV==='development'?" ws:":""),
    "object-src 'none'","base-uri 'self'","form-action 'self'","frame-ancestors 'none'",
  ].join('; ');
  const headers=new Headers(request.headers);
  headers.set('x-nonce',nonce);
  headers.set('content-security-policy',policy);
  const response=NextResponse.next({request:{headers}});
  response.headers.set('Content-Security-Policy',policy);
  if(request.nextUrl.pathname.startsWith('/admin')||request.nextUrl.pathname==='/booking/manage'){
    response.headers.set('Cache-Control','private, no-store');
    response.headers.set('Referrer-Policy','no-referrer');
  }
  return response;
}
export const config={matcher:['/((?!api|_next|mark.svg|robots.txt|sitemap.xml).*)']};
