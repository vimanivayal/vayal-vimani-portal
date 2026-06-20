import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import hero1 from "@/assets/hero-drone-1.jpg";
import hero2 from "@/assets/hero-drone-2.jpg";
import hero3 from "@/assets/hero-drone-3.jpg";
import { useLanguage } from "../lib/i18n";

export function HeroSlider({ onBook }: { onBook: () => void }) {
  const [i, setI] = useState(0);
  const { t } = useLanguage();

  const slides = [
    {
      img: hero1,
      eyebrow: t("hero_eyebrow_1"),
      title: t("hero_title_1"),
      sub: t("hero_sub_1"),
    },
    {
      img: hero2,
      eyebrow: t("hero_eyebrow_2"),
      title: t("hero_title_2"),
      sub: t("hero_sub_2"),
    },
    {
      img: hero3,
      eyebrow: t("hero_eyebrow_3"),
      title: t("hero_title_3"),
      sub: t("hero_sub_3"),
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => setI((x) => (x + 1) % slides.length), 6000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const go = (d: number) => setI((x) => (x + d + slides.length) % slides.length);
  const s = slides[i];

  return (
    <section id="home" className="relative isolate min-h-[100svh] overflow-hidden">
      <AnimatePresence mode="sync">
        <motion.img
          key={i}
          src={s.img}
          alt=""
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/40 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-4 pb-20 pt-32 sm:px-6 sm:pb-28 lg:px-8 lg:pb-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl text-white"
          >
            <span className="inline-flex items-center rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest backdrop-blur">
              {s.eyebrow}
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-7xl">
              {s.title}
            </h1>
            <p className="mt-5 max-w-xl text-base text-white/85 sm:text-lg">{s.sub}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#services"
                className="btn-accent inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold sm:text-base"
              >
                {t("hero_btn_services")} <ArrowRight className="h-4 w-4" />
              </a>
              <button
                onClick={onBook}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20 sm:text-base"
              >
                {t("hero_btn_book")}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex items-center gap-4">
          <button
            onClick={() => go(-1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
            aria-label="Previous"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {slides.map((_, k) => (
              <button
                key={k}
                onClick={() => setI(k)}
                aria-label={`Slide ${k + 1}`}
                className={`h-1.5 rounded-full transition-all ${k === i ? "w-10 bg-accent" : "w-5 bg-white/40"}`}
              />
            ))}
          </div>
          <button
            onClick={() => go(1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
            aria-label="Next"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
