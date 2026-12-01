// Only infer from adjacent match IDs and an unambiguous observed transition.
export function recoverMatchChanges(items,samples){
 const id=x=>x?.stats?.['Match Id']||x?.match_id;
 const ordered=[...samples].filter(s=>s.latest_match&&Number.isInteger(Number(s.elo))&&Number(s.elo)>0&&Number.isFinite(Date.parse(s.observed_at))).sort((a,b)=>Date.parse(a.observed_at)-Date.parse(b.observed_at));
 const out=[];
 for(let i=0;i<items.length-1;i++){
  const match=id(items[i]),prev=id(items[i+1]);if(!match||!prev||match===prev)continue;
  const first=ordered.findIndex(s=>s.latest_match===match);if(first<1||ordered[first-1].latest_match!==prev)continue;
  const before=Number(ordered[first-1].elo);let end=first;while(end+1<ordered.length&&ordered[end+1].latest_match===match)end++;
  if(ordered.slice(end+1).some(s=>s.latest_match===match||s.latest_match===prev))continue;
  const block=ordered.slice(first,end+1),changed=block.filter(s=>Number(s.elo)!==before);if(!changed.length)continue;
  const after=Number(changed[0].elo),delta=after-before;
  if(block.slice(block.indexOf(changed[0])).some(s=>Number(s.elo)!==after))continue;
  const result=String(items[i].stats?.Result??'');if((result!=='1'&&result!=='0')||(result==='1'&&delta<=0)||(result==='0'&&delta>=0))continue;
  // Allow delayed polling, but only across adjacent match IDs and a bounded observation window.
  if(Date.parse(changed[0].observed_at)-Date.parse(ordered[first-1].observed_at)>120*60000)continue;
  out.push({match_id:match,elo:after,delta,observed_at:changed[0].observed_at});
 }
 return out;
}
