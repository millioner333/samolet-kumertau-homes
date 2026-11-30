const enc = new TextEncoder();

async function key() {
  const secret = process.env["TELEGRAM_BOT_TOKEN"];
  if (!secret) throw new Error("TELEGRAM_BOT_TOKEN is not configured");
  return crypto.subtle.importKey("raw", enc.encode("captcha:" + secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
}

async function sign(payload: string) {
  const sig = await crypto.subtle.sign("HMAC", await key(), enc.encode(payload));
  return btoa(String.fromCharCode(...new Uint8Array(sig)));
}

export async function createCaptcha() {
  const a = 1 + Math.floor(Math.random() * 9);
  const b = 1 + Math.floor(Math.random() * 9);
  const exp = Date.now() + 10 * 60 * 1000;
  return { question: `${a} + ${b}`, token: `${exp}.${await sign(`${a + b}:${exp}`)}` };
}

export async function verifyCaptcha(token: string, answer: string) {
  const [expStr, sig] = token.split(".", 2);
  const exp = Number(expStr);
  if (!sig || !Number.isFinite(exp) || exp < Date.now()) return false;
  return (await sign(`${answer.trim()}:${exp}`)) === sig;
}
