import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import logoImg from "../assets/logo.png";
import { useLanguage, type Language } from "../lib/i18n";

export function Navbar({ onBook }: { onBook: () => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    h();
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const links = [
    { href: "/#home", label: t("nav_home") },
    { href: "/#about", label: t("nav_about") },
    { href: "/#services", label: t("nav_services") },
  ];

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-x-0 top-0 z-50 glass-card border-b transition-all"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
        <a href="/#home" className="flex items-center">
          <img
            src={logoImg}
            alt="Vayal Vimani logo"
            className="h-14 w-auto"
            width={56}
            height={56}
          />
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-foreground/80 transition hover:bg-primary-soft hover:text-primary"
            >
              {l.label}
            </a>
          ))}
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as Language)}
            className="ml-2 rounded-full border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground hover:bg-muted focus:outline-none cursor-pointer"
          >
            <option value="en">English</option>
            <option value="ta">தமிழ்</option>
          </select>
          <button
            onClick={onBook}
            className="btn-primary ml-2 rounded-full px-5 py-2.5 text-sm font-semibold"
          >
            {t("nav_book_now")}
          </button>
        </div>

        <button
          onClick={() => setOpen((s) => !s)}
          className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-background md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-border bg-background md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium hover:bg-primary-soft hover:text-primary"
                >
                  {l.label}
                </a>
              ))}
              
              <div className="flex items-center justify-between border-t border-border/50 px-4 py-3">
                <span className="text-xs font-semibold uppercase text-muted-foreground">Language / மொழி</span>
                <select
                  value={language}
                  onChange={(e) => {
                    setLanguage(e.target.value as Language);
                    setOpen(false);
                  }}
                  className="rounded-full border border-border bg-background px-3 py-1 text-sm font-medium text-foreground focus:outline-none"
                >
                  <option value="en">English</option>
                  <option value="ta">தமிழ்</option>
                </select>
              </div>

              <button
                onClick={() => {
                  setOpen(false);
                  onBook();
                }}
                className="btn-primary mt-2 rounded-full px-5 py-3 text-sm font-semibold"
              >
                {t("nav_book_now")}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
