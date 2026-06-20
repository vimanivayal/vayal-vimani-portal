import { motion } from "framer-motion";
import {
  Droplets,
  Gauge,
  Leaf,
  Clock,
  ShieldCheck,
  IndianRupee,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import hero from "@/assets/hero-drone-1.jpg";
import { useLanguage } from "../lib/i18n";

export function Service({ onBook }: { onBook: () => void }) {
  const { t } = useLanguage();

  const benefits = [
    {
      icon: Droplets,
      t: t("benefit_water_title"),
      d: t("benefit_water_desc"),
    },
    {
      icon: Gauge,
      t: t("benefit_coverage_title"),
      d: t("benefit_coverage_desc"),
    },
    {
      icon: Clock,
      t: t("benefit_speed_title"),
      d: t("benefit_speed_desc"),
    },
    {
      icon: ShieldCheck,
      t: t("benefit_safety_title"),
      d: t("benefit_safety_desc"),
    },
    {
      icon: Leaf,
      t: t("benefit_yield_title"),
      d: t("benefit_yield_desc"),
    },
    {
      icon: IndianRupee,
      t: t("benefit_cost_title"),
      d: t("benefit_cost_desc"),
    },
  ];

  return (
    <section
      id="services"
      className="relative bg-gradient-to-b from-background to-primary-soft/40 py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-accent/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-foreground">
            <Sparkles className="h-3.5 w-3.5" /> {t("service_badge")}
          </span>
          <h2 className="mt-4 text-4xl font-extrabold text-foreground sm:text-5xl">
            {t("service_title")}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            {t("service_desc")}
          </p>
        </motion.div>

        <div className="mt-14 grid items-stretch gap-8 lg:grid-cols-[1.1fr_1fr]">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl border border-border shadow-card"
          >
            <img
              src={hero}
              alt="Drone spraying"
              className="h-full max-h-[520px] w-full object-cover"
              loading="lazy"
              width={1920}
              height={1080}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
              <div className="text-xs font-semibold uppercase tracking-widest text-accent">
                {t("service_price")}
              </div>
              <div className="mt-1 text-xl font-extrabold">{t("service_specs")}</div>
            </div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map(({ icon: Icon, t: title, d }, i) => (
              <motion.div
                key={title}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="rounded-2xl border border-border bg-card p-5 shadow-card transition hover:-translate-y-1 hover:shadow-glow"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 font-display text-base font-bold text-foreground">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 rounded-3xl border border-border bg-card p-8 text-center shadow-card sm:flex-row sm:justify-between sm:text-left">
          <div>
            <h3 className="font-display text-2xl font-extrabold text-foreground">
              {t("cta_title")}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("cta_desc")}
            </p>
          </div>
          <button
            onClick={onBook}
            className="btn-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold"
          >
            {t("nav_book_now")} <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
