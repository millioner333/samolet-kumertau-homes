import { Link } from "@tanstack/react-router";
import { LANGS, useI18n } from "@/lib/i18n";
import { Logo } from "./Logo";

export function Header() {
  const { t, lang, setLang } = useI18n();
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-md">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:flex sm:justify-between">
        <Link to="/" className="flex min-w-0 items-center gap-2 text-primary">
          <Logo className="h-9 w-9 shrink-0" />
          <span className="truncate font-display text-2xl font-semibold text-foreground">Самолет <span className="text-primary">плюс</span></span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          <a href="/#services" className="hover:text-foreground">{t.nav.services}</a>
          <a href="/#objects" className="hover:text-foreground">{t.nav.objects}</a>
          <a href="/#about" className="hover:text-foreground">{t.nav.about}</a>
          <a href="/#contact" className="hover:text-foreground">{t.footer.contacts}</a>
        </nav>
        <div className="flex shrink-0 rounded-full border border-border p-0.5" role="group" aria-label="Language">
          {LANGS.map((l) => (
            <button
              key={l.id}
              onClick={() => setLang(l.id)}
              aria-pressed={lang === l.id}
              className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${lang === l.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
