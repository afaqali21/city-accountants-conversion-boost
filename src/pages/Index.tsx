import { Link } from "react-router-dom";
import { Phone, ChevronRight, ShieldCheck, MessageCircle, Users, Sparkles, FileText, Calculator as CalcIcon, Briefcase, ArrowRight, Star } from "lucide-react";
import { ConsultationForm } from "@/components/ConsultationForm";
import { Button } from "@/components/ui/button";
import { ContactQuickBlock } from "@/components/ContactQuickBlock";
import { PageMeta } from "@/components/PageMeta";
import { SchemaJsonLd } from "@/components/SchemaJsonLd";
import { SITE } from "@/lib/site";
import { reviews, faqs } from "@/lib/content";
import homeTrust from "@/assets/home-trust.jpg";
import homeServices from "@/assets/home-services.jpg";

const trustItems = [
  { icon: MessageCircle, title: "Prompt replies", text: "Quick responses to emails and queries — clients consistently highlight our fast communication." },
  { icon: ShieldCheck, title: "Effective HMRC support", text: "Confident handling of HMRC enquiries — we review, respond and keep you informed throughout." },
  { icon: Users, title: "Friendly & professional", text: "An honest, helpful and informative team that takes time to explain things clearly." },
  { icon: Sparkles, title: "Less admin, more focus", text: "We take the headaches of tax and company administration off your plate." },
];

const servicePreview = [
  { icon: Briefcase, name: "Chartered accountant", desc: "Statutory accounts, regulatory filings and ongoing advisory support tailored to your business.", anchor: "chartered-accountant" },
  { icon: CalcIcon, name: "Accountant", desc: "Bookkeeping, payroll administration, VAT returns and day-to-day accountancy support.", anchor: "accountant" },
  { icon: FileText, name: "Tax consultant", desc: "Personal and business tax advice, returns preparation, and HMRC representation.", anchor: "tax-consultant" },
];

const Home = () => {
  return (
    <>
      <PageMeta
        title="City Accountants — Chartered Accountants in Birmingham"
        description="Friendly, professional chartered accountants in Birmingham. Tax advice, payroll, HMRC representation and company administration. Free initial consultation."
      />
      <SchemaJsonLd />

      {/* HERO */}
      <section className="relative bg-gradient-soft overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(hsl(var(--primary)) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
          aria-hidden="true"
        />
        <div className="container relative pt-12 pb-16 lg:pt-20 lg:pb-24">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left column */}
            <div className="animate-fade-up">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/15 text-accent-foreground border border-accent/30 text-xs font-bold uppercase tracking-wider mb-5">
                <Sparkles className="w-3.5 h-3.5 text-accent" /> {SITE.offer}
              </div>
              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.05] text-primary text-balance">
                City Accountants — <span className="text-accent">Chartered Accountants</span> in Birmingham
              </h1>
              <p className="mt-5 text-lg text-muted-foreground leading-relaxed max-w-xl">
                Friendly, professional accountancy support: tax advice, payroll, HMRC representation and company administration.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <Button asChild variant="accent" size="xl" className="group">
                  <a
                    href={SITE.phoneHref}
                    onClick={() => { try { (window as any).dataLayer?.push?.({ event: "phone_click", source: "hero" }); } catch {} }}
                  >
                    <Phone className="w-5 h-5" /> Call {SITE.phone}
                  </a>
                </Button>
                <Button asChild variant="outline" size="xl">
                  <a href="#consultation">
                    Request a Free Consultation <ArrowRight className="w-4 h-4" />
                  </a>
                </Button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  {[0,1,2,3,4].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                  <span className="ml-1 font-semibold text-foreground">Trusted by long-term clients</span>
                </div>
                <span className="hidden sm:inline text-border">|</span>
                <span>Mon–Fri · 10 AM–5 PM</span>
              </div>
            </div>

            {/* Right column — form */}
            <div className="lg:pl-4">
              <ConsultationForm />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="container py-16 sm:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-accent font-bold text-sm uppercase tracking-wider mb-3">Why clients choose us</p>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-primary mb-5 text-balance">
              Accountancy support that lifts the burden — and gets a response when you need one.
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Our clients tell us what matters most: prompt replies, confident handling of HMRC matters, and a friendly team that takes the time to explain things. That's the standard we hold ourselves to.
            </p>
            <ul className="grid sm:grid-cols-2 gap-5">
              {trustItems.map((item) => (
                <li key={item.title} className="flex gap-3">
                  <div className="w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-bold text-primary">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-accent rounded-3xl opacity-10 blur-2xl" aria-hidden="true" />
            <img
              src={homeTrust}
              alt="Accountant advising a client over financial documents in an office."
              width={1280}
              height={896}
              loading="lazy"
              className="relative w-full h-auto rounded-2xl shadow-elevated object-cover"
            />
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="bg-secondary/40 py-16 sm:py-24">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-10 items-end mb-12">
            <div>
              <p className="text-accent font-bold text-sm uppercase tracking-wider mb-3">Our services</p>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-primary text-balance">
                Practical accountancy support, delivered with care.
              </h2>
            </div>
            <p className="text-muted-foreground lg:text-right">
              From statutory accounts and payroll to tax advice and HMRC enquiries — we cover the essentials so you can focus on running your business.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            <img
              src={homeServices}
              alt="Desk with accounts paperwork and laptop used for bookkeeping and tax work."
              width={1280}
              height={896}
              loading="lazy"
              className="w-full h-full max-h-[480px] object-cover rounded-2xl shadow-card"
            />
            <div className="grid gap-4">
              {servicePreview.map((s) => (
                <Link
                  key={s.name}
                  to={`/services#${s.anchor}`}
                  className="group bg-card border border-border rounded-2xl p-6 shadow-card hover:shadow-elevated hover:border-accent/40 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0">
                      <s.icon className="w-6 h-6 text-accent" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading font-bold text-lg text-primary group-hover:text-accent transition-colors">
                        {s.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1.5">{s.desc}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all flex-shrink-0" />
                  </div>
                </Link>
              ))}
              <Button asChild variant="primaryDark" size="lg" className="self-start mt-2">
                <Link to="/services">See all services <ArrowRight className="w-4 h-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS PREVIEW */}
      <section className="container py-16 sm:py-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-accent font-bold text-sm uppercase tracking-wider mb-3">Client reviews</p>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-primary text-balance">
            What our clients say
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {reviews.slice(0, 2).map((r) => (
            <article key={r.name} className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-card">
              <div className="flex items-center gap-1 mb-3">
                {[0,1,2,3,4].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground/90 leading-relaxed whitespace-pre-line">{r.text}</p>
              <div className="mt-5 flex items-center gap-3 pt-5 border-t border-border">
                <img
                  src={r.photo}
                  alt={`${r.name} profile`}
                  width={48}
                  height={48}
                  loading="lazy"
                  className="w-12 h-12 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <p className="font-semibold text-primary">{r.name}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="text-center mt-10">
          <Button asChild variant="outline" size="lg">
            <Link to="/reviews">Read all reviews <ArrowRight className="w-4 h-4" /></Link>
          </Button>
        </div>
      </section>

      {/* FAQS PREVIEW */}
      <section className="bg-secondary/40 py-16 sm:py-24">
        <div className="container max-w-3xl">
          <div className="text-center mb-10">
            <p className="text-accent font-bold text-sm uppercase tracking-wider mb-3">Common questions</p>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-primary text-balance">
              Frequently asked questions
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.slice(0, 3).map((f, i) => (
              <details key={i} className="group bg-card border border-border rounded-xl p-5 shadow-card">
                <summary className="flex justify-between items-center cursor-pointer font-semibold text-primary list-none">
                  {f.q}
                  <ChevronRight className="w-5 h-5 text-accent transition-transform group-open:rotate-90 flex-shrink-0 ml-4" />
                </summary>
                <p className="mt-3 text-muted-foreground leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild variant="outline" size="lg">
              <Link to="/faqs">View all FAQs <ArrowRight className="w-4 h-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <ContactQuickBlock />
    </>
  );
};

export default Home;
