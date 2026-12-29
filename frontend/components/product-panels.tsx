import { gameAvailability } from '@/lib/destinations';
import { quizzyFoxIcon } from '@/lib/quizzyfox';
import { RummyCountdown, RummySplash } from '@/components/rummy-launch';
import type { Content } from '@/lib/content';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import { ludoLionIcon } from '@/lib/ludolion';
import { StoreButtons } from './store-badges';

export function ProductPanels({
  items,
  showcase = false,
}: {
  items: Content[];
  showcase?: boolean;
}) {
  return (
    <div className="product-panels">
      {items.map((item, i) => {
        const { play, apple, showAppleSoon } = gameAvailability(item);
        return (
          <article
            id={showcase ? undefined : item.slug}
            key={item.id}
            className={'product-panel ' + item.slug}
            data-reveal=""
          >
            <div className="product-copy">
              {!showcase && (
                <span className="mono">
                  {String(i + 1).padStart(2, '0')} / {item.category}
                </span>
              )}
              <h3>{item.title}</h3>
              {item.slug === 'rummybee' ? <RummyCountdown /> : <p>{item.summary}</p>}
              <StoreButtons play={play} apple={apple} showAppleSoon={showAppleSoon} />
              <Link className="game-more studio-action" href={'/games/' + item.slug + '/'}>
                Explore {item.title} <ArrowUpRight size={17} />
              </Link>
            </div>
            <div className="product-visual">
              {showcase && ['ludolion', 'quizzyfox'].includes(item.slug) ? (
                <GameScreens slug={item.slug} title={item.title} />
              ) : item.slug === 'rummybee' ? (
                <RummySplash />
              ) : item.slug === 'ludolion' ? (
                <div className="product-stage">
                  <Image
                    className="ludolion-panel-icon"
                    src={ludoLionIcon}
                    alt="LudoLion app icon"
                    width={260}
                    height={260}
                    unoptimized
                  />
                </div>
              ) : item.slug === 'quizzyfox' ? (
                <div className="product-stage">
                  <Image
                    src={quizzyFoxIcon}
                    width={192}
                    height={192}
                    alt="QuizzyFox app icon"
                    unoptimized
                  />
                </div>
              ) : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}

function GameScreens({ slug, title }: { slug: string; title: string }) {
  const quiz = slug === 'quizzyfox';
  const screens = quiz
    ? ['/quizzyfox/home.jpeg', '/quizzyfox/quiz.jpeg']
    : ['/ludolion/2.webp', '/ludolion/3.webp'];
  return (
    <div className="game-screens">
      {screens.map((src, index) => (
        <Image
          key={src}
          src={src}
          width={quiz ? 720 : 337}
          height={quiz ? 1600 : 592}
          alt={title + (index ? ' gameplay' : ' home screen')}
        />
      ))}
    </div>
  );
}
