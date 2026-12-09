import { motion } from "framer-motion";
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

const FeaturedWork = () => (
  <section id="referenzen" className="section-spacing" aria-labelledby="referenzen-heading">
    <div className="container-strict">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 md:mb-14">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Live veröffentlicht
          </p>
          <h2 id="referenzen-heading" className="font-display font-black text-3xl sm:text-4xl break-words md:text-5xl uppercase tracking-tight">
            Referenzprojekte
          </h2>
        </div>
        <p className="text-sm text-muted-foreground max-w-sm">
          Für Recruiter & Entscheider: echte Kundenprojekte, die heute produktiv laufen – zum direkten Anschauen.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-stretch">
        {featured.map((p, i) => {
          const accentText = p.accent === "commercial" ? "text-accent-commercial" : "text-accent-impact";
          const accentBorder = p.accent === "commercial" ? "border-accent-commercial" : "border-accent-impact";
          return (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group min-w-0 flex flex-col border border-subtle border-t-4 ${accentBorder} bg-secondary/20 overflow-hidden hover:shadow-lg transition-shadow duration-500`}
              aria-label={`Referenzprojekt: ${p.title}`}
            >
              <div className="relative">
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="block aspect-[16/10] overflow-hidden bg-secondary/40 p-3 sm:p-4" aria-label={`${p.title} live ansehen (öffnet in neuem Tab)`}>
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
              <div className="min-w-0 flex flex-col flex-1 p-5 sm:p-6 md:p-8 space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase tracking-[0.25em]">
                  <span className={`inline-flex items-center gap-1 ${accentText}`}>
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" /> Live
                  </span>
                  <span className="text-muted-foreground">· {p.client}</span>
                </div>
                <h3 className="font-display font-black text-2xl md:text-3xl uppercase [overflow-wrap:anywhere] hyphens-auto" lang="de">{p.title}</h3>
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
                <div className="pt-2 mt-auto">
                  <Button asChild variant="hero" size="sm" className="h-auto min-h-11 max-w-full py-3 whitespace-normal [overflow-wrap:anywhere]">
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

export default FeaturedWork;
