import { Leaf, Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useLanguage } from "../lib/i18n";
export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-accent text-accent-foreground">
              <Leaf className="h-5 w-5" />
            </span>
            <span className="font-display text-xl font-extrabold">Vayal Vimani</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-primary-foreground/80">
            {t("footer_desc")}
          </p>
        </div>
        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-widest text-accent">
            {t("footer_links")}
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href="/#about" className="hover:text-accent">
                {t("nav_about")}
              </a>
            </li>
            <li>
              <a href="/#services" className="hover:text-accent">
                {t("nav_services")}
              </a>
            </li>
            <li>
              <Link to="/terms-and-conditions" className="hover:text-accent">
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link to="/privacy-policy" className="hover:text-accent">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/refund-policy" className="hover:text-accent">
                Refund Policy
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-widest text-accent">
            {t("footer_contact")}
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <a href="tel:+918667676987" className="hover:text-accent">
                +91 86676 76987
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4 text-[#25D366]" />
              <a
                href="https://wa.me/918667676987"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                WhatsApp Chat
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <a href="mailto:vimanivayal@gmail.com" className="hover:text-accent">
                vimanivayal@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4" /> Tamil Nadu, India
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15 py-4 text-center text-xs text-primary-foreground/70">
        © {new Date().getFullYear()} {t("footer_rights")}
      </div>
    </footer>
  );
}
