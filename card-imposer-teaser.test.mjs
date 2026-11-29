import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { test } from 'node:test';

const source = await readFile(new URL('card-imposer.mjs', import.meta.url), 'utf8');
const first = source.indexOf('function diverseCards(');
const last = source.indexOf('\nfunction drawFit(', first);
assert(first >= 0 && last > first);
const diverseCards = vm.runInNewContext(`(${source.slice(first, last).trim()})`, { Buffer });

test('teaser keeps round-specific score faces and skips repeated copies', () => {
  const number = {template_id:'number-card',card_type:'number',label:'2',svg:'number-2'};
  const scores = [1,2,3].map(round => ({template_id:'score-card',card_type:'score',label:'2',svg:`score-2-round-${round}`}));
  const selected = diverseCards([number,number,...scores,...scores],35);
  assert.equal(selected.length,4);
  assert.deepEqual(new Set(selected.map(card => card.svg)),new Set(['number-2',...scores.map(card => card.svg)]));
});

test('teaser deduplicates identical PNG contents, not buffer identity', () => {
  const selected = diverseCards([
    {card_type:'number',svg:Buffer.from('same png')},
    {card_type:'number',svg:Buffer.from('same png')},
    {card_type:'number',svg:Buffer.from('other png')},
  ],35);
  assert.equal(selected.length,2);
});
