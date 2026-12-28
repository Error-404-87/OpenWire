import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizePersonalUrl,validatePersonalLinks,readPersonalLinks,parsePersonalSetup,personalLinksKey,reminderAddUrl} from '../js/dispatches-personal-links.js';

test('empty default and invalid storage return no private links',()=>{
  assert.deepEqual(readPersonalLinks({getItem:()=>null}),{dashboard:'',calendar:'',reminders:''});
  assert.deepEqual(readPersonalLinks({getItem:()=>'{broken'}),{});
  assert.deepEqual(readPersonalLinks({getItem:()=>JSON.stringify({dashboard:'javascript:alert(1)'})}),{});
});
test('permits absolute HTTP(S) links but blocks executable schemes and credentials',()=>{
  assert.equal(normalizePersonalUrl(' https://example.org/dashboard '),'https://example.org/dashboard');
  assert.equal(normalizePersonalUrl('http://example.test/calendar'),'http://example.test/calendar');
  for(const url of ['javascript:alert(1)','data:text/html,x','file:///private','//example.org','https://person:password@example.org/'])assert.equal(normalizePersonalUrl(url),null);
});
test('reads only the device-local key and ignores unexpected fields',()=>{
  const links=readPersonalLinks({getItem(key){assert.equal(key,personalLinksKey);return JSON.stringify({dashboard:'https://example.org/dash',calendar:'https://example.org/calendar',secret:'extra'});}});
  assert.deepEqual(links,{dashboard:'https://example.org/dash',calendar:'https://example.org/calendar',reminders:''});
});
test('setup fragment validates destinations without navigating or saving',()=>{
  const input={dashboard:'https://example.org/dash',calendar:'https://example.org/calendar'};
  assert.deepEqual(parsePersonalSetup('#dispatches-personal='+encodeURIComponent(JSON.stringify(input))),{links:input});
  assert.equal(parsePersonalSetup('#TOP'),null);
  assert.ok(parsePersonalSetup('#dispatches-personal=%').error);
  assert.ok(validatePersonalLinks({calendar:'javascript:alert(1)'}).error);
});

test('reminders require HTTPS and add mode preserves safe local destination',()=>{
  assert.ok(validatePersonalLinks({reminders:'http://example.org/reminders'}).error);
  assert.equal(reminderAddUrl('https://example.org/reminders?compact=1'),'https://example.org/reminders?compact=1&add=1');
  assert.equal(reminderAddUrl('https://u:p@example.org'),null);
  assert.deepEqual(parsePersonalSetup('#dispatches-personal='+encodeURIComponent(JSON.stringify({reminders:'https://example.org/reminders'}))),{links:{reminders:'https://example.org/reminders'}});
});
