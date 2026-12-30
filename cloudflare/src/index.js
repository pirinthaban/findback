export default {async fetch(request, env) {
 const url = new URL(request.url);
 const json = (data,status=200)=>Response.json(data,{status,headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
 if(request.method==="GET" && url.pathname==="/health") return json({service:"findback-v2",status:"ok"});
 const token=request.headers.get("Authorization")?.match(/^Bearer ([A-Za-z0-9_-]{43,128})$/)?.[1];
 if(!token) return json({error:"Unauthorized"},401);
 try {
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(token))),b=>b.toString(16).padStart(2,"0")).join("");
 const user=await env.DB.prepare("SELECT users.id,users.role FROM sessions JOIN users ON users.id=sessions.user_id WHERE token_hash=? AND expires_at>?").bind(hash,Math.floor(Date.now()/1000)).first();
 if(!user) return json({error:"Unauthorized"},401);
 if(request.method==="GET" && url.pathname==="/me") return json(user);
 if(request.method==="GET" && url.pathname==="/admin/check") return user.role==="admin"?json({authorized:true}):json({error:"Forbidden"},403);
 return json({error:"Not found"},404);
 } catch {return json({error:"Service unavailable"},503);}
}};