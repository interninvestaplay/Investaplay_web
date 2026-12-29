import {
  siGooglecloud,
  siNvidia,
  siTensorflow,
  siKubernetes,
  siDocker,
  siGooglegemini,
  siSupabase,
} from 'simple-icons';
import { MotionField } from './motion-field';
import styles from './hero-products.module.css';

// Keep the icon library on the server. Only the selected SVG paths reach the page.
const ar = {
  slug: 'ar',
  title: 'Augmented reality (AR)',
  path: 'M2 7V3a1 1 0 0 1 1-1h4M17 2h4a1 1 0 0 1 1 1v4M22 17v4a1 1 0 0 1-1 1h-4M7 22H3a1 1 0 0 1-1-1v-4M12 5l6 3.5v7L12 19l-6-3.5v-7L12 5ZM6 8.5l6 3.5 6-3.5M12 12v7',
};
const vr = {
  slug: 'vr',
  title: 'Virtual reality (VR)',
  path: 'M5 5h14q3 0 3 3v8q0 3-3 3h-2q-2 0-3-2l-1-2q-1-1.5-2 0l-1 2q-1 2-3 2H5q-3 0-3-3V8q0-3 3-3ZM5 9h14M6 13h1M17 13h1',
};

const marks = [
  [siGooglegemini, 286, 224, 78, '#bb98ff', 'AI & Future'],
  [ar, 125, 143, 49, '#a7e9ff', 'AI & Future'],
  [vr, 438, 128, 56, '#dfaaff', 'AI & Future'],
  [siGooglecloud, 467, 300, 48, '#8cb8ff', 'Cloud & DevOps'],
  [siDocker, 150, 331, 52, '#609dff', 'Cloud & DevOps'],
  [siNvidia, 255, 64, 42, '#a6da74', 'AI & Future'],
  [siTensorflow, 514, 81, 36, '#ffae65', 'AI & Future'],
  [siKubernetes, 341, 382, 46, '#708fff', 'Cloud & DevOps'],
  [siSupabase, 48, 260, 38, '#62e8b0', 'Cloud & DevOps'],
] as const;

const routes = [
  'M125 143 Q205 185 286 224 Q362 175 438 128 T514 81',
  'M48 260 Q167 242 286 224 Q376 262 467 300',
  'M150 331 Q245 356 341 382 Q314 303 286 224',
  'M-780 108 C-230 -30 -74 260 125 143 S270 108 286 224 S408 368 467 300 S592 106 886 198',
  'M-640 408 C-285 282 -100 478 48 260 Q94 191 125 143 Q154 76 255 64 T438 128 Q484 105 514 81 T820 -17',
  'M-340 460 C-44 470 51 308 150 331 S228 255 286 224 S372 132 438 128 S690 174 782 71',
  'M48 260 Q152 445 341 382 Q404 341 467 300 Q452 214 438 128',
  'M255 64 Q270 144 286 224 Q218 278 150 331',
];

export function HeroProducts() {
  return (
    <MotionField>
      <svg className={styles.network} viewBox="0 0 600 430" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="tech-fade">
            <stop offset=".45" stopColor="#11112b" />
            <stop offset="1" stopColor="#11112b" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="tech-halo">
            <stop stopColor="#488bff" stopOpacity=".28" />
            <stop offset="1" stopColor="#8667ff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="tech-wire" gradientUnits="userSpaceOnUse" x1="-270" x2="700">
            <stop stopColor="#7979fe" stopOpacity="0" />
            <stop offset=".47" stopColor="#97b9ff" stopOpacity=".36" />
            <stop offset=".8" stopColor="#bc9dff" stopOpacity=".37" />
            <stop offset="1" stopColor="#9688ff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="286" cy="224" r="215" fill="url(#tech-halo)" />
        {routes.map((d, i) => (
          <g key={d}>
            <path d={d} stroke="url(#tech-wire)" strokeWidth=".95" />
            <path
              d={d}
              className={styles.packet}
              pathLength="1000"
              stroke={i % 2 ? '#b391ff' : '#7cdfff'}
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeDasharray="5 995"
              style={{ animationDelay: -i * 2.3 + 's', animationDuration: 7 + i * 0.8 + 's' }}
            />
          </g>
        ))}
        {marks.map(([icon, x, y, size, color, group], i) => (
          <g
            key={icon.slug}
            transform={'translate(' + x + ' ' + y + ')'}
            className={styles.mark}
            data-tech={icon.title}
            data-group={group}
          >
            <circle r={size * 1.03} fill="url(#tech-fade)" />
            <g className={styles.float} style={{ animationDelay: -i * 0.87 + 's' }}>
              <svg x={-size / 2} y={-size / 2} width={size} height={size} viewBox="0 0 24 24">
                {icon === ar || icon === vr ? (
                  <path
                    d={icon.path}
                    fill="none"
                    stroke={color}
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ) : (
                  <path fill={color} d={icon.path} />
                )}
              </svg>
            </g>
            <title>{icon.title}</title>
          </g>
        ))}
      </svg>
    </MotionField>
  );
}
