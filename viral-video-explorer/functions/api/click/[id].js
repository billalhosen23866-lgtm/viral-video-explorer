export async function onRequestGet({params,env}) {
 const site=await env.DB.prepare("SELECT url FROM sites WHERE id=?").bind(params.id).first();
 if(!site)return new Response("Not found",{status:404});
 await env.DB.prepare("UPDATE sites SET clicks=clicks+1 WHERE id=?").bind(params.id).run();
 return Response.redirect(site.url,302);
}
