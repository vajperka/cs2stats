import {awardsDb,definitions} from '../../lib/awards';
export const dynamic='force-dynamic';
export async function GET(req){const id=new URL(req.url).searchParams.get('id');if(!id||id.length>100)return Response.json({error:'Neplatný hráč'},{status:400});try{const sql=await awardsDb();return Response.json({definitions:await definitions(sql),earned:await sql`SELECT award_id,definition,earned_at FROM frag_awards WHERE player_id=${id}`})}catch{return Response.json({error:'Vyznamenání nejsou dostupná'},{status:503})}}
