export async function GET(request){
 const id=new URL(request.url).searchParams.get('id');
 if(!/^[0-9a-f-]{36}$/i.test(id||''))return new Response(null,{status:400});
 try{
 const r=await fetch('https://open.faceit.com/data/v4/players/'+encodeURIComponent(id),{headers:{Authorization:'Bearer '+process.env.FACEIT_API_KEY},signal:AbortSignal.timeout(4000),next:{revalidate:3600}});
 if(!r.ok)return new Response(null,{status:404});
 const p=await r.json();const u=new URL(p.avatar);
 if(u.protocol!=='https:'||!['cdn.faceit.com','assets.faceit-cdn.net','distribution.faceit-cdn.net','faceit-cdn.net'].some(h=>u.hostname===h||u.hostname.endsWith('.'+h)))return new Response(null,{status:404});
 const a=await fetch(u,{redirect:'error',signal:AbortSignal.timeout(4000),next:{revalidate:3600}});const type=a.headers.get('content-type')||'';
 if(!a.ok||!/^image\/(png|jpeg|webp|gif)(;|$)/i.test(type))return new Response(null,{status:404});
 const bytes=await a.arrayBuffer();if(bytes.byteLength>5000000)return new Response(null,{status:413});
 return new Response(bytes,{headers:{'Content-Type':type,'Cache-Control':'public, max-age=3600','X-Content-Type-Options':'nosniff'}});
 }catch{return new Response(null,{status:404})}
}
