import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../backend/src/index.ts';
import type {Env} from '../backend/src/index.ts';
const env={ALLOWED_ORIGINS:'https://junjieyu28.github.io',ADMIN_TOKEN:'test-only-32-character-admin-token'} as Env;
test('rejects unauthenticated writes and unapproved origins',async()=>{const a=await worker.fetch(new Request('https://api.example/api/league',{method:'POST'}),env);assert.equal(a.status,401);const b=await worker.fetch(new Request('https://api.example/api/auth',{method:'POST',headers:{Origin:'https://other.example',Authorization:`Bearer ${env.ADMIN_TOKEN}`}}),env);assert.equal(b.status,403)});
test('allows Pages CORS preflight and admin verification',async()=>{const headers={Origin:'https://junjieyu28.github.io',Authorization:`Bearer ${env.ADMIN_TOKEN}`};const preflight=await worker.fetch(new Request('https://api.example/api/league',{method:'OPTIONS',headers}),env);assert.equal(preflight.status,204);assert.equal(preflight.headers.get('Access-Control-Allow-Origin'),headers.Origin);const r=await worker.fetch(new Request('https://api.example/api/auth',{method:'POST',headers}),env);assert.equal(r.status,200);assert.deepEqual(await r.json(),{ok:true})});
test('D1 avatars round-trip the uploaded bytes without an R2 subscription',async()=>{
 const images=new Map<string,{bytes:number[];content_type:string}>();
 const DB={prepare(sql:string){return {bind(...values:any[]){return {async run(){images.set(values[0],{bytes:Array.from(new Uint8Array(values[1])),content_type:values[2]});return {meta:{changes:1}}},async first(){return images.get(values[0])||null}}}}}} as unknown as D1Database;
 const photoEnv={...env,DB};const bytes=new Uint8Array([255,216,255,224,0,16]);
 const uploaded=await worker.fetch(new Request('https://api.example/api/photos',{method:'POST',headers:{Authorization:`Bearer ${env.ADMIN_TOKEN}`},body:bytes}),photoEnv);
 assert.equal(uploaded.status,200);const {url}=await uploaded.json() as {url:string};
 const downloaded=await worker.fetch(new Request(`https://api.example${url}`),photoEnv);
 assert.equal(downloaded.headers.get('Content-Type'),'image/jpeg');assert.deepEqual(new Uint8Array(await downloaded.arrayBuffer()),bytes);
 const missing=await worker.fetch(new Request('https://api.example/api/photos/abc'),photoEnv);assert.equal(missing.status,404);
});

test("large league reads preserve the JSON envelope without writing on every poll",async()=>{
 const {Miniflare}=await import("miniflare");
 const mf=new Miniflare({modules:true,script:"export default { fetch(){ return new Response() } }",compatibilityDate:"2026-05-15",d1Databases:{DB:"league-read-test"}});
 try{
  const db=await mf.getD1Database("DB");
  await db.prepare("CREATE TABLE league (id TEXT PRIMARY KEY,data TEXT NOT NULL,revision INTEGER NOT NULL)").run();
  const headers={Origin:env.ALLOWED_ORIGINS};
  const read=()=>worker.fetch(new Request("https://api.example/api/league",{headers}),{...env,DB:db as unknown as D1Database});
  assert.equal((await read()).status,200);
  await db.prepare("CREATE TRIGGER refuse_insert BEFORE INSERT ON league BEGIN SELECT RAISE(ABORT, 'unexpected write'); END").run();
  const data={matches:Array.from({length:300},(_,i)=>({id:i,notes:'门将 "save" '.repeat(390)}))};
  const update=(raw:string)=>db.prepare("UPDATE league SET data=?,revision=65 WHERE id='main'").bind(raw).run();
  await update(JSON.stringify(data));
  const response=await read();
  assert.equal(response.status,200);
  assert.equal(response.headers.get("Cache-Control"),"no-store");
  assert.match(response.headers.get("Content-Type")||"",/^application\/json/);
  assert.equal(response.headers.get("Access-Control-Allow-Origin"),env.ALLOWED_ORIGINS);
  assert.deepEqual(await response.json(),{data,revision:65});
  for (const invalid of ['{"mode":"singles"}','null','[]','{"data":true},"extra":1']){
   await update(invalid);
   assert.equal((await read()).status,503);
  }
 }finally{await mf.dispose()}
});
