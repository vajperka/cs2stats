import {NextResponse} from 'next/server';
import {listAnnouncementHistory} from '../../lib/announcements';
export const dynamic='force-dynamic';
export async function GET(){try{return NextResponse.json({items:(await listAnnouncementHistory(true)).sort((a,b)=>Number(b.pinned)-Number(a.pinned))},{headers:{'Cache-Control':'no-store'}})}catch{return NextResponse.json({error:'Oznámení nelze načíst.'},{status:503})}}
