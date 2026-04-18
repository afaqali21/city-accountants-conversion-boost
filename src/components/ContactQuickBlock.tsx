import { Phone, MapPin, Clock, Accessibility } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { SITE } from "@/lib/site";

export const ContactQuickBlock = () => {
  return (
    <section className="container py-16 sm:py-24">
      <div className="bg-gradient-primary rounded-3xl p-8 sm:p-12 text-primary-foreground relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-accent/20 blur-3xl" aria-hidden="true" />
        <div className="relative grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">Get in touch</p>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl mb-4 text-balance">
              Ready to talk? Your free consultation is one call away.
            </h2>
            <p className="text-primary-foreground/80 mb-6 max-w-md">
              Speak directly with a friendly member of our team. We will listen to your needs and explain how we can help.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild variant="accent" size="lg">
                <a href={SITE.phoneHref}>
                  <Phone className="w-4 h-4" /> Call {SITE.phone}
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-transparent border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <Link to="/contact">Visit our office</Link>
              </Button>
            </div>
          </div>

          <ul className="space-y-4 md:border-l md:border-primary-foreground/20 md:pl-10">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold">Address</p>
                <p className="text-primary-foreground/80 text-sm">{SITE.address}</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold">Office hours</p>
                <p className="text-primary-foreground/80 text-sm">Mon–Fri, 10 AM–5 PM · Sat & Sun closed</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Accessibility className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold">Accessibility</p>
                <p className="text-primary-foreground/80 text-sm">{SITE.accessibility}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};
