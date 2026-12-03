import {currentEarnedAwards} from '../../lib/awards.mjs';
import {awardsDb,definitions} from '../../lib/awards';
export const dynamic='force-dynamic';
export const revalidate=0;
export const fetchCache='force-no-store';
export async function GET(req){const id=new URL(req.url).searchParams.get('id');if(!id||id.length>100)return Response.json({error:'Neplatný hráč'},{status:400});try{const sql=await awardsDb();const defs=await definitions(sql);const earned=await sql`SELECT award_id,definition,earned_at FROM frag_awards WHERE player_id=${id}`;return Response.json({definitions:defs,earned:currentEarnedAwards(earned,defs)},{headers:{'Cache-Control':'private, no-store, max-age=0, must-revalidate'}})}catch{return Response.json({error:'Vyznamenání nejsou dostupná'},{status:503})}}
