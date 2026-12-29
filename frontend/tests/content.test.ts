import { gameAvailability, projectUrl } from '../lib/destinations';
import policies from '../lib/player-pages.json';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { catalog } from '../lib/catalog';
import {
  publishedContent,
  entry,
  kinds,
  list,
  safeUrl,
  siteOrigin,
  textFields,
} from '../lib/content';

test('store links require HTTPS and an exact approved host', () => {
  assert.equal(
    safeUrl('https://play.google.com/store/apps/details?id=test', ['play.google.com'])?.startsWith(
      'https://',
    ),
    true,
  );
  assert.equal(safeUrl('https://play.google.com.example.test', ['play.google.com']), undefined);
  assert.equal(safeUrl('javascript:alert(1)'), undefined);
});

test('siteOrigin reads valid HTTP(S) env URLs and falls back safely', () => {
  const prevPublic = process.env.NEXT_PUBLIC_SITE_URL;
  const prevSite = process.env.SITE_URL;
  try {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    delete process.env.SITE_URL;
    assert.equal(siteOrigin(false), 'https://investaplay.com');

    process.env.SITE_URL = 'https://studio.example.com/subpath';
    assert.equal(siteOrigin(false), 'https://studio.example.com');

    process.env.NEXT_PUBLIC_SITE_URL = 'http://127.0.0.1:3000/';
    assert.equal(siteOrigin(false), 'http://127.0.0.1:3000');
    const previous = process.env.PRODUCTION_SITE_URL;
    try {
      delete process.env.PRODUCTION_SITE_URL;
      assert.equal(siteOrigin(true), 'https://studio.example.com');
      process.env.SITE_URL = 'https://192.168.1.19:3000';
      assert.equal(siteOrigin(true), 'https://investaplay.com');
      process.env.PRODUCTION_SITE_URL = 'https://www.example.com/';
      assert.equal(siteOrigin(true), 'https://www.example.com');
    } finally {
      if (previous === undefined) delete process.env.PRODUCTION_SITE_URL;
      else process.env.PRODUCTION_SITE_URL = previous;
    }

    process.env.NEXT_PUBLIC_SITE_URL = 'javascript:alert(1)';
    assert.equal(siteOrigin(false), 'https://investaplay.com');
  } finally {
    if (prevPublic === undefined) delete process.env.NEXT_PUBLIC_SITE_URL;
    else process.env.NEXT_PUBLIC_SITE_URL = prevPublic;
    if (prevSite === undefined) delete process.env.SITE_URL;
    else process.env.SITE_URL = prevSite;
  }
});

test('list and entry filter catalog records accurately', () => {
  const services = list(kinds.services);
  assert.deepEqual(
    services,
    catalog.filter((item) => item.kind === 'SERVICE'),
  );
  assert.deepEqual(
    list(kinds.services, '', 'Build')
      .map((item) => item.slug)
      .sort(),
    ['ar-vr-development', 'custom-software', 'mobile-apps', 'web-development'],
  );
  assert.equal(list(kinds.games, 'ludolion').length, 1);
  assert.equal(list(kinds.services, '', '', 2, 3).length, 3);
  assert.equal(entry(kinds.games, 'ludolion')?.title, 'LudoLion');
  assert.equal(entry(kinds.games, 'non-existent'), undefined);
});

test('textFields extracts only string properties', () => {
  assert.deepEqual(textFields({ a: 'hello', b: 123, c: null, d: 'world' }), {
    a: 'hello',
    d: 'world',
  });
  assert.deepEqual(textFields(['a', 'b']), {});
  assert.deepEqual(textFields(null), {});
});

test('public content excludes drafts, future and invalid dates before sorting by position', () => {
  const item = catalog[0];
  const now = Date.parse('2027-01-01T00:00:00Z');
  const rows = [
    { ...item, slug: 'second', position: 2 },
    { ...item, slug: 'draft', published: false },
    { ...item, slug: 'later', publishAt: new Date(now + 1).toISOString() },
    { ...item, slug: 'invalid', publishAt: 'invalid' },
    { ...item, slug: 'first', position: 1, publishAt: new Date(now).toISOString() },
  ];
  assert.deepEqual(
    publishedContent(rows, now).map((row) => row.slug),
    ['first', 'second'],
  );
  assert.equal(rows[0].slug, 'second');
});

test('catalog entries have unique kind and slug pairs', () => {
  const seen = new Set<string>();
  for (const item of catalog) {
    const key = `${item.kind}:${item.slug}`;
    assert.equal(seen.has(key), false, `Duplicate catalog entry: ${key}`);
    seen.add(key);
  }
});

test('store buttons and QR codes follow availability and destination', () => {
  const game = entry('GAME', 'quizzyfox');
  const bee = entry('GAME', 'rummybee');
  assert.ok(game && bee);
  assert.equal(gameAvailability(game).showQr, true);
  assert.equal(gameAvailability(game).play, projectUrl(game));
  assert.equal(gameAvailability(bee).play, undefined);
  assert.equal(projectUrl(bee), '/games/#rummybee');
  for (const fields of [
    { status: 'Temporarily Unavailable' },
    { googlePlay: 'https://example.org/' },
  ]) {
    const result = gameAvailability({ ...game, fields });
    assert.equal(result.play, undefined);
    assert.equal(result.showQr, false);
  }
});

test('only the original privacy policy is published', () => {
  assert.equal(entry('PAGE', 'privacy'), undefined);
  assert.ok(policies['privacy-policy'].html.includes('<h2>'));
});

test('studio terms are published with body content', () => {
  const slug = 'terms';
  const page = entry('PAGE', slug);
  assert.ok(page, `Missing PAGE entry for ${slug}`);
  assert.equal(page.published, true);
  assert.ok(page.summary.length > 10);
  assert.ok(page.body.includes('<h2>'));
});
