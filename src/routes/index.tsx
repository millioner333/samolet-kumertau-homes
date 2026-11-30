import { createFileRoute } from "@tanstack/react-router";
import agent from "@/assets/agent.jpeg.asset.json";
import intro from "@/assets/agent-intro.mp4.asset.json";
import flat from "@/assets/flat.jpg";
import house from "@/assets/house.jpg";
import newbuild from "@/assets/newbuild.jpg";
import { useI18n } from "@/lib/i18n";
import { LeadForm } from "@/components/site/LeadForm";
import { Logo } from "@/components/site/Logo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Самолет плюс — агентство недвижимости в Кумертау" },
      { name: "description", content: "Купить, продать или снять квартиру и дом в Кумертау. Юридическая проверка, ипотека, сопровождение сделки." },
      { property: "og:title", content: "Самолет плюс — недвижимость в Кумертау" },
      { property: "og:description", content: "Купить, продать или снять квартиру и дом в Кумертау." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const icons = ["🔑", "💼", "🏡", "🏦", "⚖️", "🤝"];

function Index() {
  const { t } = useI18n();
  return (
    <>
      <section className="relative overflow-hidden pt-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--color-primary)/0.18,transparent_60%)]" />
        <Logo className="fly pointer-events-none absolute top-32 h-10 w-10 text-primary/60" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-[1.1fr_0.9fr] md:py-20">
          <div className="rise">
            <p className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">{t.hero.kicker}</p>
            <h1 className="mt-5 text-5xl leading-[1.02] font-semibold md:text-7xl">
              {t.hero.title1}
              <br />
              <span className="text-gold italic">{t.hero.title2}</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">{t.hero.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-glow transition hover:bg-primary-glow">{t.hero.cta}</a>
              <a href="#objects" className="rounded-full border border-border px-6 py-3 font-semibold hover:bg-accent">{t.hero.cta2}</a>
            </div>
          </div>
          <div className="rise relative mx-auto w-full max-w-sm [animation-delay:200ms]">
            <div className="absolute -inset-4 rounded-[2rem] bg-primary/20 blur-3xl" />
            <div className="relative aspect-[9/14] overflow-hidden rounded-[2rem] border border-primary/30 shadow-glow">
              <video src={intro.url} poster={agent.url} autoPlay muted loop playsInline className="h-full w-full object-cover object-top" aria-label="Руководитель агентства «Самолет плюс»" />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background/90 to-transparent p-5">
                <p className="font-display text-xl italic">“{t.about.quote}”</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
          {t.stats.map(([n, l]) => (
            <div key={l} className="bg-card p-6 text-center">
              <p className="font-display text-4xl text-primary">{n}</p>
              <p className="mt-1 text-sm text-muted-foreground">{l}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24">
        <h2 className="text-4xl md:text-5xl">{t.services.title}</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map(([title, text], i) => (
            <div key={title} className="group rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-primary/50">
              <span className="text-3xl">{icons[i]}</span>
              <h3 className="mt-4 text-2xl">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="objects" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-24">
        <h2 className="text-4xl md:text-5xl">{t.objects.title}</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {t.objects.items.map(([title, text], i) => (
            <a href="#contact" key={title} className="group relative block overflow-hidden rounded-2xl">
              <img src={[flat, house, newbuild][i]} alt={title} loading="lazy" width={1024} height={768} className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-background via-background/30 to-transparent p-6">
                <h3 className="text-2xl">{title}</h3>
                <p className="text-sm text-muted-foreground">{text}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="about" className="scroll-mt-24 border-y border-border bg-card/40">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-[0.8fr_1.2fr]">
          <img src={agent.url} alt={t.about.kicker} loading="lazy" className="mx-auto aspect-square w-64 rounded-full border-4 border-primary/40 object-cover object-top md:w-80" />
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">{t.about.kicker}</p>
            <h2 className="mt-3 text-4xl md:text-5xl">{t.about.title}</h2>
            <p className="mt-5 text-lg text-muted-foreground">{t.about.text}</p>
            <p className="mt-6 border-l-2 border-primary pl-4 font-display text-2xl italic">{t.about.quote}</p>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-3xl scroll-mt-24 px-4 py-24">
        <div className="rounded-3xl border border-primary/30 bg-card p-6 shadow-glow md:p-10">
          <h2 className="text-4xl">{t.form.title}</h2>
          <p className="mt-2 mb-6 text-muted-foreground">{t.form.text}</p>
          <LeadForm kind="lead" />
        </div>
      </section>
    </>
  );
}
