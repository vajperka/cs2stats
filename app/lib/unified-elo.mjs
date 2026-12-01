const time=v=>{if(v==null||v==='')return null;const n=Number(v);const t=Number.isFinite(n)?(n<1e12?n*1000:n):Date.parse(v);return Number.isFinite(t)?t:null};
const num=v=>v==null||v===''||!Number.isFinite(Number(v))?null:Number(v);
const delta=v=>num(v)||null;
export function unifiedElo(rows,samples,current,stored=[]){
 const matches=new Map();
 const put=p=>{if(p.date===null||!(p.elo>0))return;const key=p.match_id||`date:${p.date}:${p.elo}`;const old=matches.get(key);matches.set(key,{...old,...p,change:p.change??old?.change??null,map:p.map??old?.map});};
 for(const p of stored)put({...p,date:time(p.date),elo:num(p.elo),change:delta(p.change),observed:false});
 for(const r of rows)put({match_id:r['Match Id'],elo:num(r.Elo??r.ELO??r.elo??r['Faceit Elo']),date:time(r['Match Finished At']),map:r.Map,change:delta(r['Elo Change']??r['ELO Change']??r.elo_change),source:'Historie zápasů',observed:false});
 const exact=[...matches.values()].sort((a,b)=>a.date-b.date);
 const ids=new Set(exact.map(p=>p.match_id).filter(Boolean));
 const live=samples.flatMap(s=>{const t=time(s.observed_at),elo=num(s.elo);if(t===null||!(elo>0)||ids.has(s.latest_match))return [];return [{elo,date:t,source:'FRAG / FACEIT',observed:true,change:null}];});
 const all=[...exact,...live].sort((a,b)=>a.date-b.date||Number(a.observed)-Number(b.observed));const out=[];
 for(const p of all){const prev=out.at(-1);if(prev?.elo===p.elo&&(prev.observed||p.observed)){if(prev.observed&&!p.observed)out[out.length-1]=p;continue;}out.push(p);}
 const now=num(current);if(now>0&&(!out.length||out.at(-1).elo!==now))out.push({elo:now,change:null,observed:true});return out;
}
