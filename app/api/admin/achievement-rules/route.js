import {NextResponse} from 'next/server';
import {session,mutation} from '../../../lib/admin-auth';
import {getRules,rulesDb} from '../../../lib/achievement-rules';
export const dynamic='force-dynamic';
const fail=status=>NextResponse.json({error:'Operace selhala'},{status});
export async function GET(req){if(!session(req))return fail(403);try{return NextResponse.json(await getRules())}catch{return fail(503)}}
export async function POST(req){if(!mutation(req))return fail(403);try{const {elo,kills,winning,losing}=await req.json();if(typeof elo!=='boolean'||typeof kills!=='boolean'||![winning,losing].every(n=>Number.isInteger(n)&&n>=2&&n<=50))return fail(400);const sql=await rulesDb();await sql`INSERT INTO frag_achievement_rules(id,rules) VALUES(1,${JSON.stringify({elo,kills,winning,losing})}::jsonb) ON CONFLICT(id) DO UPDATE SET rules=excluded.rules`;return NextResponse.json({ok:true})}catch{return fail(503)}}
