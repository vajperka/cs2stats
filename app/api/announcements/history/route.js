import {NextResponse} from 'next/server';
import {listAnnouncementHistory} from '../../../lib/announcements';
export const dynamic='force-dynamic';
export async function GET(){try{return NextResponse.json({items:await listAnnouncementHistory()},{headers:{'Cache-Control':'no-store'}})}catch{return NextResponse.json({error:'Historii nelze načíst.'},{status:503})}}
