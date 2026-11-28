import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import heroInteriorImg from "@/assets/hero-interior.jpg";
import masterPortraitImg from "@/assets/master-portrait.jpg";
import { PortfolioSection } from "@/components/PortfolioSection";
import { ContactSection } from "@/components/ContactSection";
import {
  ADVANTAGES,
  NAV_LINKS,
  REVIEWS,
  SERVICES,
  SITE_INFO,
  WORK_STEPS,
} from "@/data/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Apdailos darbai — Vidaus apdaila iki rakto Vilniuje | Andrejus" },
      {
        name: "description",
        content:
          "Kokybiški butų, namų ir komercinių patalpų apdailos darbai iki rakto Vilniuje. Glaistymas, dažymas, plytelės, grindys, gipso kartonas. Garantija ir skaidri sąmata.",
      },
      {
        property: "og:title",
        content: "Apdailos darbai — Vidaus apdaila iki rakto Vilniuje | Andrejus",
      },
      {
        property: "og:description",
        content:
          "Profesionali vidaus apdaila iki rakto su garantija. Aiškios kainos, darbų pavyzdžiai ir greitas susisiekimas su meistru.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [prefilledComment, setPrefilledComment] = useState("");

  const scrollToContacts = (serviceTitle: string, comment = "") => {
    setSelectedService(serviceTitle);
    if (comment) setPrefilledComment(comment);
    document.getElementById("contacts")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" className="flex flex-col leading-tight">
            <span className="font-display text-lg font-extrabold tracking-tight text-foreground">
              {SITE_INFO.brand}
            </span>
            <span className="text-xs text-muted-foreground">Meistras {SITE_INFO.masterName}</span>
          </a>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Pagrindinė navigacija">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 sm:flex">
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-primary"
            >
              <Phone className="h-4 w-4 text-primary" />
              {SITE_INFO.phoneDisplay}
            </a>
            <a
              href="#contacts"
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-92"
            >
              Pateikti užklausą
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? "Uždaryti meniu" : "Atidaryti meniu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-border bg-background px-5 py-4 lg:hidden">
            <nav className="flex flex-col gap-3" aria-label="Mobilioji navigacija">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 text-base font-medium text-foreground"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-2.5 border-t border-border pt-3">
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-base font-semibold text-foreground"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  {SITE_INFO.phoneDisplay}
                </a>
                <a
                  href="#contacts"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
                >
                  Pateikti užklausą
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main id="top">
        <section className="relative isolate overflow-hidden">
          <img
            src={heroInteriorImg}
            alt="Šiuolaikinis buto interjeras po apdailos darbų"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div className="hero-scrim absolute inset-0 -z-10" />

          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32 lg:py-36">
            <div className="max-w-3xl text-hero-foreground">
              <p className="text-sm font-semibold uppercase tracking-widest text-hero-foreground/80">
                {SITE_INFO.region} • {SITE_INFO.brand}
              </p>
              <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-6xl">
                Kokybiški apdailos darbai iki rakto su garantija
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-hero-foreground/90 sm:text-lg">
                Mano vardas {SITE_INFO.masterName}. Atlieku butų, namų ir komercinių patalpų vidaus
                apdailą — kruopščiai, pagal technologiją ir su aiškia sąmata prieš pradedant darbus.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <a
                  href="#contacts"
                  className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-92 sm:text-base"
                >
                  Pateikti užklausą
                </a>
                <a
                  href="#portfolio"
                  className="inline-flex items-center justify-center rounded-lg border border-hero-foreground/40 bg-background/15 px-6 py-3.5 text-sm font-semibold text-hero-foreground backdrop-blur-sm transition-colors hover:bg-background/25 sm:text-base"
                >
                  Peržiūrėti darbus
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-card">
          <div className="mx-auto grid max-w-6xl divide-y divide-border px-5 sm:grid-cols-2 sm:divide-y-0 sm:px-8 lg:grid-cols-4 lg:divide-x">
            {ADVANTAGES.map((item) => (
              <div key={item.title} className="py-6 sm:px-4 first:sm:pl-0 last:sm:pr-0 lg:px-6">
                <h2 className="text-base font-bold text-foreground">{item.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Paslaugos</h2>
              <p className="mt-3 text-base text-muted-foreground">
                Spustelėkite reikiamą darbų rūšį, kad ji iškart būtų įrašyta į užklausos formą.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => scrollToContacts(service.title)}
                  className="group flex flex-col justify-between rounded-xl border border-border bg-card p-6 text-left transition-all hover:border-primary/50 hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg font-bold text-foreground group-hover:text-primary">
                        {service.title}
                      </h3>
                      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                  <p className="mt-5 border-t border-border pt-4 text-sm font-semibold text-primary">
                    {service.priceFrom}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Darbo eiga</h2>
              <p className="mt-3 text-base text-muted-foreground">
                Aiškus procesas be streso: iš anksto žinote terminus, biudžetą ir kiekvieno etapo rezultatą.
              </p>
            </div>

            <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WORK_STEPS.map((item) => (
                <li key={item.step} className="border-t-2 border-primary/25 pt-5">
                  <span className="font-display text-sm font-extrabold text-primary">
                    {item.step}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <PortfolioSection />

        <section id="about" className="border-y border-border bg-secondary/50 py-20 md:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
            <div className="overflow-hidden rounded-xl border border-border bg-card lg:col-span-5">
              <img
                src={masterPortraitImg}
                alt={`Apdailos darbų meistras ${SITE_INFO.masterName}`}
                loading="lazy"
                className="aspect-[4/5] h-full w-full object-cover"
              />
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
                Apie meistrą — {SITE_INFO.masterName}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Vidaus apdailos darbais užsiimu daugiau nei {SITE_INFO.experienceYears} metų. Dirbu
                asmeniškai, o didesniuose objektuose — su patikimais partneriais, todėl atsakau už
                kiekvieną sujungimo, kampo ir siūlės milimetrą.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Prieš pradėdamas darbus visada uždengiu langus, duris ir paruoštas dangas, naudoju
                statybinį siurblį ir profesionalius lazerinius įrankius. Padedu parinkti medžiagas
                pagal jūsų biudžetą be nereikalingų išlaidų.
              </p>
              <div className="mt-8 grid gap-4 border-t border-border pt-6 sm:grid-cols-3">
                <div>
                  <p className="font-display text-2xl font-extrabold text-foreground">
                    {SITE_INFO.experienceYears}+ m.
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">patirties apdailoje</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-extrabold text-foreground">100%</p>
                  <p className="mt-1 text-sm text-muted-foreground">švara po darbų</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-extrabold text-foreground">Garantija</p>
                  <p className="mt-1 text-sm text-muted-foreground">visiems atliktiems darbams</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="reviews" className="py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Klientų atsiliepimai</h2>
              <p className="mt-3 text-base text-muted-foreground">
                Dauguma naujų užsakymų ateina pagal rekomendacijas žmonių, kuriems jau atlikome
                remontą.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {REVIEWS.map((review) => (
                <blockquote
                  key={review.id}
                  className="flex flex-col justify-between rounded-xl border border-border bg-card p-6"
                >
                  <p className="text-sm leading-relaxed text-foreground">«{review.text}»</p>
                  <footer className="mt-6 border-t border-border pt-4">
                    <p className="text-sm font-bold text-foreground">{review.author}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{review.location}</p>
                    <p className="mt-1 text-xs font-medium text-primary">{review.workType}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <ContactSection selectedService={selectedService} prefilledComment={prefilledComment} />
      </main>

      <footer className="border-t border-border bg-background py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:px-8">
          <p>
            © {new Date().getFullYear()} {SITE_INFO.brand} — {SITE_INFO.masterName}
          </p>
          <p>{SITE_INFO.region}</p>
        </div>
      </footer>
    </div>
  );
}
