const cache=new Map();
function numeric(v){return v==null||v===''||typeof v==='boolean'?null:Number.isFinite(Number(v))?Number(v):null}
function merge(history,items){const byId=new Map(items.filter(x=>x&&x.match_id).map(x=>[x.match_id,x]));let matched=0;for(const m of history){const x=byId.get(m.match_id);if(!x)continue;const raw=numeric(x.elo),elo=raw>0?raw:null,delta=numeric(x.elo_delta??x.eloDelta);if(elo===null&&delta===null)continue;m.detail={...m.detail,...(elo===null?{}:{elo}),...(delta===null||(delta===0&&m.detail?.delta)?{}:{delta})};matched++}return matched}
async function enrich(id,history){
 if(!process.env.WOK_API_KEY)return {matched:0,message:'WOK: chybí WOK_API_KEY.'};
 if(!/^[a-zA-Z0-9-]{1,64}$/.test(id))return {matched:0,message:'WOK: neplatné ID hráče.'};
 const items=[];let message=null;
 const missing=()=>history.some(r=>r.match_id&&(r.detail?.elo==null||(r.detail?.delta==null||r.detail?.delta===0)));
 for(let page=0;page<2&&missing();page++){
  try{const r=await fetch('https://woksteamapi.com/faceit/data/v4/players/'+encodeURIComponent(id)+'/history?game=cs2&limit=20&page='+page,{headers:{Authorization:'Bearer '+process.env.WOK_API_KEY},signal:AbortSignal.timeout(10000),redirect:'error'});
   if(!r.ok){message='WOK: HTTP '+r.status;break;}
   const data=await r.json(), batch=Array.isArray(data.items)?data.items:[];
   items.push(...batch);merge(history,batch);if(batch.length<20)break;
  }catch{message='WOK: služba momentálně neodpovídá.';break;}
 }
 return {matched:merge(history,items),items:items.filter(x=>x?.match_id).map(x=>({match_id:x.match_id,elo:numeric(x.elo)>0?numeric(x.elo):null,delta:numeric(x.elo_delta??x.eloDelta),date:null})),message};
}
function reconcile(history){for(const m of history){if(!m.detail)continue;const d=m.detail;if(numeric(d.elo)<=0)d.elo=null;}}
module.exports={enrich,merge,reconcile};
