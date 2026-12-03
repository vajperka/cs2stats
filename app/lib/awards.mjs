export const builtin=[['hs','Headshot Master','headshots',1000,'target','rare'],['streak','Winning Streak','streak',10,'flame','epic'],['kd','K/D Master','kd',2,'shield','rare'],['matches','Maratonec','matches',100,'shield','common'],['kills','Kill Machine','kills',40,'target','epic'],['elo','ELO rekord','elo',1,'star','rare'],['level','Level 10','level',10,'bolt','legendary']].map(([id,title,metric,threshold,type,rarity])=>({id,title,metric,threshold,type,rarity}));
export const metrics=['headshots','streak','kd','matches','kills','elo','level'];
export function validAward(a){return (a?.enabled===undefined||typeof a.enabled==='boolean')&&(a?.description===undefined||(typeof a.description==='string'&&a.description.length<=300))&&typeof a?.title==='string'&&a.title.trim().length>0&&a.title.length<=80&&metrics.includes(a.metric)&&Number.isFinite(a.threshold)&&a.threshold>0&&a.threshold<=10000000&&['star','target','flame','shield','bolt','cup','crown'].includes(a.type)&&['common','rare','epic','legendary'].includes(a.rarity)}
export function values(p,h,stats){const rows=(h?.items||[]).map(x=>x.stats||{});let run=0,streak=0;for(const r of rows){run=String(r.Result)==='1'?run+1:0;streak=Math.max(run,streak)}return {headshots:rows.reduce((a,r)=>a+(Number(r.Headshots)||0),0),streak,kills:Math.max(0,...rows.map(r=>Number(r.Kills)||0)),elo:Number(p.games?.cs2?.faceit_elo)||0,level:Number(p.games?.cs2?.skill_level)||0,kd:Number(stats?.lifetime?.['Average K/D Ratio'])||0,matches:Number(stats?.lifetime?.Matches)||0}}

export function mergeDefinitions(overrides=[]){const map=new Map(builtin.map(a=>[a.id,a]));for(const a of overrides)map.set(a.id,a);return [...map.values()]}
export function qualifies(a,v){return a.enabled!==false && Number.isFinite(v[a.metric]) && v[a.metric]>=a.threshold}

// Current presentation rules are independent of the historical earning snapshot.
export function currentAwardDefinition(earned, definitions){return definitions.get(earned.award_id)||earned.definition}
export function currentEarnedAwards(earned, definitions){const map=new Map(definitions.map(d=>[d.id,d]));return earned.map(a=>({...a,definition:currentAwardDefinition(a,map)}))}
