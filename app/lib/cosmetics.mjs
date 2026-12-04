export const frames=[['default','Výchozí'],['gold','Zlatý'],['silver','Stříbrný'],['bronze','Bronzový'],['pulse','Neon Pulse'],['champion','Champion',1],['elite','Elite',2],['prestige','Prestige',3]];
export const banners=[['default','Výchozí'],['neon','FRAG Neon'],['storm','FRAG Storm'],['champion','Champion',1],['elite','Elite',2],['prestige','Prestige',3]];
export function allowed(items,id,positions){return items.some(([key,,rank])=>key===id&&(!rank||positions.includes(rank)))}
export function podiumPositions(recaps,trophies,id){return [...new Set([...recaps.map(r=>Array.isArray(r.standings)?r.standings.findIndex(x=>x.player_id===id)+1:0),...(trophies.length?[1]:[])].filter(x=>x>=1&&x<=3))]}
