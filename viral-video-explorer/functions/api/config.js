export async function onRequestGet({env}) { return Response.json({telegram_url:env.TELEGRAM_URL||""}); }
