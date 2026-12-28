'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { StudioWordmark, studioName } from './studio-wordmark';

export type NavItem = { href: string; label: string };
function isCurrentPage(location: string, href: string) {
  const path = href.replace(/\/$/, '') || '/';
  return location === path || (path !== '/' && location.startsWith(path + '/'));
}

export function Nav({ links, brand }: { links: NavItem[]; brand: string }) {
  const [open, setOpen] = useState(false);
  const location = usePathname().replace(/\/$/, '') || '/';
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    function updateHeader() {
      if (window.scrollY > 48) header.current?.classList.add('compact');
      else if (window.scrollY < 16) header.current?.classList.remove('compact');
    }
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    return () => window.removeEventListener('scroll', updateHeader);
  }, []);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);
  useEffect(() => setOpen(false), [location]);
  useEffect(() => {
    if (!open) return;
    const media = matchMedia('(max-width: 950px)');
    if (!media.matches) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const frame = requestAnimationFrame(() =>
      menu.current?.querySelector('a')?.focus({ preventScroll: true }),
    );
    function key(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
      if (event.key === 'Tab') {
        const items = [
          header.current?.querySelector<HTMLAnchorElement>('.brand'),
          toggle.current,
          ...Array.from(menu.current?.querySelectorAll('a') ?? []),
        ].filter(Boolean);
        const first = items[0],
          last = items.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        }
        if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    }
    function resize() {
      if (!media.matches) setOpen(false);
    }
    document.addEventListener('keydown', key);
    media.addEventListener('change', resize);
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = overflow;
      document.removeEventListener('keydown', key);
      media.removeEventListener('change', resize);
    };
  }, [open]);
  return (
    <header ref={header} className={'top studio-top' + (open ? ' menu-is-open' : '')}>
      <div className="wrap top-inner">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          {brand === studioName ? <StudioWordmark navigation /> : <span>{brand}</span>}
        </Link>
        <button
          ref={toggle}
          className="menu-button studio-menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="public-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
        <nav
          ref={menu}
          id="public-nav"
          className={open ? 'nav open' : 'nav'}
          aria-label="Main navigation"
        >
          {links.map((link, i) => (
            <Link
              key={link.href}
              style={{ transitionDelay: open ? 80 + Math.min(i, 7) * 42 + 'ms' : undefined }}
              aria-current={isCurrentPage(location, link.href) ? 'page' : undefined}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          <Link
            className="button nav-cta mobile-talk ghost"
            href="/contact"
            onClick={() => setOpen(false)}
          >
            Start a project <ArrowUpRight size={16} />
          </Link>
        </nav>
        <Link className="button nav-cta desktop-talk ghost" href="/contact">
          Start a project <ArrowUpRight size={16} />
        </Link>
      </div>
    </header>
  );
}
