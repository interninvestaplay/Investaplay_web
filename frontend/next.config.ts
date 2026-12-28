import type {NextConfig} from 'next';
import {networkInterfaces} from 'node:os';
import {PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD} from 'next/constants';

const config=(phase:string):NextConfig=>({
  distDir:phase===PHASE_DEVELOPMENT_SERVER?'.next-dev':'.next',
  poweredByHeader:false,
  ...(phase===PHASE_PRODUCTION_BUILD && {output:'export'}),
  allowedDevOrigins:(networkInterfaces()['Wi-Fi']??[])
    .filter(address=>address.family==='IPv4'&&!address.internal)
    .map(address=>address.address),
  trailingSlash:true,
  images:{unoptimized:true},
});
export default config;
