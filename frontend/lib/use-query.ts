'use client';
import { useSearchParams } from 'next/navigation';

export function useQuery() {
  return Object.fromEntries(useSearchParams());
}
