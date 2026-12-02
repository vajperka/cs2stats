import {NextResponse} from 'next/server';
import {listAnnouncements} from '../../lib/announcements';
export const dynamic='force-dynamic';
export async function GET(){try{return NextResponse.json({items:await listAnnouncements()},{headers:{'Cache-Control':'no-store'}})}catch{return NextResponse.json({error:'Oznámení nelze načíst.'},{status:503})}}
