import {test} from 'node:test';
import assert from 'node:assert/strict';
import {compareAnnouncements} from '../app/lib/announcement-order.mjs';
const pinned={id:'pin',pinned:true,starts_at:'2026-12-01T00:00:00Z'};
const newer={id:'award',pinned:false,starts_at:'2026-12-03T00:00:00Z'};
const older={id:'news',pinned:false,starts_at:'2026-12-02T00:00:00Z'};
test('pinned first before limit, newest ordinary first',()=>assert.deepEqual([newer,older,pinned].sort((a,b)=>compareAnnouncements(a,b)).map(x=>x.id),['pin','award','news']));
test('pinned first even with oldest sort',()=>assert.deepEqual([newer,older,pinned].sort((a,b)=>compareAnnouncements(a,b,true)).map(x=>x.id),['pin','news','award']));
