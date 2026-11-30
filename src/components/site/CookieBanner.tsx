import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Switch } from "@/components/ui/switch";
import { useI18n } from "@/lib/i18n";
import { needsAnswer, onConsentChange, readChoice, saveChoices, type Purpose } from "@/lib/consent";

const PURPOSES: Purpose[] = ["analytics", "advertising"];

export function CookieBanner() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [sel, setSel] = useState({ analytics: false, advertising: false });
  const [gpc, setGpc] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const load = () => setSel({ analytics: readChoice("analytics") === "granted", advertising: readChoice("advertising") === "granted" });

  useEffect(() => {
    setGpc((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
    needsAnswer(PURPOSES).then((n) => n && setOpen(true));
    const show = () => { load(); setSettings(true); setOpen(true); };
    window.addEventListener("open-cookie-settings", show);
    const off = onConsentChange(load);
    return () => { window.removeEventListener("open-cookie-settings", show); off(); };
  }, []);
  useEffect(() => { if (open) ref.current?.focus(); }, [open, settings]);

  if (!open) return null;
  const all = (c: "granted" | "denied") => { saveChoices({ analytics: c, advertising: c }); setOpen(false); setSettings(false); };
  const save = () => {
    saveChoices({ analytics: sel.analytics ? "granted" : "denied", advertising: sel.advertising ? "granted" : "denied" });
    setOpen(false); setSettings(false);
  };

  const row = (title: string, desc: string, control: React.ReactNode) => (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-t border-border py-3">
      <div className="min-w-0"><p className="font-medium">{title}</p><p className="text-xs text-muted-foreground">{desc}</p></div>
      {control}
    </div>
  );

  return (
    <div ref={ref} tabIndex={-1} role="region" aria-label="Cookie" className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-2xl border border-border bg-popover p-5 text-sm shadow-glow outline-hidden">
      <p className="text-muted-foreground">
        {t.cookie.text} {t.cookie.more} <Link to="/privacy" className="text-primary underline">{t.form.policy}</Link>.
      </p>
      {settings && (
        <div className="mt-3">
          {gpc && <p className="mb-2 text-xs text-primary">{t.cookie.gpc}</p>}
          {row(t.cookie.technical, t.cookie.technicalDesc, <span className="text-xs text-primary">✓</span>)}
          {row(t.cookie.analytics, t.cookie.analyticsDesc, <Switch aria-label={t.cookie.analytics} disabled={gpc} checked={!gpc && sel.analytics} onCheckedChange={(v) => setSel((s) => ({ ...s, analytics: v }))} />)}
          {row(t.cookie.marketing, t.cookie.marketingDesc, <Switch aria-label={t.cookie.marketing} disabled={gpc} checked={!gpc && sel.advertising} onCheckedChange={(v) => setSel((s) => ({ ...s, advertising: v }))} />)}
        </div>
      )}
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button onClick={() => all("granted")} className="rounded-lg bg-primary px-3 py-2 font-semibold text-primary-foreground">{t.cookie.accept}</button>
        <button onClick={() => all("denied")} className="rounded-lg bg-primary px-3 py-2 font-semibold text-primary-foreground">{t.cookie.reject}</button>
        <button onClick={() => (settings ? save() : (load(), setSettings(true)))} className="col-span-2 rounded-lg border border-border px-3 py-2 hover:bg-accent">
          {settings ? t.cookie.save : t.cookie.settings}
        </button>
      </div>
    </div>
  );
}
