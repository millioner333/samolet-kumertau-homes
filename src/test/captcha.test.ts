import { describe, it, expect, beforeAll } from "vitest";
import { createCaptcha, verifyCaptcha } from "@/lib/captcha.server";

beforeAll(() => { process.env["TELEGRAM_BOT_TOKEN"] = "test-token"; });
const answerOf = (q: string) => String(q.split(" + ").map(Number).reduce((a, b) => a + b));

describe("captcha", () => {
  it("accepts the right answer", async () => {
    const c = await createCaptcha();
    expect(await verifyCaptcha(c.token, answerOf(c.question))).toBe(true);
  });
  it("allows only one attempt per token", async () => {
    const c = await createCaptcha();
    expect(await verifyCaptcha(c.token, "0")).toBe(false);
    expect(await verifyCaptcha(c.token, answerOf(c.question))).toBe(false);
  });
});
