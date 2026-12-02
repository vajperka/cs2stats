import {announcementDb} from './announcements';
import {validLevel} from './level-change.mjs';
import {randomUUID} from 'node:crypto';
export async function recordLevel(p){
 const id=p.player_id, nick=p.nickname, level=validLevel(p.games?.cs2?.skill_level);
 if(!id||!nick||level===null)return;
 const sql=await announcementDb();
 const tables=await sql`SELECT to_regclass('frag_league_members') AS members`;
 if(!tables[0]?.members)return;
 await sql`CREATE TABLE IF NOT EXISTS frag_level_state (player_id text PRIMARY KEY, level integer NOT NULL)`;
 await sql`INSERT INTO frag_level_state(player_id,level) SELECT player_id,${level} FROM frag_league_members WHERE player_id=${id} ON CONFLICT DO NOTHING`;
 await sql`WITH old AS (SELECT s.player_id,s.level FROM frag_level_state s JOIN frag_league_members m USING(player_id) WHERE s.player_id=${id} FOR UPDATE OF m,s), changed AS (UPDATE frag_level_state s SET level=${level} FROM old WHERE s.player_id=old.player_id AND old.level<>${level} RETURNING old.level AS previous) INSERT INTO frag_announcements(id,title,body,category,level_from,level_to,player_nick) SELECT ${randomUUID()},CASE WHEN previous<${level} THEN 'FACEIT LEVEL UP' ELSE 'FACEIT LEVEL DOWN' END,${nick},'faceit',previous,${level},${nick} FROM changed`;
}
