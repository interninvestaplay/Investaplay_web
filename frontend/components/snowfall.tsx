'use client';

import { useEffect, useState } from 'react';
import { Snowflake } from 'lucide-react';

export function isWinterSeason(date: Date = new Date()) {
  const month = date.getMonth();
  return month === 10 || month === 11 || month === 0 || month === 1;
}

export function Snowfall() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(isWinterSeason());
  }, []);

  if (!active) return null;

  return (
    <div className="snowfall" aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => {
        const crystal = i % 3 === 0;
        const size = crystal ? 19 + (i % 13) : 4 + (i % 5);
        return (
          <span
            key={i}
            style={{
              left: ((i * 37 + 3) % 100) + '%',
              width: size,
              height: size,
              opacity: crystal ? 0.15 + ((i * 13) % 24) / 100 : 0.22,
              animationDuration: 10 + ((i * 7) % 13) + 's',
              animationDelay: (-((i * 43 + 11) % 100) / 100) * (10 + ((i * 7) % 13)) + 's',
            }}
          >
            {crystal && <Snowflake size={size} strokeWidth={1.8} />}
          </span>
        );
      })}
    </div>
  );
}
