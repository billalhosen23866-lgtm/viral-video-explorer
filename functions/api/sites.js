export async function onRequestGet({env}) {
 const {results=[]}=await env.DB.prepare("SELECT id,name,url,image,description FROM sites ORDER BY created_at DESC").all();
 return Response.json({sites:results});
}
