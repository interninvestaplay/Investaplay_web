'use client';

import { useState, type ReactNode } from 'react';
import { Pause, Play } from 'lucide-react';
import styles from './hero-products.module.css';

type TechInfo = { name: string; group: string };

function readTech(target: EventTarget | null): TechInfo | null {
  if (!(target instanceof Element)) return null;
  const mark = target.closest('[data-tech]');
  if (!mark) return null;
  const name = mark.getAttribute('data-tech');
  const group = mark.getAttribute('data-group') || '';
  return name ? { name, group } : null;
}

export function MotionField({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState<TechInfo | null>(null);

  return (
    <div
      className={styles.stage}
      data-paused={paused}
      onMouseOver={(e) => {
        const info = readTech(e.target);
        if (info) setActive(info);
      }}
      onMouseLeave={() => setActive(null)}
      onClick={(e) => {
        const info = readTech(e.target);
        if (info) setActive(info);
      }}
    >
      {children}
      {active && (
        <div className={styles.badge} aria-hidden="true">
          <strong>{active.name}</strong>
          {active.group && <span>{active.group}</span>}
        </div>
      )}
      <button
        className={styles.control}
        type="button"
        aria-label={paused ? 'Play hero animation' : 'Pause hero animation'}
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play size={15} /> : <Pause size={15} />}
      </button>
    </div>
  );
}
