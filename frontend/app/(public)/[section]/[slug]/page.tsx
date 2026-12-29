import { gameAvailability } from '@/lib/destinations';
import { pageMeta } from '@/lib/seo';
import { ArrowUpRight, ArrowDown, ArrowLeft } from 'lucide-react';
import { CareerDetail } from '@/components/careers';
import { ServicePage } from '@/components/services';
import { quizzyFoxIcon, quizzyFoxQr, quizzyFoxScreenshots } from '@/lib/quizzyfox';
import { isMediaUrl } from '@/lib/api';
import { RummyCountdown, RummySplash } from '@/components/rummy-launch';
import { siteConfig } from '@/lib/content';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  entry,
  kinds,
  list,
  safeUrl,
  settings,
  siteOrigin,
  textFields,
  type Collection,
} from '@/lib/content';
import { GameGallery } from '@/components/game-gallery';
import { Cards, DetailFields, Intro, JsonLd, RichText } from '@/components/public';
import { ManageBooking } from '@/components/forms';
import { GamePreview } from '@/components/interactions';
import { ludoLionIcon, ludoLionQr, ludoLionScreenshots } from '@/lib/ludolion';
import { StoreButtons } from '@/components/store-badges';

export function generateStaticParams() {
  return [
    { section: 'booking', slug: 'manage' },
    ...Object.entries(kinds).flatMap(([section, kind]) =>
      list(kind, '', '', 0, Infinity).map(({ slug }) => ({ section, slug })),
    ),
  ];
}
type Props = { params: Promise<{ section: string; slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section, slug } = await params;
  if (section === 'booking')
    return {
      title: 'Manage consultation',
      robots: { index: false, follow: false },
      referrer: 'no-referrer',
    };
  if (!Object.hasOwn(kinds, section)) return {};
  const item = await entry(kinds[section as Collection], slug);
  if (!item) return {};
  const title = item.seoTitle || item.title,
    description = item.seoDescription || item.summary;
  const meta = pageMeta(
    '/' + section + '/' + slug + '/',
    title,
    description,
    section === 'insights' ? 'article' : 'website',
  );
  if (section === 'portfolio' || section === 'support')
    meta.robots = { index: false, follow: true };
  return meta;
}
export default async function Detail({ params }: Props) {
  const { section, slug } = await params;
  if (section === 'booking' && slug === 'manage') {
    const config = textFields((await settings())?.fields ?? null);
    let tz = 'Asia/Kolkata';
    try {
      tz = new Intl.DateTimeFormat('en', { timeZone: config.timeZone || tz }).resolvedOptions()
        .timeZone;
    } catch {}
    return (
      <>
        <Intro label="Consultation" title="Manage your booking" />
        <section className="wrap section body-section">
          <ManageBooking timeZone={tz} />
        </section>
      </>
    );
  }
  if (!Object.hasOwn(kinds, section)) notFound();
  const kind = kinds[section as Collection];
  const item = await entry(kind, slug);
  if (!item) notFound();
  if (kind === 'JOB') return <CareerDetail job={item} uploads={siteConfig().uploads} />;
  if (kind === 'SERVICE') return <ServicePage item={item} />;
  const fields = textFields(item.fields);
  const game = kind === 'GAME';
  const bee = game && slug === 'rummybee';
  const ludoLion = game && slug === 'ludolion';
  const quiz = game && slug === 'quizzyfox';
  const screens = quiz ? quizzyFoxScreenshots : ludoLion ? ludoLionScreenshots : null;
  const { status, play, apple, showAppleSoon, showQr } = gameAvailability(item);
  const gallery = (fields.gallery || '').split('\n').flatMap((line) => {
    const [url, alt] = line.split('|');
    return isMediaUrl(url) && alt ? [{ url, alt }] : [];
  });
  const related = (await list(kind, '', item.category))
    .filter((row) => row.id !== item.id)
    .slice(0, 3);
  const trailer = safeUrl(fields.trailer);
  return (
    <>
      {game ? (
        <div className={'game-hero dark ' + slug}>
          <div className="wrap game-top" data-reveal>
            <div className="game-info">
              <div className="game-id">
                {quiz && (
                  <Image
                    src={quizzyFoxIcon}
                    width={116}
                    height={116}
                    alt="QuizzyFox app icon"
                    unoptimized
                  />
                )}
                {ludoLion && (
                  <Image
                    className="ludolion-icon"
                    src={ludoLionIcon}
                    alt="LudoLion app icon"
                    width={100}
                    height={100}
                    unoptimized
                  />
                )}
                <span className="mono eyebrow">{item.category || 'PlayzyFox'}</span>
              </div>
              <h1 className="display">
                {item.title}
                <span className="dot">.</span>
              </h1>
              {<p className="lead">{item.summary}</p>}
              {bee && <RummyCountdown />}
              {!bee && !play && !apple && <p className="mono">{status}</p>}
              <StoreButtons play={play} apple={apple} showAppleSoon={showAppleSoon} />
              {showQr && (
                <figure className="ludolion-qr">
                  <a href={play} aria-label={'Open ' + item.title + ' on Google Play'}>
                    <Image
                      src={quiz ? quizzyFoxQr : ludoLionQr}
                      alt={'QR code for ' + item.title + ' on Google Play'}
                      width={132}
                      height={132}
                      unoptimized
                    />
                  </a>
                  <figcaption>
                    Scan with your Android phone
                    <br />
                    to open Google Play.
                  </figcaption>
                </figure>
              )}
              <div className="game-help">
                {screens && (
                  <a className="studio-action" href="#app-screens">
                    View screenshots <ArrowDown />
                  </a>
                )}
                <Link className="studio-action" href="/support">
                  Player support <ArrowUpRight />
                </Link>
              </div>
            </div>
            {quiz ? (
              <Image
                className="ludolion-feature-screen"
                src={quizzyFoxScreenshots[0].src}
                width={720}
                height={1600}
                alt="QuizzyFox home screen"
                unoptimized
                priority
              />
            ) : bee ? (
              <RummySplash />
            ) : ludoLion ? (
              <Image
                className="ludolion-feature-screen"
                src={ludoLionScreenshots[1].src}
                width={337}
                height={592}
                alt="LudoLion main menu"
                unoptimized
                priority
              />
            ) : (
              <div className="game-preview-stage">
                <GamePreview slug={slug} title={item.title} />
              </div>
            )}
          </div>
        </div>
      ) : (
        <Intro label={item.category || section} title={item.title} summary={item.summary} />
      )}
      {screens && <GameGallery screens={screens} title={item.title} />}
      <section className="wrap section body-section">
        {bee && (
          <div className={'game-preview-stage ' + slug}>
            <GamePreview slug={slug} title={item.title} />
          </div>
        )}
        {kind === 'ARTICLE' && (
          <p className="mono">
            {fields.author && fields.author + ' · '}
            {Math.max(
              1,
              Math.ceil(item.body.replace(/<[^>]+>/g, ' ').split(/\s+/).length / 220),
            )}{' '}
            minute read
          </p>
        )}
        {fields.image && isMediaUrl(fields.image) && (
          <Image
            className="detail-image"
            src={fields.image}
            alt={fields.imageAlt || item.title}
            width={1200}
            height={675}
            sizes="(max-width: 768px) 100vw, 80vw"
          />
        )}
        {kind === 'ARTICLE' && item.tags.length > 0 && (
          <div className="actions">
            {item.tags.map((tag) => (
              <Link
                className="text-link"
                key={tag}
                href={'/insights?tag=' + encodeURIComponent(tag)}
              >
                {tag}
              </Link>
            ))}
          </div>
        )}
        <RichText html={item.body} />
        <DetailFields fields={fields} skip={kind === 'ARTICLE' ? ['author'] : []} />
        {gallery.length > 0 && (
          <div className="card-grid">
            {gallery.map(({ url, alt }) => (
              <Image
                key={url}
                src={url}
                alt={alt}
                width={960}
                height={540}
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            ))}
          </div>
        )}
        {trailer && (
          <p>
            <a className="text-link" href={trailer}>
              Watch the trailer ↗
            </a>
          </p>
        )}
        {fields.faq && (
          <details>
            <summary>Frequently asked questions</summary>
            <p>{fields.faq}</p>
          </details>
        )}
        {kind === 'ARTICLE' && (
          <a
            className="text-link"
            href={
              'mailto:?subject=' +
              encodeURIComponent(item.title) +
              '&body=' +
              encodeURIComponent(new URL('/insights/' + slug + '/', siteOrigin()).href)
            }
          >
            Share by email ↗
          </a>
        )}
        {related.length > 0 && (
          <div className="section">
            <h2>More to explore.</h2>
            <Cards items={related} collection={section} />
          </div>
        )}
        <Link className="studio-action leading-icon" href={'/' + section}>
          <ArrowLeft /> Back to {section}
        </Link>
      </section>
      {(game || kind === 'ARTICLE') && (
        <JsonLd
          value={{
            '@context': 'https://schema.org',
            '@type': game ? 'SoftwareApplication' : 'Article',
            name: item.title,
            headline: item.title,
            description: item.summary,
            ...(game
              ? { applicationCategory: 'GameApplication' }
              : item.publishAt
                ? { datePublished: item.publishAt }
                : {}),
          }}
        />
      )}
    </>
  );
}
