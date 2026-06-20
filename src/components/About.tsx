import { motion } from "framer-motion";
import { Droplets, Leaf, Timer, ShieldCheck } from "lucide-react";
import { useLanguage } from "../lib/i18n";

export function About() {
  const { language, t } = useLanguage();

  const stats = [
    { icon: Droplets, k: t("stat_water_saved_k"), v: t("stat_water_saved_v") },
    { icon: Leaf, k: t("stat_pesticide_cut_k"), v: t("stat_pesticide_cut_v") },
    { icon: Timer, k: t("stat_avg_time_k"), v: t("stat_avg_time_v") },
    { icon: ShieldCheck, k: t("stat_pilots_k"), v: t("stat_pilots_v") },
  ];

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
            {t("about_badge")}
          </span>
          <h2 className="mt-4 text-4xl font-extrabold leading-tight text-foreground sm:text-5xl">
            {language === "en" ? (
              <>
                Bringing the sky to your <span className="text-primary">vayal</span>.
              </>
            ) : (
              <>
                உங்கள் <span className="text-primary">வயலுக்கு</span> வானத்தைக் கொண்டு வருகிறோம்.
              </>
            )}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            {language === "en" ? (
              <>
                <strong className="text-foreground">Vayal Vimani</strong> — literally "field aircraft" —
                is a farmer-first drone service helping growers spray better, save more, and grow with
                confidence. We pair certified pilots with modern agricultural drones to deliver precise,
                safe, and affordable crop care, right to your doorstep.
              </>
            ) : (
              <>
                <strong className="text-foreground">வயல் விமானி</strong> — அதாவது 'வயலில் பறக்கும் விமானம்' —
                விவசாயிகளுக்கு முன்னுரிமை அளிக்கும் ஒரு ட்ரோன் சேவையாகும். இது விவசாயிகள் சிறப்பாக தெளிக்கவும், அதிகமாக சேமிக்கவும், நம்பிக்கையுடன் வளரவும் உதவுகிறது. நாங்கள் சான்றளிக்கப்பட்ட பைலட்டுகளையும் நவீன விவசாய ட்ரோன்களையும் இணைத்து உங்கள் வீட்டு வாசலிலேயே துல்லியமான, பாதுகாப்பான மற்றும் மலிவான பயிர் பராமரிப்பை வழங்குகிறோம்.
              </>
            )}
          </p>
          <p className="mt-4 text-base text-muted-foreground">
            {t("about_desc_2")}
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
