export const frames=[['default','Výchozí'],['gold','Zlatý'],['silver','Stříbrný'],['bronze','Bronzový'],['pulse','Neon Pulse'],['champion','Champion',1],['elite','Elite',2],['prestige','Prestige',3]];
export const banners=[['default','Výchozí'],['crimson193','Crimson Storm'],['diamond193','Black Diamond'],['emperor193','Golden Emperor'],['cyber193','Cyber Glitch'],['frozen193','Frozen Elite'],['neon','FRAG Neon'],['storm','FRAG Storm'],['lightning','Crimson Lightning'],['cosmic','Cosmic Void'],['inferno','Inferno'],['legacy','Golden Legacy',1],['champion','Champion',1],['elite','Elite',2],['prestige','Prestige',3]];
export function allowed(items,id,positions){return items.some(([key,,rank])=>key===id&&(!rank||positions.includes(rank)))}
export function podiumPositions(recaps,trophies,id){return [...new Set([...recaps.map(r=>Array.isArray(r.standings)?r.standings.findIndex(x=>x.player_id===id)+1:0),...(trophies.length?[1]:[])].filter(x=>x>=1&&x<=3))]}

export const entrances=[["default","Bez animace"],["slash","Crimson Slash"],["glitch","Glitch Protocol"],["fire","Inferno Entrance"],["champion","Champion Entrance",1]];
export const signatures=[["default","Bez podpisu"],["neon","Neon"],["ink","Ink"],["gold","Golden Signature",1]];
export function collectionOptions(recaps,id){return recaps.flatMap(r=>{const rank=Array.isArray(r.standings)?r.standings.findIndex(x=>x.player_id===id)+1:0;return rank>=1&&rank<=3?[["season:"+r.season+":"+rank,r.name+" · #"+rank,rank]]:[]})}
export function validCollection(options,id){return id==="default"||options.some(x=>x[0]===id)}
