import {applyAction,emptyLeague} from '../../lib/league.ts';
import {applySinglesAction,emptySinglesLeague} from '../../lib/singles.ts';
export interface Env { DB:D1Database; DB_SINGLES?:D1Database; BUCKET?:R2Bucket; ALLOWED_ORIGINS:string; ADMIN_TOKEN:string; SINGLES_ADMIN_TOKEN?:string }
const json=(body:unknown,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
type StoredLeague = {data:string;revision:number;shape:string;mode:string|null};
async function row(env:Env,singles=false){
 // Validate the document in D1 so reads do not materialize the entire match history in JS.
 const read=()=>env.DB.prepare(
  "SELECT data,revision,CASE WHEN json_valid(data) THEN json_type(data) END AS shape,json_extract(data,'$.mode') AS mode FROM league WHERE id=?"
 ).bind('main').first<StoredLeague>();
 let result=await read();
 if(!result){
  await env.DB.prepare('INSERT OR IGNORE INTO league (id,data,revision) VALUES (?,?,0)').bind('main',JSON.stringify(singles?emptySinglesLeague():emptyLeague())).run();
  result=await read();
 }
 if(!result||result.shape!=='object'||!Number.isSafeInteger(result.revision)||(result.mode==='singles')!==singles)throw new Error('Database mode mismatch');
 return result;
}
function leagueResponse(data:string,revision:number){
 return new Response(`{"data":${data},"revision":${revision}}`,{headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});
}
async function authorized(request:Request,env:Env){
 if(!env.ADMIN_TOKEN||env.ADMIN_TOKEN.length<24)return false;
 const token=request.headers.get('Authorization')?.replace(/^Bearer /,'')||'';
 const hash=async(s:string)=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));
 const [a,b]=await Promise.all([hash(token),hash(env.ADMIN_TOKEN)]);
 let diff=0;for(let i=0;i<a.length;i++)diff|=a[i]^b[i];return diff===0;
}
export async function handle(request:Request,env:Env):Promise<Response>{
 const url=new URL(request.url),singles=url.pathname.startsWith('/api/singles/');
 const path=singles?url.pathname.replace('/api/singles/','/api/'):url.pathname;
 if(singles){
  // Never fall back to the doubles database or avatar bucket.
  if(!env.DB_SINGLES||env.DB_SINGLES===env.DB)return json({error:'单打数据库尚未配置',code:'SINGLES_UNAVAILABLE'},503);
  env={...env,DB:env.DB_SINGLES,BUCKET:undefined,ADMIN_TOKEN:env.SINGLES_ADMIN_TOKEN??env.ADMIN_TOKEN};
  // A misconfigured binding must not expose doubles records or avatars.
  if(path!=='/api/league')await row(env,true);
 }
 if(request.method==='GET'&&path==='/api/league'){const r=await row(env,singles);return leagueResponse(r.data,r.revision)}
 if(request.method==='GET'&&/^\/api\/photos\/[a-f0-9-]+$/.test(path)){
  if(env.BUCKET){
   const object=await env.BUCKET.get(path.replace('/api/',''));
   if(!object)return json({error:'头像不存在'},404);
   return new Response(object.body,{headers:{'Content-Type':object.httpMetadata?.contentType||'image/jpeg','Cache-Control':'public, max-age=86400','X-Content-Type-Options':'nosniff'}});
  }
  const photo=await env.DB.prepare('SELECT bytes,content_type FROM photos WHERE id=?').bind(path.split('/').at(-1)).first<{bytes:number[];content_type:string}>();
  if(!photo)return json({error:'头像不存在'},404);
  return new Response(new Uint8Array(photo.bytes),{headers:{'Content-Type':photo.content_type,'Cache-Control':'public, max-age=86400','X-Content-Type-Options':'nosniff'}});
 }
 if(request.method!=='POST')return json({error:'接口不存在'},404);
 if(!await authorized(request,env))return json({error:'请使用有效的管理密钥登录'},401);
 if(path==='/api/auth')return json({ok:true});
 if(path==='/api/photos'){
  const maxPhoto=env.BUCKET?2097152:1048576;
  if(Number(request.headers.get('Content-Length')||0)>maxPhoto)return json({error:'头像过大，请选择较小的图片'},413);
  const b=await request.arrayBuffer(),v=new Uint8Array(b);
  if(b.byteLength>maxPhoto)return json({error:'头像过大，请选择较小的图片'},413);
  const type=v[0]===255&&v[1]===216&&v[2]===255?'image/jpeg':v[0]===137&&v[1]===80&&v[2]===78&&v[3]===71?'image/png':String.fromCharCode(...v.slice(0,4))==='RIFF'&&String.fromCharCode(...v.slice(8,12))==='WEBP'?'image/webp':null;
  if(!type)return json({error:'请上传 JPG、PNG 或 WebP 图片'},400);
  const id=crypto.randomUUID();
  if(env.BUCKET)await env.BUCKET.put(`photos/${id}`,b,{httpMetadata:{contentType:type}});
  else await env.DB.prepare('INSERT INTO photos (id,bytes,content_type) VALUES (?,?,?)').bind(id,b,type).run();
  return json({url:`/api/${singles?'singles/':''}photos/${id}`});
 }
 if(path==='/api/league'){
  const raw=await request.text();if(raw.length>20000)return json({error:'提交内容过大'},413);
  let action;try{action=JSON.parse(raw)}catch{return json({error:'无效 JSON'},400)}
  for(let i=0;i<5;i++){
   const r=await row(env,singles);let data;
   try{data=singles?applySinglesAction(JSON.parse(r.data),action):applyAction(JSON.parse(r.data),action)}catch(e){return json({error:e instanceof Error?e.message:'提交信息有误'},400)}
   const encoded=JSON.stringify(data);if(encoded.length>1800000)return json({error:'记录容量已满，请导出备份'},400);
   const result=await env.DB.prepare('UPDATE league SET data=?,revision=revision+1 WHERE id=? AND revision=?').bind(encoded,'main',r.revision).run();
   if(result.meta.changes===1)return leagueResponse(encoded,r.revision+1);
  }
  return json({error:'另一位记录员正在更新，请重试'},409);
 }
 return json({error:'接口不存在'},404);
}
export default {async fetch(request:Request,env:Env):Promise<Response>{
 const origin=request.headers.get('Origin');
 const allowed=(env.ALLOWED_ORIGINS||'').split(',').map(s=>s.trim()).filter(Boolean);
 if(origin&&!allowed.includes(origin))return json({error:'来源不被允许'},403);
 let response:Response;
 if(request.method==='OPTIONS')response=new Response(null,{status:204});
 else try{response=await handle(request,env)}catch{response=json({error:'数据服务暂时不可用，请稍后重试'},503)}
 const headers=new Headers(response.headers);headers.set('Vary','Origin');headers.set('X-Content-Type-Options','nosniff');
 if(origin){headers.set('Access-Control-Allow-Origin',origin);headers.set('Access-Control-Allow-Methods','GET, POST, OPTIONS');headers.set('Access-Control-Allow-Headers','Content-Type, Authorization');headers.set('Access-Control-Max-Age','600')}
 return new Response(response.body,{status:response.status,headers});
}};
