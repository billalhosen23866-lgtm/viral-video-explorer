export async function onRequestGet({env}) {
 const row = await env.DB.prepare("SELECT value FROM settings WHERE key = ?").bind("telegram_url").first();
 return Response.json({telegram_url:row?.value||""});
}
export async function onRequestPost({request,env}) {
 try {
  const body=await request.json();
  const url=String(body.telegram_url||"").trim();
  if(url && !/^https:\/\/(t\.me|telegram\.me)\//i.test(url)) {
   return Response.json({ok:false,error:"Please enter a valid Telegram channel link (https://t.me/...)"} ,{status:400});
  }
  await env.DB.prepare("INSERT INTO settings(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").bind("telegram_url",url).run();
  return Response.json({ok:true});
 } catch {
  return Response.json({ok:false,error:"Could not save settings."},{status:400});
 }
}
