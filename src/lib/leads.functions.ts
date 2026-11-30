import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { createCaptcha, verifyCaptcha } from "./captcha.server";
import { esc, sendTelegram } from "./telegram.server";
import { allow } from "./rate-limit.server";
import { getRequestIP } from "@tanstack/react-start/server";

export const getCaptcha = createServerFn({ method: "POST" }).handler(async () => createCaptcha());

const base = {
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(5).max(30).regex(/^[+\d\s()-]+$/),
  email: z.union([z.literal(""), z.string().trim().email().max(255)]),
  message: z.string().trim().max(1000),
  consent: z.literal(true),
  captchaToken: z.string().min(10).max(200),
  captchaAnswer: z.string().trim().min(1).max(4),
  website: z.string().max(0),
  lang: z.enum(["ru", "en", "ba"]),
};

const schema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("lead"), interest: z.enum(["buy", "sell", "mortgage", "other"]), ...base }),
  z.object({ kind: z.literal("privacy"), request: z.enum(["delete", "withdraw", "access"]), ...base }),
]);

const interestRu = { buy: "Купить", sell: "Продать", mortgage: "Ипотека", other: "Другое" } as const;
const requestRu = { delete: "Удалить мои данные", withdraw: "Отозвать согласие", access: "Узнать, какие данные хранятся" } as const;

export const submitForm = createServerFn({ method: "POST" })
  .inputValidator((d) => schema.parse(d))
  .handler(async ({ data }) => {
    if (!allow(getRequestIP({ xForwardedFor: true }) ?? "unknown")) {
      return { ok: false as const, error: "rate" as const };
    }
    if (!(await verifyCaptcha(data.captchaToken, data.captchaAnswer))) {
      return { ok: false as const, error: "captcha" as const };
    }
    const title =
      data.kind === "lead"
        ? `🏠 <b>Новая заявка с сайта</b>\nИнтерес: ${interestRu[data.interest]}`
        : `🔒 <b>Запрос по персональным данным</b>\nТип: ${requestRu[data.request]}`;
    const lines = [
      title,
      `Имя: ${esc(data.name)}`,
      `Телефон: ${esc(data.phone)}`,
      data.email ? `Email: ${esc(data.email)}` : "",
      data.message ? `Сообщение: ${esc(data.message)}` : "",
      `Язык: ${data.lang.toUpperCase()}`,
      `Согласие на обработку ПД: да (${new Date().toISOString()})`,
    ].filter(Boolean);
    await sendTelegram(lines.join("\n"));
    return { ok: true as const };
  });
