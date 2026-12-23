export async function onRequestDelete({params,env}) {await env.DB.prepare("DELETE FROM sites WHERE id=?").bind(params.id).run();return Response.json({ok:true});}
