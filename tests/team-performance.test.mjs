import assert from 'node:assert/strict';
import {teamMetric,topFragger} from '../app/lib/team-performance.mjs';
const t={players:[{nickname:'a',player_stats:{Kills:'23',ADR:'102.8'}},{nickname:'b',player_stats:{Kills:'0',ADR:'77.2'}}]};
assert.equal(teamMetric(t,'Kills','sum'),23);assert.equal(teamMetric(t,'ADR','avg'),90);assert.equal(teamMetric(t,'MVPs','sum'),null);assert.equal(teamMetric({},'Kills','sum'),null);assert.equal(topFragger([t])[0].nickname,'a');assert.equal(topFragger([t,{players:[{nickname:'c',player_stats:{Kills:23}}]}]).length,2);
