import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export function WeatherCard() {
  return (
    <section id="weather" className="relative mx-auto -mt-24 max-w-5xl px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-card relative z-20 overflow-hidden rounded-3xl p-6 sm:p-8"
      >
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 sm:flex sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Field Weather
            </p>
            <h2 className="mt-1 truncate text-2xl font-extrabold text-foreground sm:text-3xl">
              Live conditions
            </h2>
          </div>
        </div>

        <div className="mt-6 min-h-[120px]">
          <div className="flex justify-center">
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 rounded-3xl bg-primary/10 px-10 py-6">
              <img
                src={`https://openweathermap.org/img/wn/01d@4x.png`}
                alt=""
                width={96}
                height={96}
                className="h-24 w-24 drop-shadow-md"
              />
              <div className="text-center sm:text-left">
                <div className="text-6xl font-extrabold text-primary">31°C</div>
                <div className="text-lg capitalize text-muted-foreground mt-1">clear sky</div>
              </div>
            </div>
          </div>
          <div className="mt-5 flex items-start gap-2 rounded-2xl border border-accent/40 bg-accent/10 p-3 text-xs text-foreground/80">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>Conditions look suitable for drone spraying today.</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
