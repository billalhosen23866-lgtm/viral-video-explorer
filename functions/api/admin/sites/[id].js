export async function onRequestPut({request,params,env}) {
 try {
  const d=await request.json();
  const name=String(d.name||"").trim(),url=String(d.url||"").trim(),image=String(d.image||"").trim(),description=String(d.description||"").trim();
  if(!name||!/^https?:\/\//i.test(url))return Response.json({ok:false,error:"A name and valid website URL are required."},{status:400});
  const result=await env.DB.prepare("UPDATE sites SET name=?,url=?,image=?,description=? WHERE id=?").bind(name,url,image,description,params.id).run();
  if(!result.meta?.changes)return Response.json({ok:false,error:"Website not found."},{status:404});
  return Response.json({ok:true});
 } catch {return Response.json({ok:false,error:"Could not update website."},{status:400});}
}
export async function onRequestDelete({params,env}) {await env.DB.prepare("DELETE FROM sites WHERE id=?").bind(params.id).run();return Response.json({ok:true});}
