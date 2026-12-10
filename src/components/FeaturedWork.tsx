import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import useraidImg from "@/assets/useraid-screenshot.png";
import punzenImg from "@/assets/punzenverzeichnis-screenshot.png";
import ScreenshotViewer from "@/components/ScreenshotViewer";

const featured = [
  {
    title: "User-Aid",
    client: "User-Aid UG · Kundenprojekt",
    role: "Frontend-Entwicklung der gesamten Unternehmenswebsite",
    summary:
      "Website für digitale Barrierefreiheit (BFSG, BITV 2.0, WCAG 2.2 AA): Audit-Einstieg, Produktseiten und Beratungs-Funnel – termingerecht und budgetkonform geliefert.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Barrierefreiheit"],
    url: "https://www.user-aid.com",
    label: "user-aid.com",
    image: useraidImg,
    quote: "Wir können ihn uneingeschränkt empfehlen.",
    quoteAuthor: "Robin Yildirim, Geschäftsführer",
    accent: "impact" as const,
  },
  {
    title: "Zentrales Punzenverzeichnis",
    client: "Kundenprojekt · Gold- & Silberschmiede",
    role: "Konzeption & Fullstack-Entwicklung der SaaS-Plattform",
    summary:
      "Bundesweites Verzeichnis für Edelmetall-Punzen mit Anmeldung, Rollen, Admin-Dashboard, Bild-Upload, Recherche und Datenexport – fertiggestellt und live im Einsatz.",
    stack: ["React", "TypeScript", "Supabase", "PostgreSQL"],
    url: "https://www.zentralespunzenverzeichnis.de/login",
    label: "zentralespunzenverzeichnis.de",
    image: punzenImg,
    accent: "commercial" as const,
  },
];

const FeaturedWork = () => {
  const reducedMotion = useReducedMotion();
  return (
  <section id="referenzen" className="section-spacing" aria-labelledby="referenzen-heading">
    <div className="container-strict">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-6">
        <div>
          <p className="text-xs font-mono uppercase text-muted-foreground mb-2">
            Live veröffentlicht
          </p>
          <h2 id="referenzen-heading" className="font-display font-semibold text-2xl sm:text-3xl break-words">
            Referenzprojekte
          </h2>
        </div>
        <p className="text-sm text-muted-foreground max-w-sm">
          Für Recruiter & Entscheider: echte Kundenprojekte, die heute produktiv laufen – zum direkten Anschauen.
        </p>
      </div>

      <div className="border-t border-border">
        {featured.map((p, i) => {
          const accentText = p.accent === "commercial" ? "text-accent-commercial" : "text-accent-impact";
          const accentBorder = p.accent === "commercial" ? "border-accent-commercial" : "border-accent-impact";
          return (
            <motion.article
              key={p.title}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: reducedMotion ? 0 : 0.3, delay: i * 0.05 }}
              className="min-w-0 grid grid-cols-[104px_minmax(0,1fr)] sm:grid-cols-[200px_minmax(0,1fr)] lg:grid-cols-[240px_minmax(0,1fr)] gap-x-4 sm:gap-x-6 gap-y-3 py-6 border-b border-border items-start"
              aria-label={`Referenzprojekt: ${p.title}`}
            >
              <div className="relative sm:row-span-2">
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="block aspect-[16/10] overflow-hidden bg-secondary/30 p-1 sm:p-2 border border-border" aria-label={`${p.title} live ansehen (öffnet in neuem Tab)`}>
                <img
                  src={p.image}
                  alt={`Screenshot ${p.title}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </a>
              <ScreenshotViewer src={p.image} caption={`Screenshot ${p.title}`} />
              </div>
              <div className="min-w-0 space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase">
                  <span className={`inline-flex items-center gap-1 ${accentText}`}>
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" /> Live
                  </span>
                  <span className="text-muted-foreground">· {p.client}</span>
                </div>
                <h3 className="font-display font-semibold text-lg sm:text-xl [overflow-wrap:anywhere] hyphens-auto" lang="de">{p.title}</h3>
              </div>
              <div className="col-span-2 sm:col-span-1 sm:col-start-2 min-w-0 space-y-3">
                <p className={`text-sm font-mono ${accentText}`}>Meine Rolle: {p.role}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.summary}</p>
                <div className="flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="border border-subtle px-2 py-0.5 text-xs font-mono">{s}</span>
                  ))}
                </div>
                {p.quote && (
                  <blockquote className={`border-l-2 ${accentBorder} pl-3 text-sm italic text-foreground/80`}>
                    „{p.quote}" <span className="not-italic text-xs font-mono text-muted-foreground">– {p.quoteAuthor}</span>
                  </blockquote>
                )}
                <div>
                  <Button asChild variant="link" size="sm" className="h-auto min-h-11 max-w-full px-0 whitespace-normal text-foreground [overflow-wrap:anywhere]">
                    <a href={p.url} target="_blank" rel="noopener noreferrer">
                      {p.label} <ArrowUpRight className="ml-1 h-4 w-4" aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  </section>
);
};

export default FeaturedWork;
