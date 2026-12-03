import {awardsDb,definitions} from '../../../lib/awards';
import {validAward} from '../../../lib/awards.mjs';
import {session,mutation} from '../../../lib/admin-auth';
import {randomUUID} from 'node:crypto';
export const dynamic='force-dynamic';
export async function GET(req){if(!session(req))return Response.json({error:'Přístup odepřen'},{status:403});try{return Response.json(await definitions(await awardsDb()))}catch{return Response.json({error:'Databáze'},{status:503})}}
export async function POST(req){if(!mutation(req))return Response.json({error:'Přístup odepřen'},{status:403});try{const a=await req.json();if(!validAward(a))return Response.json({error:'Neplatné vyznamenání'},{status:400});const {title,metric,threshold,type,rarity}=a;const d={id:randomUUID(),title:title.trim(),metric,threshold,type,rarity};const sql=await awardsDb();await sql`INSERT INTO frag_award_defs VALUES(${d.id},${JSON.stringify(d)}::jsonb)`;return Response.json(d)}catch{return Response.json({error:'Uložení selhalo'},{status:503})}}
