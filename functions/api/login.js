export async function onRequestPost({request,env}) {
  let body;
  try { body = await request.json(); } catch {
    return Response.json({ok:false,code:"INVALID_REQUEST"},{status:400});
  }

  if (!env.ADMIN_PASSWORD) {
    return Response.json({ok:false,code:"ADMIN_PASSWORD_NOT_CONFIGURED"},{status:500});
  }
  if (typeof body.password !== "string" || body.password !== env.ADMIN_PASSWORD) {
    return Response.json({ok:false,code:"PASSWORD_MISMATCH"},{status:401});
  }
  if (!env.SESSION_SECRET) {
    return Response.json({ok:false,code:"SESSION_SECRET_NOT_CONFIGURED"},{status:500});
  }

  try {
    const token = crypto.randomUUID() + "." + crypto.randomUUID();
    const signed = await sign(token, env.SESSION_SECRET);
    return new Response(JSON.stringify({ok:true}), {
      headers: {
        "content-type":"application/json",
        "set-cookie":`vve_session=${signed}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=86400`
      }
    });
  } catch {
    return Response.json({ok:false,code:"SESSION_CREATION_FAILED"},{status:500});
  }
}

async function sign(value, secret) {
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(secret),
    {name:"HMAC",hash:"SHA-256"}, false, ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value));
  const bytes = new Uint8Array(signature);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(value) + "." + btoa(binary);
}
