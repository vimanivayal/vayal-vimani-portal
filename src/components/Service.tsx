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

const benefits = [
  {
    icon: Droplets,
    t: "90% less water",
    d: "Ultra-low-volume spraying uses a fraction of the water of manual methods.",
  },
  {
    icon: Gauge,
    t: "Uniform coverage",
    d: "GPS-guided flight paths ensure every leaf gets an even, measured dose.",
  },
  {
    icon: Clock,
    t: "10× faster",
    d: "Cover 1 acre in 7 minutes — perfect for time-critical pest windows.",
  },
  {
    icon: ShieldCheck,
    t: "Safer for you",
    d: "No farmer exposure to chemicals. No walking through wet crops.",
  },
  {
    icon: Leaf,
    t: "Better yields",
    d: "Precision dosing protects beneficial insects and improves crop health.",
  },
  {
    icon: IndianRupee,
    t: "Lower costs",
    d: "Save on labour, water, and chemicals — pay only per acre flown.",
  },
];

export function Service({ onBook }: { onBook: () => void }) {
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
            <Sparkles className="h-3.5 w-3.5" /> Our Service
          </span>
          <h2 className="mt-4 text-4xl font-extrabold text-foreground sm:text-5xl">
            Precision Crop Spraying
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Drone-delivered pesticides, fungicides, and nutrient sprays — calibrated to your crop
            and timed to the weather.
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
                From ₹400 / acre
              </div>
              <div className="mt-1 text-xl font-extrabold">10L tank · 1 acre in ~7 mins</div>
            </div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map(({ icon: Icon, t, d }, i) => (
              <motion.div
                key={t}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="rounded-2xl border border-border bg-card p-5 shadow-card transition hover:-translate-y-1 hover:shadow-glow"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 font-display text-base font-bold text-foreground">{t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 rounded-3xl border border-border bg-card p-8 text-center shadow-card sm:flex-row sm:justify-between sm:text-left">
          <div>
            <h3 className="font-display text-2xl font-extrabold text-foreground">
              Ready to spray your field?
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Book a slot in 60 seconds. We confirm by call within the hour.
            </p>
          </div>
          <button
            onClick={onBook}
            className="btn-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold"
          >
            Book Now <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
