const json=(data,status=200)=>Response.json(data,{status,headers:{"Cache-Control":"no-store"}});
const fresh=()=>({revision:0,phase:0,assimilation:0,pets:0,feeds:0,capabilities:[],artifacts:[],event:null,history:[]});
const choices=["local","future","wait"];
export function resolve(counts){const max=Math.max(...choices.map(k=>counts[k]||0));if(!max)return "wait";const winners=choices.filter(k=>counts[k]===max);return winners.length===1?winners[0]:"wait";}
export default {async fetch(req,env){
 const u=new URL(req.url),origin=req.headers.get("Origin");
 const headers={"Access-Control-Allow-Origin":env.ALLOWED_ORIGIN,"Access-Control-Allow-Methods":"GET, POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type, Authorization","Vary":"Origin"};
 if(origin&&origin!==env.ALLOWED_ORIGIN)return json({error:"Origin not allowed"},403);
 if(req.method==="OPTIONS")return new Response(null,{status:204,headers});
 if(!["/state","/action","/vote","/admin/open","/admin/resolve","/admin/check","/admin/reset"].includes(u.pathname))return json({error:"Not found"},404);
 if(u.pathname.startsWith("/admin/")&&(!env.ADMIN_SECRET||req.headers.get("Authorization")!=="Bearer "+env.ADMIN_SECRET))return json({error:"Unauthorized"},401);
 const res=await env.WORLD.get(env.WORLD.idFromName("live")).fetch(req);
 return new Response(res.body,{status:res.status,headers:{...Object.fromEntries(res.headers),...headers}});
}};
export class BisonWorld {
 constructor(ctx,env){this.ctx=ctx;this.env=env;this.sql=ctx.storage.sql;this.sql.exec("CREATE TABLE IF NOT EXISTS world (id INTEGER PRIMARY KEY, data TEXT NOT NULL)");this.sql.exec("CREATE TABLE IF NOT EXISTS votes (token TEXT PRIMARY KEY, choice TEXT NOT NULL)");}
 read(){const row=this.sql.exec("SELECT data FROM world WHERE id=1").toArray()[0];return row?JSON.parse(row.data):fresh();}
 save(s){s.revision++;this.sql.exec("INSERT OR REPLACE INTO world VALUES (1,?)",JSON.stringify(s));}
 counts(){const c={local:0,future:0,wait:0};for(const r of this.sql.exec("SELECT choice,COUNT(*) AS n FROM votes GROUP BY choice"))c[r.choice]=r.n;return c;}
 public(s){return {...s,event:s.event?{...s.event,counts:this.counts()}:null};}
 finish(s){if(!s.event)return;const counts=this.counts(),winner=resolve(counts);if(winner!=="wait"){s.phase=1;s.assimilation=winner==="future"?35:0;s.capabilities=[winner+" processor","write paper"];}s.history.push({event:s.event.id,counts,winner});s.event=null;this.sql.exec("DELETE FROM votes");this.save(s);}
 async alarm(){this.ctx.storage.transactionSync(()=>{const s=this.read();if(s.event&&Date.now()>=s.event.endsAt)this.finish(s);});}
 async fetch(req){const path=new URL(req.url).pathname;
 if(path==="/admin/check"&&req.method==="POST"){if(!this.env.ADMIN_SECRET||req.headers.get("Authorization")!=="Bearer "+this.env.ADMIN_SECRET)return json({error:"Unauthorized"},401);return json({ok:true});}
 if(req.method==="GET"&&path==="/state"){return json(this.ctx.storage.transactionSync(()=>{const s=this.read();if(s.event&&Date.now()>=s.event.endsAt)this.finish(s);return this.public(s);}));}
 if(req.method!=="POST")return json({error:"Method not allowed"},405);
 let b;try{const raw=await req.text();if(raw.length>2048)return json({error:"Too large"},413);b=JSON.parse(raw);if(!b||typeof b!=="object"||Array.isArray(b))throw Error();}catch{return json({error:"Invalid JSON"},400);}
 if(path.startsWith("/admin/")&&(!this.env.ADMIN_SECRET||req.headers.get("Authorization")!=="Bearer "+this.env.ADMIN_SECRET))return json({error:"Unauthorized"},401);
 const result=this.ctx.storage.transactionSync(()=>{const s=this.read();if(s.event&&Date.now()>=s.event.endsAt)this.finish(s);
 if(path==="/action"){if(!["pet","feed"].includes(b.action))return json({error:"Invalid action"},400);s[b.action==="pet"?"pets":"feeds"]++;this.save(s);}
 else if(path==="/vote"){if(!s.event||b.event!==s.event.id)return json({error:"No matching open event"},409);if(!choices.includes(b.choice)||typeof b.token!=="string"||!/^[a-f0-9]{64}$/.test(b.token))return json({error:"Invalid vote"},400);this.sql.exec("INSERT OR REPLACE INTO votes VALUES (?,?)",b.token,b.choice);this.save(s);}
 else if(path==="/admin/open"){if(s.event||s.phase)return json({error:"Event already open or completed"},409);if(!Number.isInteger(b.seconds)||b.seconds<10||b.seconds>86400)return json({error:"Invalid duration"},400);s.event={id:crypto.randomUUID(),endsAt:Date.now()+b.seconds*1000};this.save(s);}
 else if(path==="/admin/reset"){if(b.confirm!=="RESET LIVE WORLD")return json({error:"Confirmation required"},400);const revision=s.revision;Object.assign(s,fresh(),{revision});this.sql.exec("DELETE FROM votes");this.save(s);}
 else if(path==="/admin/resolve"){if(!s.event)return json({error:"No open event"},409);this.finish(s);}
 else return json({error:"Not found"},404);
 return json(this.public(s));});
 if(path==="/admin/open"&&result.ok){const s=this.read();if(s.event)await this.ctx.storage.setAlarm(s.event.endsAt);}
 return result;
 }
}
