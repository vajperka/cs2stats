import {currentAwardDefinition} from './awards.mjs';
const rarityOrder={legendary:4,epic:3,rare:2,common:1};
const labels={headshots:'Headshoty v dostupné historii',streak:'Výhry v řadě',kd:'Průměrné K/D',matches:'Odehrané zápasy',kills:'Killy v jednom zápase',elo:'ELO',level:'FACEIT level'};
export function profileBadges(awards,trophies){
 const definitions=new Map((awards?.definitions||[]).map(d=>[d.id,d]));
 const earned=(awards?.earned||[]).flatMap(a=>{const d=currentAwardDefinition(a,definitions);return d?.title?[{id:'award:'+a.award_id,title:d.title,type:d.type,rarity:d.rarity,detail:`${d.description?d.description+" · ":""}${labels[d.metric]||d.metric} ≥ ${d.threshold}`,date:a.earned_at}]:[]});
 const podiums=trophies?.podiums|| (trophies?.trophies||[]).map(t=>({...t,position:1}));
 const seasonal=podiums.filter(t=>[1,2,3].includes(Number(t.position))).map(t=>({id:'season:'+t.season,title:Number(t.position)===1?'Vítěz sezóny':`${t.position}. místo`,type:'crown',rarity:Number(t.position)===1?'legendary':'epic',color:Number(t.position)===1?'#ffc44c':Number(t.position)===2?'#c5d2e0':'#ce8956',detail:`${t.name||t.season} · Friends League · ${t.position}. místo`,date:t.ended_at,season:true}));
 return [...seasonal,...earned].sort((a,b)=>(rarityOrder[b.rarity]||0)-(rarityOrder[a.rarity]||0)||Number(!!b.season)-Number(!!a.season)||(Date.parse(b.date)||0)-(Date.parse(a.date)||0)||a.id.localeCompare(b.id));
}
