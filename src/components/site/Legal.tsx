import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";

export function Legal({ title, children }: { title: string; children: ReactNode }) {
  const { t } = useI18n();
  return (
    <article className="mx-auto max-w-3xl px-4 pt-28 pb-20">
      <Link to="/" className="text-sm text-primary">← {t.legal.back}</Link>
      <h1 className="mt-4 text-4xl md:text-5xl">{title}</h1>
      {t.legal.ruOnly && <p className="mt-3 rounded-lg border border-primary/30 p-3 text-sm text-primary">{t.legal.ruOnly}</p>}
      <div className="mt-8 space-y-4 text-[15px] leading-relaxed text-muted-foreground [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:text-foreground [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-foreground">
        {children}
      </div>
    </article>
  );
}
