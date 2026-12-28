import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowUpRight,
  ArrowUp,
  ArrowRight,
  ShieldCheck,
  FileText,
  Trophy,
  UserRoundMinus,
  Cookie,
  Gift,
  Mail,
  Users,
} from 'lucide-react';
import { businessEmail, list } from '@/lib/content';
import { gameDestinations } from '@/lib/destinations';
import { RummyCountdown, RummySplash } from '@/components/rummy-launch';
import { SocialLinks } from '@/components/social-links';
import pages from '@/lib/player-pages.json';
import { DeletionRequest } from './deletion-request';
import { Contents } from './contents';
import './player.css';

type Topic = keyof typeof pages;
type Props = { params: Promise<{ topic: Topic }> };
const policies: Topic[] = [
  'privacy-policy',
  'delete-account',
  'leaderboard-policy',
  'terms',
  'cookie-policy',
];
const icons = {
  'privacy-policy': ShieldCheck,
  'delete-account': UserRoundMinus,
  'leaderboard-policy': Trophy,
  terms: FileText,
  'cookie-policy': Cookie,
  'referral-rules': Gift,
  invite: Users,
  contact: Mail,
};
const labels: Record<Topic, string> = {
  home: 'Home',
  games: 'Games',
  upcoming: 'Upcoming',
  features: 'Features',
  about: 'About',
  community: 'Community',
  invite: 'Invite friends',
  'referral-rules': 'Referral rules',
  contact: 'Press kit',
  'privacy-policy': 'Privacy',
  'delete-account': 'Account deletion',
  'leaderboard-policy': 'Leaderboard',
  terms: 'Terms',
  'cookie-policy': 'Cookies',
};
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(pages).map((topic) => ({ topic }));
}
export async function generateMetadata({ params }: Props) {
  return { title: pages[(await params).topic].title };
}

// Only render bundled, allowlisted markup.
function Copy({ html }: { html: string }) {
  return <div className="player-copy" dangerouslySetInnerHTML={{ __html: html }} />;
}
function Artwork({ topic }: { topic: Topic }) {
  if (topic === 'upcoming')
    return (
      <div className="launch-art">
        <RummySplash />
      </div>
    );
  if (topic in icons) {
    const Icon = icons[topic as keyof typeof icons];
    return (
      <div className="paper-art" aria-hidden="true">
        <div>
          <Icon strokeWidth={1.4} />
          <i />
          <i />
          <i />
        </div>
      </div>
    );
  }
  return (
    <div className="play-art" aria-hidden="true">
      <Image src="/ludolion/2.webp" alt="" width={337} height={592} priority />
      <Image
        src={topic === 'community' ? '/quizzyfox/leaderboard.jpeg' : '/quizzyfox/quiz.jpeg'}
        alt=""
        width={720}
        height={1600}
        priority
      />
    </div>
  );
}

const artwork: Record<string, string> = {
  ludolion: '/ludolion/icon.jpeg',
  quizzyfox: '/quizzyfox/icon.png',
  rummybee: '/rummybee.jpeg',
};

function Catalogue({ topic }: { topic: Topic }) {
  const games = list('GAME');
  if (topic === 'upcoming')
    return (
      <div className="launch-details">
        <p>{games.find((game) => game.slug === 'rummybee')?.summary}</p>
        <RummyCountdown />
      </div>
    );
  return (
    <div className={topic === 'home' ? 'studio-titles' : 'game-directory'}>
      {games.map((game) => {
        const href = gameDestinations[game.slug];
        const external = href.startsWith('https:');
        return (
          <a
            key={game.id}
            href={href}
            target={external ? '_blank' : undefined}
            rel="noopener noreferrer"
          >
            <Image src={artwork[game.slug]} width={100} height={100} alt="" />
            {topic === 'home' ? (
              <span>{game.title}</span>
            ) : (
              <div>
                <h2>{game.title}</h2>
                <p>{game.summary}</p>
                <strong>{external ? 'Google Play' : 'Launch countdown'}</strong>
              </div>
            )}
            <ArrowUpRight />
          </a>
        );
      })}
    </div>
  );
}

export default async function PlayerPage({ params }: Props) {
  const { topic } = await params;
  const page = pages[topic],
    legal = policies.includes(topic);
  const lead =
    !legal && topic !== 'referral-rules' ? page.html.match(/^<p>(.*?)<\/p>/)?.[1] : undefined;
  let html = lead ? page.html.replace(/^<p>.*?<\/p>/, '') : page.html;
  const email = businessEmail();
  const items: string[] = [];
  html = html.replace(/<h2>(.*?)<\/h2>/g, (_, text: string) => {
    if (text.startsWith('Last updated')) return '<p>' + text + '</p>';
    items.push(text.replace(/<[^>]+>/g, '').replaceAll('&amp;', '&'));
    return '<h2 id="part-' + (items.length - 1) + '">' + text + '</h2>';
  });
  if (topic === 'delete-account') items.push('Prepare your deletion request');
  const topics: Topic[] = legal
    ? policies
    : [
        'home',
        'games',
        'upcoming',
        'features',
        'community',
        'about',
        'invite',
        'referral-rules',
        'contact',
      ];
  const next = topics[(topics.indexOf(topic) + 1) % topics.length];
  return (
    <article className={'player-page topic-' + topic} id="player-top">
      <header className="player-banner">
        <div className="wrap">
          <div>
            <div className="player-kicker">
              <Link href="/">Investaplay</Link>
              <span />
              {legal ? 'Legal centre' : 'Games'}
            </div>
            <h1>{page.title}</h1>
            {lead && <Copy html={lead} />}
            {topic === 'delete-account' && (
              <a
                href={'#part-' + (items.length - 1)}
                className="banner-action studio-action on-dark"
              >
                Prepare request <ArrowRight size={18} />
              </a>
            )}
            {topic === 'home' && (
              <Link href="/play/games/" className="banner-action studio-action on-dark">
                Explore games <ArrowRight size={18} />
              </Link>
            )}
          </div>
          <Artwork topic={topic} />
        </div>
      </header>
      <nav className="player-tabs wrap" aria-label={legal ? 'Policies' : 'Explore games'}>
        {topics.map((key) => (
          <Link
            key={key}
            href={'/play/' + key + '/'}
            aria-current={key === topic ? 'page' : undefined}
          >
            {labels[key]}
          </Link>
        ))}
      </nav>
      <div className="wrap player-body">
        {['home', 'games', 'features', 'upcoming'].includes(topic) ? (
          <Catalogue topic={topic} />
        ) : (
          <div className={items.length >= 2 ? 'reader indexed' : 'reader'}>
            {items.length >= 2 && <Contents items={items} />}
            <div>
              {topic === 'community' && <SocialLinks />}
              {topic === 'contact' ? (
                <div className="player-copy">
                  {html.split('{{businessEmail}}').map((part, index) => (
                    <div key={index}>
                      {index === 1 && <a href={'mailto:' + email}>{email}</a>}
                      <Copy html={part} />
                    </div>
                  ))}
                </div>
              ) : (
                <Copy html={html} />
              )}
              {topic === 'delete-account' && <DeletionRequest index={items.length - 1} />}
              {topic === 'about' && (
                <Link className="reader-link studio-action" href="/#team">
                  Meet the team <ArrowUpRight />
                </Link>
              )}
              {topic === 'privacy-policy' && (
                <Link className="reader-link studio-action" href="/play/delete-account/">
                  Account deletion <ArrowUpRight />
                </Link>
              )}
            </div>
          </div>
        )}
        <nav className="reader-end" aria-label="Continue reading">
          <a className="studio-action leading-icon" href="#player-top">
            <ArrowUp size={18} /> Back to top
          </a>
          <Link className="studio-action" href={'/play/' + next + '/'}>
            {labels[next]} <ArrowRight size={20} />
          </Link>
        </nav>
      </div>
    </article>
  );
}
