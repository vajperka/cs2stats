import {archiveTrophies} from '../../lib/season-trophies';
import {db} from '../../lib/elo';
import {NextResponse} from 'next/server';
export const dynamic='force-dynamic';
export async function GET(req){const id=new URL(req.url).searchParams.get('id');if(!id||id.length>100)return NextResponse.json({error:'Neplatný hráč'},{status:400});try{const sql=db();await archiveTrophies(sql);const trophies=await sql`SELECT season,name,gain,ended_at FROM frag_season_trophies WHERE player_id=${id} ORDER BY ended_at DESC`;return NextResponse.json({trophies})}catch(e){if(e.code==='42P01')return NextResponse.json({trophies:[]});return NextResponse.json({error:'Trofeje nejsou dostupné'},{status:503})}}
