import {pageMeta} from '@/lib/seo';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowUpRight,
  ArrowUp,
  ArrowRight,
  ShieldCheck,
  FileText,
  Trophy,
  UserRoundMinus,
  Cookie,
} from 'lucide-react';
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
};
const labels: Record<Topic, string> = {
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
  const { topic } = await params;
  if (!policies.includes(topic)) notFound();
  const summary: Record<Topic, string> = {
    'privacy-policy': 'Read how Investaplay handles player information and learn about your privacy choices.',
    'delete-account': 'Learn how to request deletion of an Investaplay account and review the data retention policy.',
    'leaderboard-policy': 'Review the rules for player rankings and leaderboard participation in Investaplay games.',
    terms: 'Read the terms and conditions for players using Investaplay games and related services.',
    'cookie-policy': 'Learn how Investaplay uses cookies and what choices you have when using its services.',
  };
  return pageMeta('/play/' + topic + '/', pages[topic].title, summary[topic]);
}

// Only render bundled, allowlisted markup.
function Copy({ html }: { html: string }) {
  return <div className="player-copy" dangerouslySetInnerHTML={{ __html: html }} />;
}
function Artwork({ topic }: { topic: Topic }) {
  const Icon = icons[topic];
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

export default async function PlayerPage({ params }: Props) {
  const { topic } = await params;
  if (!policies.includes(topic)) notFound();
  const page = pages[topic];
  const items: string[] = [];
  const html = page.html.replace(/<h2>(.*?)<\/h2>/g, (_, text: string) => {
    if (text.startsWith('Last updated')) return '<p>' + text + '</p>';
    items.push(text.replace(/<[^>]+>/g, '').replaceAll('&amp;', '&'));
    return '<h2 id="part-' + (items.length - 1) + '">' + text + '</h2>';
  });
  if (topic === 'delete-account') items.push('Prepare your deletion request');
  const topics = policies;
  const next = topics[(topics.indexOf(topic) + 1) % topics.length];
  return (
    <article className={'player-page topic-' + topic} id="player-top">
      <header className="player-banner">
        <div className="wrap">
          <div>
            <div className="player-kicker">
              <Link href="/">Investaplay</Link>
              <span />
              Legal centre
            </div>
            <h1>{page.title}</h1>

            {topic === 'delete-account' && (
              <a
                href={'#part-' + (items.length - 1)}
                className="banner-action studio-action on-dark"
              >
                Prepare request <ArrowRight size={18} />
              </a>
            )}
          </div>
          <Artwork topic={topic} />
        </div>
      </header>
      <nav className="player-tabs wrap" aria-label="Policies">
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
        <div className={items.length >= 2 ? 'reader indexed' : 'reader'}>
          {items.length >= 2 && <Contents items={items} />}
          <div>
            <Copy html={html} />
            {topic === 'delete-account' && <DeletionRequest index={items.length - 1} />}
            {topic === 'privacy-policy' && (
              <Link className="reader-link studio-action" href="/play/delete-account/">
                Account deletion <ArrowUpRight />
              </Link>
            )}
          </div>
        </div>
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
