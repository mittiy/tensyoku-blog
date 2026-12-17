const CANONICAL_HOST = "genba-tensyoku.com";

// Hosts that should permanently redirect to the canonical domain.
// Preview deployments (*-tensyoku-blog.….workers.dev) are left untouched.
const REDIRECT_HOSTS = [
  "tensyoku-blog.m-kondo1237-xk.workers.dev",
  "www.genba-tensyoku.com",
];

// お問い合わせメールの送信元(Email Routingを有効にした genba-tensyoku.com のアドレス)。
// 宛先は Email Routing で認証済みのアドレス(wrangler.jsonc の send_email.destination_address と同じにする)
const CONTACT_FROM = { email: "form@genba-tensyoku.com", name: "現場転職ナビ お問い合わせ" };
const CONTACT_TO = "genbatensyoku@wisterias.tech";

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

// Cloudflare Turnstile の確認。シークレットは wrangler secret の TURNSTILE_SECRET_KEY(未設定なら確認を飛ばす)
async function verifyTurnstile(token, request, env) {
  if (!env.TURNSTILE_SECRET_KEY) {
    console.log("TURNSTILE_SECRET_KEY is not set; skipping verification");
    return true;
  }
  if (!token) return false;
  const form = new FormData();
  form.append("secret", env.TURNSTILE_SECRET_KEY);
  form.append("response", String(token).slice(0, 2048));
  const ip = request.headers.get("CF-Connecting-IP");
  if (ip) form.append("remoteip", ip);
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
    const out = await res.json();
    if (!out.success) console.log("turnstile failed", JSON.stringify(out["error-codes"] || []));
    return out.success === true;
  } catch (e) {
    console.log("turnstile verify error", e && e.message);
    return false;
  }
}

const clean = (v, max) => String(v ?? "").replace(/\r\n?/g, "\n").trim().slice(0, max);

async function handleContact(request, env) {
  if (request.method !== "POST") return json({ ok: false, error: "Method Not Allowed" }, 405);
  const origin = request.headers.get("Origin");
  if (origin && new URL(origin).hostname !== new URL(request.url).hostname) {
    return json({ ok: false, error: "送信できませんでした。" }, 403);
  }
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "送信内容を読み取れませんでした。" }, 400);
  }
  // ボット対策: 見えない欄が埋まっている/画面を開いてすぐの送信は、成功を装って捨てる
  if (clean(body.website, 200) || Number(body.elapsed) < 3000) return json({ ok: true });
  if (!(await verifyTurnstile(body.turnstileToken, request, env))) {
    return json({ ok: false, error: "確認(Turnstile)が済んでいません。チェックが表示されている場合は完了させてから、もう一度送信してください。" }, 400);
  }

  const name = clean(body.name, 50).replace(/\n/g, " ");
  const email = clean(body.email, 200);
  const topic = clean(body.topic, 60).replace(/\n/g, " ");
  const page = clean(body.page, 300).replace(/\n/g, " ");
  const message = clean(body.message, 3000);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ ok: false, error: "メールアドレスを確認してください。" }, 400);
  if (!topic) return json({ ok: false, error: "お問い合わせの種類を選んでください。" }, 400);
  if (message.length < 5) return json({ ok: false, error: "お問い合わせ内容を入力してください。" }, 400);
  if (!env.CONTACT_EMAIL) return json({ ok: false, error: "ただいまお問い合わせを受け付けできません。時間をおいてお試しください。" }, 503);

  const now = new Date().toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" });
  const text = [
    "genba-tensyoku.com のお問い合わせフォームから届きました。",
    "",
    `日時: ${now}`,
    `お名前: ${name || "(未入力)"}`,
    `メール: ${email}`,
    `種類: ${topic}`,
    `ページ: ${page || "(未入力)"}`,
    "",
    "--- 内容 ---",
    message,
    "",
    "※このメールに返信すると、送信者のアドレスに届きます。",
  ].join("\n");

  try {
    await env.CONTACT_EMAIL.send({
      to: CONTACT_TO,
      from: CONTACT_FROM,
      subject: `【現場転職ナビ】${topic}${name ? ` - ${name}` : ""}`,
      text,
      replyTo: email,
    });
  } catch (e) {
    console.log("contact send failed", e && e.code, e && e.message);
    return json({ ok: false, error: "送信に失敗しました。時間をおいてもう一度お試しください。" }, 502);
  }
  return json({ ok: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // http:// と旧ホストは https://genba-tensyoku.com へ恒久リダイレクト(検索エンジンの評価を1つのURLにまとめる)
    const isRedirectHost = REDIRECT_HOSTS.includes(url.hostname);
    if (isRedirectHost || (url.protocol === "http:" && url.hostname === CANONICAL_HOST)) {
      url.protocol = "https:";
      if (isRedirectHost) url.hostname = CANONICAL_HOST;
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname === "/api/contact") return handleContact(request, env);
    return env.ASSETS.fetch(request);
  },
};
