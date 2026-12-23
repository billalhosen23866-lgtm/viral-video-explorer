export async function onRequestGet({env}) {const {results=[]}=await env.DB.prepare("SELECT id,name,url,image,description,clicks FROM sites ORDER BY created_at DESC").all();return Response.json({sites:results});}
export async function onRequestPost({request,env}) {
 try {const d=await request.json();const name=String(d.name||"").trim(),url=String(d.url||"").trim(),image=String(d.image||"").trim(),description=String(d.description||"").trim();
 if(!name||!/^https?:\/\//i.test(url))return Response.json({ok:false},{status:400});
 const id=crypto.randomUUID();await env.DB.prepare("INSERT INTO sites(id,name,url,image,description,created_at) VALUES(?,?,?,?,?,datetime('now'))").bind(id,name,url,image,description).run();return Response.json({ok:true,id});
 }catch{return Response.json({ok:false},{status:400});}
}
