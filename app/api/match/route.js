import roundTimeline from '../../lib/round-timeline.cjs';
import apiCache from '../../lib/api-cache.cjs';
import summaryFetch from '../../lib/summary-fetch.cjs';
import scoreboard from '../../lib/scoreboard.cjs';
import {db} from '../../lib/elo';
import {mergeMatchElo} from '../../lib/match-center-elo.mjs';
import {NextResponse} from 'next/server';
export const dynamic='force-dynamic';
async function storedElo(id){
 try{const sql=db();const safe=p=>p.catch(e=>{console.error('Match ELO lookup',e.code||e.name);return []});return await Promise.all([
 safe(sql`SELECT player_id,after_elo AS elo,after_elo-before_elo AS delta FROM frag_match_capture WHERE match_id=${id} AND after_elo IS NOT NULL`),
 safe(sql`SELECT h.player_id,h.elo,d.delta FROM frag_elo_history h JOIN frag_match_elo d USING(player_id,match_id) WHERE h.match_id=${id}`),
 safe(sql`SELECT player_id,elo,delta FROM frag_wok_history WHERE match_id=${id}`),
 ]);}catch(e){console.error('Match ELO database',e.code||e.name);return [];}
}
export async function GET(req){const id=new URL(req.url).searchParams.get('id');if(!id||!process.env.FACEIT_API_KEY)return NextResponse.json({error:'Detail není dostupný.'},{status:400});try{const get=async suffix=>{const r=await apiCache.cachedFetch('https://open.faceit.com/data/v4/matches/'+encodeURIComponent(id)+suffix,{headers:{Authorization:'Bearer '+process.env.FACEIT_API_KEY},cache:'no-store'});if(!r.ok)throw Error('FACEIT '+r.status);return r.json()};const [stats,meta,result,saved]=await Promise.all([get('/stats'),get('').catch(()=>null),summaryFetch.getSummary(id),storedElo(id)]);if(result.summary)scoreboard.mergeScoreboard(stats,result.summary,id);mergeMatchElo(stats,...saved);return NextResponse.json({...stats,meta,roundTimeline:roundTimeline.timeline(stats,result.summary),ratingStatus:result.status},{headers:{'Cache-Control':'no-store'}})}catch(e){return NextResponse.json({error:e.message},{status:502})}}
