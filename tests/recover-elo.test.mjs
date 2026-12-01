import assert from 'node:assert/strict';import {recoverMatchChanges as recover} from '../app/lib/recover-elo.mjs';
const rows=[{stats:{'Match Id':'b',Result:'1'}},{stats:{'Match Id':'a'}}];const s=(m,e,t)=>({latest_match:m,elo:e,observed_at:new Date(1700000000000+t*60000).toISOString()});
assert.equal(recover(rows,[s('a',1678,0),s('b',1708,5)])[0].delta,30);
assert.equal(recover(rows,[s('a',1678,0),s('b',1678,5),s('b',1708,10)])[0].elo,1708);
assert.equal(recover(rows,[s('a',1678,0),s('b',1708,5),s('b',1710,10)]).length,0);
assert.equal(recover(rows,[s('a',1678,0),s('c',1690,5),s('b',1708,10)]).length,0);
assert.equal(recover(rows,[s('a',1678,0),s('b',1708,121)]).length,0);
console.log('5 recovery tests passed');

assert.equal(recover(rows,[s('a',1678,0),s('b',1708,60)])[0].delta,30);
