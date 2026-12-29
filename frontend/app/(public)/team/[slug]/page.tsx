import {pageMeta} from '@/lib/seo';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Linkedin } from 'lucide-react';
import { RichText, DetailFields } from '@/components/public';
import { businessEmail } from '@/lib/content';
import { teamProfiles } from '@/lib/team';
import { scopes } from '@/lib/team-scope';
import styles from './profile.module.css';

type Props = { params: Promise<{ slug: string }> };
const profiles = teamProfiles();

export function generateStaticParams() {
  return profiles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const profile = profiles.find((p) => p.slug === slug);
  if (!profile) notFound();
  const title = profile.name + ' | ' + profile.role;
  const description = profile.member?.summary || profile.bio;
  return pageMeta('/team/' + slug + '/', title, description, 'profile', profile.src || undefined);
}

export default async function Profile({ params }: Props) {
  const { slug } = await params;
  const index = profiles.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const { name, role, src, alt, position, linkedin, member, bio, fields, focus, background } =
    profiles[index];
  const next = profiles[(index + 1) % profiles.length];
  const first = name.split(' ')[0];
  const scope = scopes[slug];
  const example = scope?.example;
  const subject = encodeURIComponent('Project enquiry for ' + name + ' / ' + role);
  const draft = encodeURIComponent(
    'Hello Investaplay,\n\nI would like to discuss a project with ' +
      name +
      '.\n\nProject overview:\nTimeline:\n',
  );
  return (
    <article className={styles.profile}>
      <header className={styles.hero}>
        <div className="wrap">
          <nav className={styles.navigation} aria-label="Team profiles">
            <Link href="/about/#team">
              <ArrowLeft size={17} /> Core Team
            </Link>
            <Link href={'/team/' + next.slug + '/'}>
              Next profile <ArrowRight size={17} />
            </Link>
          </nav>
          <div className={styles.intro}>
            <div className={styles.identity}>
              <span className={styles.role}>{role}</span>
              <h1>
                {first}
                <br />
                {name.slice(first.length).trim()}
                <span>.</span>
              </h1>
            </div>
            <div className={styles.photo}>
              {src ? (
                <Image
                  src={src}
                  alt={alt}
                  width={640}
                  height={640}
                  priority
                  unoptimized
                  style={{ objectPosition: position }}
                />
              ) : (
                <span>{first[0]}</span>
              )}
            </div>
            <div className={styles.bio}>
              <p>{member?.summary || bio}</p>
              {focus.length > 0 && (
                <ul>
                  {focus.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              )}
              <div className={styles.actions}>
                <a
                  className="studio-action on-dark"
                  href={'mailto:' + businessEmail() + '?subject=' + subject + '&body=' + draft}
                >
                  Work with {first} <ArrowUpRight />
                </a>
                {linkedin && (
                  <a href={linkedin} target="_blank" rel="noopener noreferrer">
                    <Linkedin size={18} /> LinkedIn
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>
      <div className="wrap">
        {member?.body && <RichText html={member.body} />}
        {member && <DetailFields fields={fields} />}
        {scope && (
          <section className={styles.scope}>
            <h2>
              What {first} can deliver<span>.</span>
            </h2>
            <ol>
              {scope.tasks.map(([title, detail], i) => (
                <li key={title}>
                  <span aria-hidden="true">0{i + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}
        {example && (
          <section className={styles.example}>
            <div className={example.image.startsWith('/work/') ? styles.site : styles.screen}>
              <Image src={example.image} alt={example.title + ' preview'} fill unoptimized />
            </div>
            <div>
              <span className="mono">Studio work</span>
              <h2>{example.title}</h2>
              <p>{example.note}</p>
              <a
                className="studio-action"
                href={example.href}
                target={example.href.startsWith('https') ? '_blank' : undefined}
                rel="noopener noreferrer"
              >
                {example.href.startsWith('https') ? 'Visit website' : 'View game screens'}{' '}
                <ArrowUpRight />
              </a>
            </div>
          </section>
        )}
        {background.length > 0 && (
          <section className={styles.scope}>
            <h2>
              Background<span>.</span>
            </h2>
            <ol>
              {background.map(({ section, title, detail }) => (
                <li key={title}>
                  <div>
                    <span className="mono">{section}</span>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}
        <Link className={styles.next} href={'/team/' + next.slug + '/'}>
          {next.src && (
            <Image
              src={next.src}
              width={72}
              height={72}
              alt=""
              unoptimized
              style={{ objectPosition: next.position }}
            />
          )}
          <div>
            <span>Next profile</span>
            <strong>{next.name}</strong>
            <span>{next.role}</span>
          </div>
          <ArrowRight />
        </Link>
      </div>
    </article>
  );
}
