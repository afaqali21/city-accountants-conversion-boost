import { Link } from "react-router-dom";
import { Phone, CheckCircle2, ArrowRight, Calculator as CalcIcon, Briefcase, FileText, MessageSquare, Upload, Repeat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageMeta } from "@/components/PageMeta";
import { ContactQuickBlock } from "@/components/ContactQuickBlock";
import { SITE } from "@/lib/site";
import chartered from "@/assets/service-chartered.jpg";
import accountant from "@/assets/service-accountant.jpg";
import tax from "@/assets/service-tax.jpg";

const services = [
  {
    id: "chartered-accountant",
    icon: Briefcase,
    title: "Chartered accountant",
    image: chartered,
    alt: "Chartered accountant reviewing statutory accounts and financial statements.",
    intro: "Expert oversight of statutory accounts, regulatory filings and ongoing advisory work — delivered with care and clarity.",
    benefits: [
      "Statutory accounts preparation and filing",
      "Assistance with regulatory filings",
      "Clear, professional advice you can act on",
      "An accountant who takes time to explain things",
    ],
    process: "We start with a free initial consultation, agree a clear scope of work, and provide an engagement letter outlining services and billing terms before any work begins.",
  },
  {
    id: "accountant",
    icon: CalcIcon,
    title: "Accountant",
    image: accountant,
    alt: "Payroll processing on a laptop with payslips and payroll records.",
    intro: "Day-to-day accountancy support — bookkeeping, payroll administration and VAT returns — handled accurately and on time.",
    benefits: [
      "Payroll administration",
      "Bookkeeping and record-keeping",
      "VAT returns",
      "Prompt replies to your queries",
    ],
    process: "After your initial consultation, we'll request the typical onboarding documents (bank statements, payroll records, previous returns, invoices and receipts) and confirm a timeline for setup.",
  },
  {
    id: "tax-consultant",
    icon: FileText,
    title: "Tax consultant",
    image: tax,
    alt: "Tax adviser reviewing tax correspondence and HMRC-style letters.",
    intro: "Personal and business tax advice, return preparation, and confident representation when HMRC gets in touch.",
    benefits: [
      "Preparation and filing of tax returns",
      "Tax advice tailored to your circumstances",
      "Representation and response to HMRC enquiries",
      "Clear written guidance throughout",
    ],
    process: "If HMRC gets in touch, we review the enquiry, request any needed documents, prepare a response or representation, and keep you informed of progress.",
  },
];

const howWeWork = [
  { icon: MessageSquare, title: "Initial consultation", text: "Start with a free initial consultation. We listen to your needs and explain how we can help — no obligation." },
  { icon: Upload, title: "Document submission", text: "Share documents securely via a client portal or other agreed method, with a clear list of what's needed." },
  { icon: Repeat, title: "Ongoing support", text: "Continued accountancy support, prompt replies to queries, and confident handling of HMRC matters as they arise." },
];

const Services = () => {
  return (
    <>
      <PageMeta
        title="Services | City Accountants — Birmingham"
        description="Chartered accountancy, payroll, bookkeeping, VAT and tax services in Birmingham. Free initial consultation. Call +44 121 777 8000."
      />

      {/* Header */}
      <section className="bg-gradient-hero text-primary-foreground py-16 sm:py-20">
        <div className="container">
          <p className="text-accent font-bold text-sm uppercase tracking-wider mb-3">Our services</p>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-balance max-w-3xl">
            Practical accountancy support for Birmingham businesses and individuals.
          </h1>
          <p className="mt-5 text-primary-foreground/80 text-lg max-w-2xl">
            From statutory accounts to payroll and tax advice — explore the services we offer and book a free initial consultation.
          </p>
        </div>
      </section>

      {/* Services */}
      <div className="container py-16 sm:py-24 space-y-20 sm:space-y-28">
        {services.map((s, i) => (
          <section key={s.id} id={s.id} className="scroll-mt-24">
            <div className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div>
                <img
                  src={s.image}
                  alt={s.alt}
                  width={1280}
                  height={896}
                  loading="lazy"
                  className="w-full h-auto rounded-2xl shadow-elevated object-cover"
                />
              </div>
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/15 mb-4">
                  <s.icon className="w-4 h-4 text-accent" />
                  <span className="text-xs font-bold uppercase tracking-wider text-accent-foreground">Service {i + 1}</span>
                </div>
                <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-primary mb-4 text-balance">{s.title}</h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">{s.intro}</p>
                <ul className="space-y-2.5 mb-6">
                  {s.benefits.map((b) => (
                    <li key={b} className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground/90">{b}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-muted-foreground border-l-2 border-accent pl-4 mb-7 italic">{s.process}</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button asChild variant="accent" size="lg">
                    <a href={SITE.phoneHref}>
                      <Phone className="w-4 h-4" /> Call {SITE.phone}
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link to="/#consultation">Request a Free Consultation <ArrowRight className="w-4 h-4" /></Link>
                  </Button>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* How we work */}
      <section className="bg-secondary/40 py-16 sm:py-24">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-accent font-bold text-sm uppercase tracking-wider mb-3">How we work</p>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-primary text-balance">
              A simple, three-step process
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {howWeWork.map((step, i) => (
              <div key={step.title} className="bg-card border border-border rounded-2xl p-7 shadow-card relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 rounded-xl bg-gradient-primary text-accent font-heading font-extrabold text-xl flex items-center justify-center shadow-button">
                  {i + 1}
                </div>
                <step.icon className="w-7 h-7 text-accent mb-4 mt-2" />
                <h3 className="font-heading font-bold text-xl text-primary mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactQuickBlock />
    </>
  );
};

export default Services;
