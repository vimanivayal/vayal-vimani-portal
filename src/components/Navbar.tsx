import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import logoImg from "../assets/logo.png";
import { useLanguage, type Language } from "../lib/i18n";

export function Navbar({
  onBook,
  onVendor,
}: {
  onBook: () => void;
  onVendor: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    h();
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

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
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-all duration-300 ${
        scrolled
          ? "border-border/80 bg-background/95 shadow-[0_8px_30px_-20px_rgba(25,58,39,0.55)]"
          : "border-white/50 bg-background/80"
      }`}
    >
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="/#home" className="flex shrink-0 items-center" aria-label="Vayal Vimani home">
          <img
            src={logoImg}
            alt="Vayal Vimani logo"
            className="h-12 w-auto"
            width={72}
            height={48}
          />
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-primary-soft hover:text-primary lg:px-4"
            >
              {l.label}
            </a>
          ))}
          <label className="relative ml-2">
            <span className="sr-only">Language</span>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="cursor-pointer rounded-full border border-border bg-background px-3 py-2 text-sm font-medium text-foreground hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
            >
              <option value="en">English</option>
              <option value="ta">தமிழ்</option>
            </select>
          </label>
          <button
            onClick={onVendor}
            className="ml-2 rounded-full border border-primary/70 px-4 py-2.5 text-sm font-semibold text-primary transition hover:border-primary hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
          >
            {t("nav_vendor")}
          </button>
          <button
            onClick={onBook}
            className="btn-primary ml-2 inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold"
          >
            {t("nav_book_now")}
          </button>
        </div>

        <button
          onClick={() => setOpen((s) => !s)}
          className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-background text-foreground shadow-sm md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-border/70 bg-background/98 md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3 sm:px-6">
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
                  onVendor();
                }}
                className="mt-1 rounded-full border border-primary/70 px-5 py-3 text-sm font-semibold text-primary"
              >
                {t("nav_vendor")}
              </button>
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
