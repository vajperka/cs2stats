import test from 'node:test';import assert from 'node:assert/strict';import {levelChange} from '../app/lib/level-change.mjs';
test('level changes in both directions',()=>{assert.deepEqual(levelChange(9,10),{from:9,to:10,up:true});assert.deepEqual(levelChange(10,9),{from:10,to:9,up:false})});
test('no initial or duplicate notification',()=>{for(const x of [null,undefined,'',0,11,NaN])assert.equal(levelChange(x,7),null);assert.equal(levelChange(7,7),null)});
