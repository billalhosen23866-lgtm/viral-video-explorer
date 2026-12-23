export async function onRequest({request,env,next}) {
 const path=new URL(request.url).pathname;
 if(!path.startsWith("/api/admin/")) return next();
 const cookie=request.headers.get("Cookie")||"", match=cookie.match(/(?:^|; )vve_session=([^;]+)/);
 if(!match || !env.SESSION_SECRET) return Response.json({error:"Unauthorized"},{status:401});
 try {const [v,s]=decodeURIComponent(match[1]).split(".");const value=atob(v),sig=atob(s);const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(env.SESSION_SECRET),{name:"HMAC",hash:"SHA-256"},false,["verify"]);const raw=Uint8Array.from(sig,c=>c.charCodeAt(0));const ok=await crypto.subtle.verify("HMAC",key,raw,new TextEncoder().encode(value));if(!ok)throw 0;}catch{return Response.json({error:"Unauthorized"},{status:401});}
 return next();
}
