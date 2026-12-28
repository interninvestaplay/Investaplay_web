import {test} from 'node:test';
import assert from 'node:assert/strict';
import {catalog} from '../lib/catalog';
import {entry,kinds,list,safeUrl,siteOrigin,textFields} from '../lib/content';

test('store links require HTTPS and an exact approved host',()=>{
  assert.equal(safeUrl('https://play.google.com/store/apps/details?id=test',['play.google.com'])?.startsWith('https://'),true);
  assert.equal(safeUrl('https://play.google.com.example.test',['play.google.com']),undefined);
  assert.equal(safeUrl('javascript:alert(1)'),undefined);
});

test('siteOrigin reads valid HTTP(S) env URLs and falls back safely',()=>{
  const prevPublic=process.env.NEXT_PUBLIC_SITE_URL;
  const prevSite=process.env.SITE_URL;
  try{
    delete process.env.NEXT_PUBLIC_SITE_URL;
    delete process.env.SITE_URL;
    assert.equal(siteOrigin(),'https://investaplay.com');

    process.env.SITE_URL='https://studio.example.com/subpath';
    assert.equal(siteOrigin(),'https://studio.example.com');

    process.env.NEXT_PUBLIC_SITE_URL='http://127.0.0.1:3000/';
    assert.equal(siteOrigin(),'http://127.0.0.1:3000');

    process.env.NEXT_PUBLIC_SITE_URL='javascript:alert(1)';
    assert.equal(siteOrigin(),'https://investaplay.com');
  }finally{
    if(prevPublic===undefined) delete process.env.NEXT_PUBLIC_SITE_URL;
    else process.env.NEXT_PUBLIC_SITE_URL=prevPublic;
    if(prevSite===undefined) delete process.env.SITE_URL;
    else process.env.SITE_URL=prevSite;
  }
});

test('list and entry filter catalog records accurately',()=>{
  const services=list(kinds.services);
  assert.deepEqual(services,catalog.filter(item=>item.kind==='SERVICE'));
  assert.deepEqual(list(kinds.services,'','Build').map(item=>item.slug).sort(),[
    'ar-vr-development','custom-software','mobile-apps','web-development',
  ]);
  assert.equal(list(kinds.games,'ludolion').length,1);
  assert.equal(list(kinds.services,'','',2,3).length,3);
  assert.equal(entry(kinds.games,'ludolion')?.title,'LudoLion');
  assert.equal(entry(kinds.games,'non-existent'),undefined);
});

test('textFields extracts only string properties',()=>{
  assert.deepEqual(textFields({a:'hello',b:123,c:null,d:'world'}),{a:'hello',d:'world'});
  assert.deepEqual(textFields(['a','b']),{});
  assert.deepEqual(textFields(null),{});
});

test('catalog entries have unique kind and slug pairs',()=>{
  const seen=new Set<string>();
  for(const item of catalog){
    const key=`${item.kind}:${item.slug}`;
    assert.equal(seen.has(key),false,`Duplicate catalog entry: ${key}`);
    seen.add(key);
  }
});

test('legal pages privacy and terms are published with body content',()=>{
  for(const slug of ['privacy','terms']){
    const page=entry('PAGE',slug);
    assert.ok(page,`Missing PAGE entry for ${slug}`);
    assert.equal(page.published,true);
    assert.ok(page.summary.length>10);
    assert.ok(page.body.includes('<h2>'));
  }
});
