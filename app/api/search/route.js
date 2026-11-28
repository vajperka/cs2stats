import playerLookup from '../../lib/player-lookup.cjs';
import {NextResponse} from 'next/server';
import apiCache from '../../lib/api-cache.cjs';
export const dynamic='force-dynamic';
export async function GET(req){
 const q=new URL(req.url).searchParams.get('q')?.trim()||'';
 if(q.length<2||q.length>512)return NextResponse.json({items:[]});
 if(!process.env.FACEIT_API_KEY)return NextResponse.json({items:[]},{status:503});
 const headers={Authorization:'Bearer '+process.env.FACEIT_API_KEY};
 try{
 const parsed=playerLookup.parse(q);
 if(!parsed.nick){const path=await playerLookup.lookup(q);const response=await apiCache.cachedFetch('https://open.faceit.com/data/v4'+path,{headers});if(!response.ok)return NextResponse.json({items:[]},{status:response.status===404?404:502});const p=await response.json();return NextResponse.json({items:p.nickname?[{nick:p.nickname,avatar:p.avatar,level:p.games?.cs2?.skill_level,elo:p.games?.cs2?.faceit_elo}]:[]});}
 const r=await apiCache.cachedFetch('https://open.faceit.com/data/v4/search/players?nickname='+encodeURIComponent(q)+'&game=cs2&limit=6',{headers});
 if(!r.ok)return NextResponse.json({items:[]},{status:502});
 const data=await r.json();
 const items=(data.items||[]).slice(0,6).filter(p=>p.nickname).map(p=>({nick:p.nickname,avatar:p.avatar,level:p.games?.find?.(g=>g.name==='cs2')?.skill_level??p.games?.cs2?.skill_level??null,elo:p.games?.cs2?.faceit_elo??null}));
 return NextResponse.json({items},{headers:{'Cache-Control':'public, s-maxage=60, stale-while-revalidate=120'}});
 }catch{return NextResponse.json({items:[]},{status:502})}
}
