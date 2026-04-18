import { Accessibility, Clock, MapPin, Phone, Heart, ShieldCheck, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PageMeta } from "@/components/PageMeta";
import { ContactQuickBlock } from "@/components/ContactQuickBlock";
import { SITE } from "@/lib/site";
import aboutImg from "@/assets/about-team.jpg";

const values = [
  { icon: Heart, title: "Friendly", text: "An approachable team that takes the time to listen." },
  { icon: ShieldCheck, title: "Honest & professional", text: "Straightforward, ethical advice you can rely on." },
  { icon: MessageCircle, title: "Helpful & informative", text: "Clear explanations and prompt replies to your queries." },
];

const About = () => {
  return (
    <>
      <PageMeta
        title="About | City Accountants — Birmingham"
        description="About City Accountants — a friendly, honest, helpful and professional chartered accountancy practice in Birmingham."
      />

      <section className="bg-gradient-hero text-primary-foreground py-16 sm:py-20">
        <div className="container">
          <p className="text-accent font-bold text-sm uppercase tracking-wider mb-3">About us</p>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-balance max-w-3xl">
            A Birmingham chartered accountancy practice that puts clients first.
          </h1>
        </div>
      </section>

      <section className="container py-16 sm:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <img
            src={aboutImg}
            alt="Friendly accountancy team in an office environment."
            width={1280}
            height={896}
            loading="lazy"
            className="w-full h-auto rounded-2xl shadow-elevated object-cover"
          />
          <div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-primary mb-5 text-balance">
              Friendly, honest, helpful and professional.
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              City Accountants is a chartered accountancy practice based in Birmingham. We support individuals and businesses with tax advice, payroll, HMRC representation and company administration.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our clients tell us what they value most: prompt replies, a friendly approach, and confident handling of the things that often feel like a headache — tax, payroll and dealings with HMRC. That feedback shapes how we work every day.
            </p>

            <ul className="grid sm:grid-cols-3 gap-4 mb-8">
              {values.map((v) => (
                <li key={v.title} className="bg-card border border-border rounded-xl p-5 shadow-card">
                  <v.icon className="w-6 h-6 text-accent mb-3" />
                  <h3 className="font-bold text-primary">{v.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{v.text}</p>
                </li>
              ))}
            </ul>

            <Button asChild variant="accent" size="lg">
              <a href={SITE.phoneHref}>
                <Phone className="w-4 h-4" /> Call {SITE.phone}
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Visit / Access */}
      <section className="bg-secondary/40 py-16">
        <div className="container grid md:grid-cols-3 gap-6">
          <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
            <MapPin className="w-6 h-6 text-accent mb-3" />
            <h3 className="font-heading font-bold text-lg text-primary mb-1">Visit us</h3>
            <p className="text-muted-foreground text-sm">{SITE.address}</p>
            <Link to="/contact" className="text-sm font-semibold text-primary hover:text-accent mt-3 inline-block">View on map →</Link>
          </div>
          <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
            <Clock className="w-6 h-6 text-accent mb-3" />
            <h3 className="font-heading font-bold text-lg text-primary mb-1">Office hours</h3>
            <ul className="text-sm text-muted-foreground space-y-0.5 mt-2">
              {SITE.hours.map((h) => (
                <li key={h.day} className="flex justify-between"><span>{h.day}</span><span>{h.time}</span></li>
              ))}
            </ul>
          </div>
          <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
            <Accessibility className="w-6 h-6 text-accent mb-3" />
            <h3 className="font-heading font-bold text-lg text-primary mb-1">Accessibility</h3>
            <p className="text-muted-foreground text-sm">{SITE.accessibility}.</p>
          </div>
        </div>
      </section>

      <ContactQuickBlock />
    </>
  );
};

export default About;
