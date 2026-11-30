import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { getCaptcha, submitForm } from "@/lib/leads.functions";
import { useI18n } from "@/lib/i18n";

type Props = { kind: "lead" | "privacy" };
const field = "w-full rounded-lg border border-input bg-background/60 px-3 py-2.5 text-sm outline-hidden focus:border-primary";

export function LeadForm({ kind }: Props) {
  const { t, lang } = useI18n();
  const captchaFn = useServerFn(getCaptcha);
  const submit = useServerFn(submitForm);
  const [captcha, setCaptcha] = useState<{ question: string; token: string } | null>(null);
  const [f, setF] = useState({ name: "", phone: "", email: "", message: "", answer: "", website: "", interest: "buy", request: "delete" });
  const [consent, setConsent] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const refresh = () => captchaFn().then(setCaptcha).catch(() => setCaptcha(null));
  useEffect(() => { refresh(); }, []);

  const m = useMutation({
    mutationFn: () => {
      const base = { name: f.name, phone: f.phone, email: f.email, message: f.message, consent: true as const, captchaToken: captcha?.token ?? "", captchaAnswer: f.answer, website: f.website, lang };
      return submit({ data: kind === "lead" ? { kind, interest: f.interest as "buy", ...base } : { kind, request: f.request as "delete", ...base } });
    },
    onSuccess: (r) => {
      if (r.ok) { setMsg({ ok: true, text: t.form.ok }); setF({ ...f, name: "", phone: "", email: "", message: "", answer: "" }); setConsent(false); }
      else setMsg({ ok: false, text: t.form.captchaWrong });
      refresh();
    },
    onError: () => { setMsg({ ok: false, text: t.form.fail }); refresh(); },
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) return setMsg({ ok: false, text: t.form.needConsent });
    if (f.name.trim().length < 2 || !/^[+\d\s()-]{5,30}$/.test(f.phone.trim())) return setMsg({ ok: false, text: t.form.invalid });
    setMsg(null);
    m.mutate();
  };
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  return (
    <form onSubmit={onSubmit} className="space-y-3" noValidate>
      <div className="grid gap-3 sm:grid-cols-2">
        <input className={field} placeholder={t.form.name} aria-label={t.form.name} value={f.name} onChange={set("name")} maxLength={100} required />
        <input className={field} placeholder={t.form.phone} aria-label={t.form.phone} type="tel" value={f.phone} onChange={set("phone")} maxLength={30} required />
      </div>
      <input className={field} placeholder={t.form.email} aria-label={t.form.email} type="email" value={f.email} onChange={set("email")} maxLength={255} />
      {kind === "lead" ? (
        <select className={field} aria-label={t.form.interest} value={f.interest} onChange={set("interest")}>
          {Object.entries(t.form.interests).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      ) : (
        <select className={field} aria-label={t.legal.requestType} value={f.request} onChange={set("request")}>
          {Object.entries(t.legal.requests).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      )}
      <textarea className={field} rows={3} placeholder={t.form.message} aria-label={t.form.message} value={f.message} onChange={set("message")} maxLength={1000} />
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" value={f.website} onChange={set("website")} aria-hidden="true" />
      <label className="flex items-center gap-3 text-sm">
        <span className="shrink-0 text-muted-foreground">{t.form.captcha} <b className="text-primary">{captcha?.question ?? "…"}</b> ?</span>
        <input className={`${field} w-20`} inputMode="numeric" value={f.answer} onChange={set("answer")} maxLength={3} aria-label={t.form.captcha} />
        <button type="button" onClick={refresh} className="text-primary" aria-label="↻">↻</button>
      </label>
      <label className="flex items-start gap-3 text-xs leading-relaxed text-muted-foreground">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-primary" />
        <span>
          {kind === "lead" ? t.form.consentLead : t.form.consentPrivacy}{" "}
          <Link to="/privacy" className="text-primary underline">{t.form.policy}</Link>.{" "}
          {t.form.revoke}: <Link to="/privacy" hash="request" className="text-primary underline">{t.legal.requestTitle}</Link>.
        </span>
      </label>
      <button disabled={m.isPending} className="w-full rounded-lg bg-primary px-4 py-3 font-semibold text-primary-foreground shadow-glow transition hover:bg-primary-glow disabled:opacity-60">
        {m.isPending ? t.form.sending : t.form.send}
      </button>
      {msg && <p role="status" className={`text-sm ${msg.ok ? "text-primary" : "text-destructive"}`}>{msg.text}</p>}
    </form>
  );
}
