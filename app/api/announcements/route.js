import {compareAnnouncements} from '../../lib/announcement-order.mjs';
import {NextResponse} from 'next/server';
import {listAnnouncementHistory} from '../../lib/announcements';
export const dynamic='force-dynamic';
export async function GET(){try{return NextResponse.json({items:(await listAnnouncementHistory(true)).sort((a,b)=>compareAnnouncements(a,b))},{headers:{'Cache-Control':'no-store'}})}catch{return NextResponse.json({error:'Oznámení nelze načíst.'},{status:503})}}
