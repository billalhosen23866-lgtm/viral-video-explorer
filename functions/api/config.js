export async function onRequestGet({env}) {
 const row = await env.DB.prepare("SELECT value FROM settings WHERE key = ?").bind("telegram_url").first();
 return Response.json({telegram_url:row?.value||""});
}
