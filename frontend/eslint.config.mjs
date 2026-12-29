import {FlatCompat} from '@eslint/eslintrc';
const config=[{ignores:['out/**','preview.cjs','.next/**','.next-dev*/**','.next-before-*/**','.local-test/**','.npm-cache/**','test-results/**','playwright-report/**','next-env.d.ts']}, ...new FlatCompat({baseDirectory:import.meta.dirname}).extends('next/core-web-vitals','next/typescript')];
export default config;
