import assert from 'node:assert/strict';
import { cardInfoPairs } from './card-info-pairs.mjs';
const front = {card_id:'goal_A_I2'}, back = {card_id:'goal_A_I2_back'};
const bomb = {card_id:'bomb_01'}, orphan = {card_id:'orphan_back'};
assert.deepEqual(cardInfoPairs([back,bomb,front,orphan]), [
  {row:bomb,backRow:null}, {row:front,backRow:back}, {row:orphan,backRow:null},
]);
assert.deepEqual(cardInfoPairs([{label:'legacy',back_label:'reverse'}]),[
  {row:{label:'legacy',back_label:'reverse'},backRow:null},
]);
console.log('Card info pairs preserve separate, embedded, and orphan backs.');
