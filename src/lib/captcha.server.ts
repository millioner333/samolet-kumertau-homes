const enc = new TextEncoder();
const TTL_MS = 10 * 60 * 1000;
// Best-effort per-isolate memory: each token gets one attempt, so the tiny answer space can't be brute-forced.
const used = new Map<string, number>();

async function key() {
  const secret = process.env["TELEGRAM_BOT_TOKEN"];
  if (!secret) throw new Error("TELEGRAM_BOT_TOKEN is not configured");
  return crypto.subtle.importKey("raw", enc.encode("captcha:" + secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
}

async function sign(payload: string) {
  const sig = await crypto.subtle.sign("HMAC", await key(), enc.encode(payload));
  return btoa(String.fromCharCode(...new Uint8Array(sig)));
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function createCaptcha() {
  const a = 1 + Math.floor(Math.random() * 9);
  const b = 1 + Math.floor(Math.random() * 9);
  const exp = Date.now() + TTL_MS;
  const nonce = crypto.randomUUID().replace(/-/g, "").slice(0, 16);
  return { question: `${a} + ${b}`, token: `${exp}.${nonce}.${await sign(`${a + b}:${exp}:${nonce}`)}` };
}

export async function verifyCaptcha(token: string, answer: string) {
  const [expStr, nonce, sig] = token.split(".", 3);
  const exp = Number(expStr);
  const now = Date.now();
  if (!sig || !nonce || !Number.isFinite(exp) || exp < now || exp > now + TTL_MS) return false;
  for (const [n, e] of used) if (e < now) used.delete(n);
  if (used.has(nonce)) return false;
  used.set(nonce, exp);
  return safeEqual(await sign(`${answer.trim()}:${exp}:${nonce}`), sig);
}
