import { test } from 'node:test';
import assert from 'node:assert/strict';
import { askAssistant, isMediaUrl, mediaUrl } from '../lib/api';
import { dashboard } from '../lib/dashboard';

test('assistant provides directions to games and services', async () => {
  const form = new FormData();
  form.set('language', 'English');
  form.set('question', 'Tell me about your games');
  assert.match(await askAssistant(form), /LudoLion/);

  form.set('question', 'What services do you offer?');
  assert.match(await askAssistant(form), /Services/i);
  form.set('language', 'Hindi');
  form.set('question', 'गेम');
  assert.match(await askAssistant(form), /देखें/);
  form.set('language', 'Hinglish');
  form.set('question', 'Book a meeting');
  assert.match(await askAssistant(form), /bhejen/);
});

test('mediaUrl and isMediaUrl validate safe media paths', () => {
  assert.equal(mediaUrl('file name.png'), '/media/file%20name.png');
  assert.equal(isMediaUrl('/media/hero-1.webp'), true);
  assert.equal(isMediaUrl('/media/../secret'), false);
  assert.equal(isMediaUrl('https://evil.example/a.png'), false);
});

test('dashboard returns filtered content and overview stats', () => {
  const overview = dashboard({ view: 'overview', q: '', filter: '', edit: '', page: '1' });
  assert.equal(overview.view, 'overview');
  if (overview.view === 'overview') {
    assert.ok(overview.stats[0][1] > 0);
  }

  const services = dashboard({ view: 'content', q: '', filter: 'SERVICE', edit: '', page: '1' });
  assert.equal(services.view, 'content');
  if (services.view === 'content') {
    assert.equal(services.rows.length, 9);
    assert.ok(services.rows.every((row) => row.kind === 'SERVICE'));
  }
});
