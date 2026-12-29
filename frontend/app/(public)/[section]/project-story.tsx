'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { Walkthrough } from '@/components/walkthrough';
import { gameDestinations } from '@/lib/destinations';
import styles from './about.module.css';

const stories = {
  web: [
    {
      name: 'Land partnerships',
      title: 'What can I do with my land?',
      copy: 'Terracrest works with owners who want to sell land, find a development partner or restart a stalled project. We gave those three decisions their own starting points on a dedicated site.',
      href: 'https://www.terracrestproperties.com/',
      poster: '/work/land.webp',
    },
    {
      name: 'Property search',
      title: 'Where can I find a home?',
      copy: 'A house hunter comes to Terracrest with a different question. On the second site, the first choice is whether to buy, sell or rent. From there, visitors can go straight to the properties.',
      href: 'https://terracrestproperties.in/',
      poster: '/work/buy.webp',
    },
  ],
  games: [
    {
      name: 'LudoLion',
      title: 'One phone, a whole table of players.',
      copy: 'Pass the phone around for a local Ludo match, invite friends to a private room or play against the computer. We put all three ways to play on the same menu.',
      href: gameDestinations.ludolion,
      shots: ['/ludolion/2.webp', '/ludolion/3.webp'],
      alt: 'Main menu and Ludo board',
    },
    {
      name: 'QuizzyFox',
      title: 'Four answers and a ticking clock.',
      copy: 'In a QuizzyFox battle, the clock sits between the two scores. The question stays in view above four answers, with a hint and extra time within reach at the bottom.',
      href: gameDestinations.quizzyfox,
      shots: ['/quizzyfox/home.jpeg', '/quizzyfox/quiz.jpeg'],
      alt: 'Practice modes and a timed quiz battle',
    },
    {
      name: 'RummyBee',
      title: 'A first look at RummyBee.',
      copy: 'The opening screen of our next card game takes you into a sunlit courtyard. Look above the lettering for the three face-up cards and our little bee.',
      href: gameDestinations.rummybee,
      splash: '/rummybee.jpeg',
    },
  ],
};

export function ProjectStory({ series }: { series: keyof typeof stories }) {
  const [index, select] = useState(0);
  const entries = stories[series],
    item = entries[index];
  const label = series === 'web' ? 'Terracrest Properties' : 'PlayzyFox';
  const local = item.href.startsWith('/');
  return (
    <article className={styles.feature}>
      <div className={styles.controls}>
        <h3>{label}</h3>
        <div role="group" aria-label={label + ' previews'}>
          {entries.map(({ name }, i) => (
            <button key={name} type="button" aria-pressed={index === i} onClick={() => select(i)}>
              {name}
            </button>
          ))}
        </div>
      </div>
      <div key={item.name} className={styles.visual}>
        {'poster' in item ? (
          <Walkthrough poster={item.poster} title={item.name}>
            <Image src={item.poster} width={1440} height={900} alt={'Terracrest ' + item.name} loading="lazy" decoding="async" />
          </Walkthrough>
        ) : item.shots ? (
          <div className={styles.phones} role="img" aria-label={item.alt}>
            {item.shots.map((src) => (
              <Image
                key={src}
                src={src}
                width={item.name === 'LudoLion' ? 332 : 720}
                height={item.name === 'LudoLion' ? 592 : 1600}
                alt=""
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>
        ) : (
          <Image
            src={item.splash}
            width={1280}
            height={720}
            alt="RummyBee courtyard splash screen"
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
      <div className={styles.copy} aria-live="polite">
        <h4>{item.title}</h4>
        <p>{item.copy}</p>
        <a
          className="studio-action"
          href={item.href}
          target={local ? undefined : '_blank'}
          rel="noopener noreferrer"
        >
          {local
            ? 'Release details'
            : series === 'web'
              ? 'Visit website'
              : 'Get ' + item.name + ' on Google Play'}{' '}
          <ArrowUpRight />
        </a>
      </div>
    </article>
  );
}
