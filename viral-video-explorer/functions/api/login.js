export async function onRequestPost({request,env}) {
 try { const {password=""}=await request.json(); const bytes=new TextEncoder().encode(password);
 const digest=await crypto.subtle.digest("SHA-256",bytes); const hash=[...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,"0")).join("");
 if(!env.ADMIN_PASSWORD_HASH || hash!==env.ADMIN_PASSWORD_HASH) return Response.json({ok:false},{status:401});
 const token=crypto.randomUUID()+"."+crypto.randomUUID();
 const signed=await sign(token,env.SESSION_SECRET);
 return new Response(JSON.stringify({ok:true}),{headers:{"content-type":"application/json","set-cookie":`vve_session=${signed}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=86400`}});
 } catch { return Response.json({ok:false},{status:400}); }
}
async function sign(value,secret){const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);const sig=await crypto.subtle.sign("HMAC",key,new TextEncoder().encode(value));return btoa(value)+"."+btoa(String.fromCharCode(...new Uint8Array(sig)));}
