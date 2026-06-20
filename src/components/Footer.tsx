import { Leaf, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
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
            Farmer-first drone spraying. Modern technology, traditional care — for every field,
            every season.
          </p>
        </div>
        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-widest text-accent">
            Quick Links
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href="#about" className="hover:text-accent">
                About
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-accent">
                Services
              </a>
            </li>
            <li>
              <a href="#weather" className="hover:text-accent">
                Weather
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-widest text-accent">
            Contact
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4" /> +91 86676 76987
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4" /> vimanivayal@gmail.com
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4" /> Tamil Nadu, India
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15 py-4 text-center text-xs text-primary-foreground/70">
        © {new Date().getFullYear()} Vayal Vimani. All rights reserved.
      </div>
    </footer>
  );
}
