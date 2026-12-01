import {NextResponse} from 'next/server';import {maintenance} from '../../lib/maintenance';import {session} from '../../lib/admin-auth';
export const dynamic='force-dynamic';
export async function GET(req){try{return NextResponse.json({...await maintenance(),admin:!!session(req)},{headers:{'Cache-Control':'no-store'}})}catch{return NextResponse.json({error:'Stav nedostupný'},{status:503})}}
