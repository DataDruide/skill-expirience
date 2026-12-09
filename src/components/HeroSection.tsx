import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useEffect, useState, useRef } from "react";
import { ChevronDown } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.png";
import Magnetic from "@/components/ui/magnetic";
import LottieMicro from "@/components/ui/lottie-micro";
import RevealText from "@/components/ui/reveal-text";


const CountUp = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let frame: number;
    const duration = 2000;
    const start = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [target]);
  return <>{count}{suffix}</>;
};

const HeroSection = () => {
  const [time, setTime] = useState(new Date());
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  const portraitY = useTransform(smooth, [0, 1], [0, reduce ? 0 : -70]);
  const portraitScale = useTransform(smooth, [0, 1], [1, reduce ? 1 : 1.05]);
  const copyY = useTransform(smooth, [0, 1], [0, reduce ? 0 : 50]);
  const copyOpacity = useTransform(smooth, [0, 0.85], [1, reduce ? 1 : 0.25]);
  const orbAY = useTransform(smooth, [0, 1], [0, reduce ? 0 : 160]);
  const orbBY = useTransform(smooth, [0, 1], [0, reduce ? 0 : -140]);
  const gridY = useTransform(smooth, [0, 1], [0, reduce ? 0 : 90]);

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      className="flex flex-col justify-center pt-20 pb-10 md:pt-24 md:pb-12 relative overflow-hidden"
      aria-label="Hero"
    >

      {/* Architectural grid background */}
      <motion.div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
          y: gridY,
        }}
        aria-hidden="true"
      />

      {/* Ambient orbs */}
      <motion.div style={{ y: orbAY }} className="absolute top-1/4 -left-32 pointer-events-none" aria-hidden="true">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 14, ease: "easeInOut" }}
          className="w-[28rem] h-[28rem] bg-primary/10 rounded-full blur-[140px]"
        />
      </motion.div>
      <motion.div style={{ y: orbBY }} className="absolute bottom-1/4 -right-32 pointer-events-none" aria-hidden="true">
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
          transition={{ repeat: Infinity, duration: 16, ease: "easeInOut" }}
          className="w-[28rem] h-[28rem] bg-accent/10 rounded-full blur-[140px]"
        />
      </motion.div>


      <div className="container-strict w-full relative z-10">
        <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-0 items-center">
          {/* Vertical divider */}
          <div
            className="hidden lg:block absolute top-0 bottom-0 left-[58.333%] w-px bg-subtle/60"
            aria-hidden="true"
          />

          {/* Left: Copy (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-0 order-2 md:order-1 md:col-span-7 lg:pr-12"
          >
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-[11px] font-mono uppercase tracking-[0.4em] text-muted-foreground mb-8"
            >
              Marcel Zimmermann / Portfolio 2024—2026
            </motion.p>

             <h1 className="font-display font-black uppercase leading-[1] mb-6 text-[2.25rem] sm:text-6xl md:text-[2.75rem] lg:text-6xl xl:text-7xl">
              <RevealText as="span" className="block" delay={0.05}>
                FULLSTACK
              </RevealText>
              <RevealText as="span" className="block text-accent-commercial" delay={0.25}>
                DEVELOPER
              </RevealText>
            </h1>

            <div className="space-y-5 mb-9 max-w-xl">
              <h2 className="font-display font-bold text-xl md:text-2xl text-foreground">
                <RevealText delay={0.4}>Mobile · Web · Von der Idee bis Production</RevealText>
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground max-w-lg">
                Fullstack Developer mit Erfahrung in React, Flutter, Swift & Node.js.
                Ich entwickle plattformübergreifende Apps und Web-Lösungen – von
                BLE-Integration und CarPlay bis hin zu kompletten SaaS-Plattformen.
                Mit Erebos Network & Browser erweitere ich meine Arbeit um Python,
                Privacy-Netzwerke und die Integration eines Firefox-basierten Browsers.
                Ehemaliger Flutter-Dozent mit Leidenschaft für sauberen Code und echten Impact.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="flex flex-wrap gap-3"
            >
              <Magnetic strength={0.3}>
                <span className="relative inline-flex">
                  <LottieMicro variant="scan" className="pointer-events-none absolute inset-x-0 -bottom-1 h-3 block opacity-70" />
                <Button variant="hero" size="lg" onClick={() => scrollTo("projekte")}>
                  Projekte erkunden
                </Button>
                </span>
              </Magnetic>
              <Magnetic strength={0.3}>
                <Button variant="heroOutline" size="lg" onClick={() => scrollTo("kontakt")}>
                  Anfrage senden
                </Button>
              </Magnetic>
            </motion.div>
          </motion.div>

          {/* Right: Portrait (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-0 order-1 md:order-2 md:col-span-5 flex justify-center"
          >
            <motion.div style={{ y: portraitY, scale: portraitScale }} className="w-full max-w-[15rem] sm:max-w-xs lg:max-w-sm">
              <div className="relative group w-full">
                {/* Ambient glow */}
                <div
                  className="absolute -inset-8 bg-gradient-to-br from-primary/20 via-transparent to-accent/20 blur-3xl opacity-40 group-hover:opacity-70 transition-opacity duration-700"
                  aria-hidden="true"
                />

                {/* Portrait frame */}
                <div className="relative aspect-[4/5] w-full border border-subtle bg-secondary overflow-hidden group-hover:border-primary/30 transition-colors duration-500">
                  <img
                    src={profilePhoto}
                    alt="Marcel Zimmermann – Fullstack Developer"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-[1.03]"
                    width={600}
                    height={750}
                  />
                  <div
                    className="absolute inset-0 bg-accent-commercial/5 mix-blend-overlay pointer-events-none"
                    aria-hidden="true"
                  />
                </div>

                {/* Decorative L-shape */}
                <div
                  className="hidden sm:block absolute -bottom-6 -right-6 w-24 h-24 md:w-32 md:h-32 border-b-2 border-r-2 border-accent-commercial/30 pointer-events-none"
                  aria-hidden="true"
                />

                {/* Floating stat: Projekte (ab sm, damit auf Mobile nichts verdeckt wird) */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="hidden sm:block absolute -right-6 lg:-right-10 top-8 bg-background border-2 border-subtle px-5 py-4 min-w-[140px] shadow-[10px_10px_0_0_hsl(var(--foreground)/0.08)] group-hover:shadow-[14px_14px_0_0_hsl(var(--foreground)/0.12)] group-hover:-translate-y-1 transition-all duration-500"
                >
                  <p className="text-4xl font-display font-black text-accent-commercial leading-none">
                    <CountUp target={12} suffix="+" />
                  </p>
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground mt-1">
                    Projekte
                  </p>
                </motion.div>

                {/* Floating stat: Jahre */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1, duration: 0.5 }}
                  className="hidden sm:block absolute -left-6 lg:-left-10 bottom-16 sm:bottom-20 bg-background border-2 border-subtle px-5 py-4 min-w-[140px] shadow-[10px_10px_0_0_hsl(var(--foreground)/0.08)] group-hover:shadow-[14px_14px_0_0_hsl(var(--foreground)/0.12)] group-hover:translate-y-1 transition-all duration-500"
                >
                  <p className="text-4xl font-display font-black text-accent-impact leading-none">
                    <CountUp target={3} suffix="+" />
                  </p>
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground mt-1">
                    Jahre Dev
                  </p>
                </motion.div>
              </div>

              {/* Mobile-Stats: unterhalb des Portraits statt darüber */}
              <div className="grid grid-cols-2 gap-3 mt-5 sm:hidden">
                <div className="border border-subtle bg-background px-4 py-3">
                  <p className="text-3xl font-display font-black text-accent-commercial leading-none">
                    <CountUp target={12} suffix="+" />
                  </p>
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground mt-1">
                    Projekte
                  </p>
                </div>
                <div className="border border-subtle bg-background px-4 py-3">
                  <p className="text-3xl font-display font-black text-accent-impact leading-none">
                    <CountUp target={3} suffix="+" />
                  </p>
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground mt-1">
                    Jahre Dev
                  </p>
                </div>
              </div>
            </motion.div>


          </motion.div>
        </div>

        {/* Status footer row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="mt-12 md:mt-16 pt-6 border-t border-subtle flex flex-wrap items-center justify-between gap-6"
        >
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
            <span className="text-foreground">{time.toLocaleTimeString("de-DE")}</span>
            <span className="opacity-30">/</span>
            <span>
              Status: <span className="text-accent-impact">Verfügbar</span>
            </span>
            <div className="flex items-center gap-2">
              <span
                className="w-1.5 h-1.5 rounded-full bg-accent-impact shadow-[0_0_8px_hsl(var(--accent-impact)/0.6)] animate-pulse"
                aria-hidden="true"
              />
              <span className="text-accent-impact">Live</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-5 mr-20">
            <span
              className="text-[10px] font-mono font-bold uppercase tracking-[0.4em] text-muted-foreground/40"
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              Scroll
            </span>
            <button
              onClick={() => scrollTo("ueber")}
              aria-label="Nach unten scrollen"
              className="w-11 h-11 rounded-full border border-subtle flex items-center justify-center group/scroll hover:border-accent-commercial transition-colors"
            >
              <ChevronDown className="w-4 h-4 text-muted-foreground group-hover/scroll:text-accent-commercial group-hover/scroll:translate-y-0.5 transition-all" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
