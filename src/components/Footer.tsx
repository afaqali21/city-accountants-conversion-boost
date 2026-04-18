import { Link } from "react-router-dom";
import { Phone, MapPin, Clock, Accessibility } from "lucide-react";
import { Logo } from "./Logo";
import { SITE } from "@/lib/site";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground mt-16">
      <div className="container py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="bg-background rounded-xl p-3 inline-block mb-4">
            <Logo />
          </div>
          <p className="text-sm text-primary-foreground/75 leading-relaxed max-w-xs">
            Friendly, professional accountancy support in Birmingham — tax advice, payroll,
            HMRC representation and company administration.
          </p>
        </div>

        <div>
          <h3 className="font-heading font-bold text-base mb-4">Explore</h3>
          <ul className="space-y-2 text-sm">
            {[
              ["/", "Home"],
              ["/services", "Services"],
              ["/about", "About"],
              ["/faqs", "FAQs"],
              ["/reviews", "Reviews"],
              ["/contact", "Contact"],
              ["/privacy", "Privacy"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="text-primary-foreground/75 hover:text-accent transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading font-bold text-base mb-4">Contact</h3>
          <ul className="space-y-3 text-sm text-primary-foreground/85">
            <li className="flex items-start gap-2">
              <Phone className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
              <a href={SITE.phoneHref} className="hover:text-accent">{SITE.phone}</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
              <span>{SITE.address}</span>
            </li>
            <li className="flex items-start gap-2">
              <Accessibility className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
              <span>{SITE.accessibility}</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading font-bold text-base mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4 text-accent" /> Hours
          </h3>
          <ul className="space-y-1.5 text-sm text-primary-foreground/85">
            {SITE.hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4">
                <span>{h.day}</span>
                <span className="text-primary-foreground/70">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="container py-5 text-xs text-primary-foreground/60 flex flex-col sm:flex-row justify-between gap-2">
          <p>© {new Date().getFullYear()} City Accountants. All rights reserved.</p>
          <p>Chartered Accountants · Birmingham, UK</p>
        </div>
      </div>
    </footer>
  );
};
