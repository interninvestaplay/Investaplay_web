import {test} from 'node:test';
import assert from 'node:assert/strict';
import {askAssistant,estimate,isMediaUrl,manageBooking,mediaUrl,slots,submitPublic} from '../lib/api';
import {dashboard} from '../lib/dashboard';

test('estimate scales minimum and maximum by selected features',async()=>{
  const base=await estimate({features:[]});
  assert.deepEqual(base,{minimum:50000,maximum:100000,currency:'INR'});

  const withThree=await estimate({features:['auth','payments','analytics']});
  assert.deepEqual(withThree,{minimum:80000,maximum:160000,currency:'INR'});
});

test('slots returns future consultation slots and respects abort signal',async()=>{
  const controller=new AbortController();
  const list=await slots(controller.signal);
  assert.equal(list.length,3);
  assert.equal(list[0].id,'1');
  assert.ok(Date.parse(list[0].startsAt)>Date.now());

  controller.abort();
  await assert.rejects(()=>slots(controller.signal));
});

test('submitPublic, manageBooking, and askAssistant return expected responses',async()=>{
  const form=new FormData();
  form.set('question','Tell me about your games');
  assert.match(await askAssistant(form),/LudoLion/);

  form.set('question','What services do you offer?');
  assert.match(await askAssistant(form),/Services/i);

  const booking=await submitPublic('booking',form);
  assert.equal(booking.manageUrl,'/booking/manage/?token=demo');

  const enquiry=await submitPublic('enquiry',form);
  assert.equal(enquiry.manageUrl,undefined);

  assert.match((await manageBooking('demo','1')).message,/rescheduled/i);
  assert.match((await manageBooking('demo')).message,/cancelled/i);
});

test('mediaUrl and isMediaUrl validate safe media paths',()=>{
  assert.equal(mediaUrl('file name.png'),'/media/file%20name.png');
  assert.equal(isMediaUrl('/media/hero-1.webp'),true);
  assert.equal(isMediaUrl('/media/../secret'),false);
  assert.equal(isMediaUrl('https://evil.example/a.png'),false);
});

test('dashboard returns filtered content and overview stats',()=>{
  const overview=dashboard({view:'overview',q:'',filter:'',edit:'',page:'1'});
  assert.equal(overview.view,'overview');
  if(overview.view==='overview'){
    assert.ok(overview.stats[0][1]>0);
  }

  const services=dashboard({view:'content',q:'',filter:'SERVICE',edit:'',page:'1'});
  assert.equal(services.view,'content');
  if(services.view==='content'){
    assert.equal(services.rows.length,8);
    assert.ok(services.rows.every(row=>row.kind==='SERVICE'));
  }
});
