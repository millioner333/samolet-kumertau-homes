import { Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer id="contact" className="scroll-mt-24 border-t border-border bg-card/50">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 text-primary">
            <Logo className="h-9 w-9" />
            <span className="font-display text-2xl text-foreground">Самолет плюс</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{t.hero.kicker}</p>
        </div>
        <div>
          <h3 className="text-xl text-primary">{t.footer.contacts}</h3>
          <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
            <li>{t.footer.inn}: {SITE.inn}</li>
            <li><a className="hover:text-foreground" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><a className="hover:text-foreground" href="tel:+79272381677">{SITE.phone}</a></li>
            <li>{SITE.address}</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl text-primary">{t.footer.docs}</h3>
          <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
            <li><Link to="/privacy" className="hover:text-foreground">{t.form.policy}</Link></li>
            <li><Link to="/terms" className="hover:text-foreground">{t.legal.termsTitle}</Link></li>
            <li><Link to="/privacy" hash="request" className="hover:text-foreground">{t.legal.requestTitle}</Link></li>
            <li>
              <button className="hover:text-foreground" onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}>
                {t.footer.cookies}
              </button>
            </li>
          </ul>
        </div>
      </div>
      <p className="border-t border-border py-4 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} «Самолет плюс», {SITE.city}. {t.footer.rights}</p>
    </footer>
  );
}
