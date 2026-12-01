import test from 'node:test';import assert from 'node:assert/strict';import {unifiedElo} from '../app/lib/unified-elo.mjs';
const t=1796080000000;
test('match delta replaces repeated observations',()=>{const p=unifiedElo([{'Match Id':'a','Match Finished At':t,Elo:1828,'Elo Change':27}],[{latest_match:'a',observed_at:t+1000,elo:1828},{latest_match:'a',observed_at:t+2000,elo:1828}],1828,[{match_id:'a',date:t,elo:1828,change:0}]);assert.equal(p.length,1);assert.equal(p[0].change,27);assert.equal(p[0].observed,false)});
test('unknown snapshot does not claim zero delta',()=>{const p=unifiedElo([], [{observed_at:t,elo:1828},{observed_at:t+1000,elo:1828}],1828);assert.equal(p.length,1);assert.equal(p[0].change,null)});
test('separate matches at same elo retained',()=>{const p=unifiedElo([],[],1828,[{match_id:'a',date:t,elo:1828,change:27},{match_id:'b',date:t+1000,elo:1828,change:null}]);assert.equal(p.length,2)});
