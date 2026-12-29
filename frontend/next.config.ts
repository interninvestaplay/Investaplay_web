import type { NextConfig } from 'next';
import { networkInterfaces } from 'node:os';
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from 'next/constants';

const devDir = process.env.PORT === '3001' ? '.next-dev-3001' : '.next-dev';
const config = (phase: string): NextConfig => ({
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? devDir : '.next',
  outputFileTracingRoot: __dirname,
  poweredByHeader: false,
  // Keep scheduled content consistent between exported routes and client navigation.
  env: phase === PHASE_PRODUCTION_BUILD ? { NEXT_PUBLIC_CATALOG_TIME: String(Date.now()) } : {},
  ...(phase === PHASE_PRODUCTION_BUILD && { output: 'export' }),
  allowedDevOrigins: (networkInterfaces()['Wi-Fi'] ?? [])
    .filter((address) => address.family === 'IPv4' && !address.internal)
    .map((address) => address.address),
  trailingSlash: true,
  images: { unoptimized: true },
});
export default config;
