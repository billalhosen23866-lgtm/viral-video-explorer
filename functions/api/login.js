export async function onRequestPost({request,env}) {
 try {
  const {password=""}=await request.json();
  if(!env.ADMIN_PASSWORD || password!==env.ADMIN_PASSWORD) {
   return Response.json({ok:false},{status:401});
  }
  const token=crypto.randomUUID()+"."+crypto.randomUUID();
  const signed=await sign(token,env.SESSION_SECRET);
  return new Response(JSON.stringify({ok:true}),{headers:{"content-type":"application/json","set-cookie":`vve_session=${signed}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=86400`}});
 } catch {
  return Response.json({ok:false},{status:400});
 }
}
async function sign(value,secret){
 const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
 const sig=await crypto.subtle.sign("HMAC",key,new TextEncoder().encode(value));
 return btoa(value)+"."+btoa(String.fromCharCode(...new Uint8Array(sig)));
}
