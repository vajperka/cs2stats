import {createHmac, timingSafeEqual, randomBytes} from 'node:crypto';
export const providers={discord:{authorize:'https://discord.com/oauth2/authorize',token:'https://discord.com/api/oauth2/token',scope:'identify',identity:'https://discord.com/api/users/@me'},faceit:{authorize:'https://accounts.faceit.com/accounts',token:'https://api.faceit.com/auth/v1/oauth/token',scope:'openid profile',identity:'https://api.faceit.com/auth/v1/resources/userinfo'}};
export const config=p=>({id:process.env[p.toUpperCase()+'_CLIENT_ID'],secret:process.env[p.toUpperCase()+'_CLIENT_SECRET']});
export const origin=()=>new URL(process.env.ADMIN_BASE_URL||'https://cs2stats-cz.vercel.app').origin;
export const nonce=()=>randomBytes(32).toString('base64url');
export function sign(data){if(!process.env.ADMIN_SESSION_SECRET||process.env.ADMIN_SESSION_SECRET.length<32)throw Error('Missing session secret');const v=Buffer.from(JSON.stringify(data)).toString('base64url');return v+'.'+createHmac('sha256',process.env.ADMIN_SESSION_SECRET).update(v).digest('base64url')}
export function verify(token){try{const [v,s,...rest]=token.split('.');if(rest.length)return null;const expected=sign(JSON.parse(Buffer.from(v,'base64url').toString())).split('.')[1];if(s.length!==expected.length||!timingSafeEqual(Buffer.from(s),Buffer.from(expected)))return null;const d=JSON.parse(Buffer.from(v,'base64url').toString());return d.exp>Date.now()?d:null}catch{return null}}
export function allowed(p,id){return !!providers[p]&&typeof id==='string'&&id.length>0&&(process.env['ADMIN_'+p.toUpperCase()+'_IDS']||'').split(',').map(s=>s.trim()).includes(id)}
export function session(req){const d=verify(req.cookies.get('frag_admin')?.value||'');return d?.kind==='session'&&allowed(d.provider,d.id)?d:null}
export function mutation(req){return req.headers.get('origin')===origin()&&!!session(req)}
export const cookie={httpOnly:true,secure:true,sameSite:'lax',path:'/'};
