import {awardsDb,definitions} from '../../../lib/awards';
import {validAward} from '../../../lib/awards.mjs';
import {session,mutation} from '../../../lib/admin-auth';
import {randomUUID} from 'node:crypto';
export const dynamic='force-dynamic';
export const revalidate=0;
export const fetchCache='force-no-store';
export async function GET(req){if(!session(req))return Response.json({error:'Přístup odepřen'},{status:403});try{return Response.json(await definitions(await awardsDb()))}catch{return Response.json({error:'Databáze'},{status:503})}}
export async function POST(req){if(!mutation(req))return Response.json({error:'Přístup odepřen'},{status:403});try{const a=await req.json();if(!validAward(a))return Response.json({error:'Neplatné vyznamenání'},{status:400});const d=clean(a,randomUUID());const sql=await awardsDb();await sql`INSERT INTO frag_award_defs VALUES(${d.id},${JSON.stringify(d)}::jsonb)`;return Response.json(d)}catch{return Response.json({error:'Uložení selhalo'},{status:503})}}

function clean(a,id){const {title,metric,threshold,type,rarity,description='',enabled=true}=a;return {id,title:title.trim(),metric,threshold,type,rarity,description:description.trim(),enabled}}
export async function PUT(req){if(!mutation(req))return Response.json({error:'Přístup odepřen'},{status:403});try{const a=await req.json();if(!validAward(a)||typeof a.id!=='string')return Response.json({error:'Neplatné vyznamenání'},{status:400});const sql=await awardsDb();if(!(await definitions(sql)).some(d=>d.id===a.id))return Response.json({error:'Nenalezeno'},{status:404});const d=clean(a,a.id);await sql`INSERT INTO frag_award_defs(id,definition) VALUES(${d.id},${JSON.stringify(d)}::jsonb) ON CONFLICT(id) DO UPDATE SET definition=excluded.definition`;return Response.json(d)}catch{return Response.json({error:'Uložení selhalo'},{status:503})}}
