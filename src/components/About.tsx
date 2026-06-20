import { motion } from "framer-motion";
import { Sprout, ShieldCheck, Timer, Users } from "lucide-react";

const stats = [
  { icon: Sprout, k: "10k+", v: "Acres sprayed" },
  { icon: Users, k: "1,200+", v: "Farmers served" },
  { icon: Timer, k: "7 min", v: "Per acre avg." },
  { icon: ShieldCheck, k: "DGCA", v: "Certified pilots" },
];

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ x: -30, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center rounded-full bg-primary-soft px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary">
            About Vayal Vimani
          </span>
          <h2 className="mt-4 text-4xl font-extrabold leading-tight text-foreground sm:text-5xl">
            Bringing the sky to your <span className="text-primary">vayal</span>.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            <strong className="text-foreground">Vayal Vimani</strong> — literally "field aircraft" —
            is a farmer-first drone service helping growers spray better, save more, and grow with
            confidence. We pair certified pilots with modern agricultural drones to deliver precise,
            safe, and affordable crop care, right to your doorstep.
          </p>
          <p className="mt-4 text-base text-muted-foreground">
            From paddy and sugarcane to cotton and pulses, we tailor every flight to your crop, your
            field, and the weather — so every drop counts.
          </p>
        </motion.div>

        <motion.div
          initial={{ x: 30, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 gap-4"
        >
          {stats.map(({ icon: Icon, k, v }) => (
            <div
              key={v}
              className="rounded-3xl border border-border bg-card p-6 shadow-card transition hover:-translate-y-1 hover:shadow-glow"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary-soft text-primary">
                <Icon className="h-6 w-6" />
              </span>
              <div className="mt-4 text-3xl font-extrabold text-foreground">{k}</div>
              <div className="text-sm text-muted-foreground">{v}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
