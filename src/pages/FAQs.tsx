import { ChevronRight } from "lucide-react";
import { PageMeta } from "@/components/PageMeta";
import { ContactQuickBlock } from "@/components/ContactQuickBlock";
import { faqs } from "@/lib/content";
import faqsImg from "@/assets/faqs-portal.jpg";

const FAQs = () => {
  return (
    <>
      <PageMeta
        title="FAQs | City Accountants — Birmingham"
        description="Frequently asked questions about chartered accountancy services, onboarding documents, communication, fees and data protection."
      />

      <section className="bg-gradient-hero text-primary-foreground py-16 sm:py-20">
        <div className="container">
          <p className="text-accent font-bold text-sm uppercase tracking-wider mb-3">FAQs</p>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-balance max-w-3xl">
            Frequently asked questions
          </h1>
        </div>
      </section>

      <section className="container py-16">
        <div className="grid lg:grid-cols-5 gap-10 items-start">
          <div className="lg:col-span-2 lg:sticky lg:top-28">
            <img
              src={faqsImg}
              alt="Secure client portal interface used for document exchange with an accountant."
              width={1280}
              height={896}
              loading="lazy"
              className="w-full h-auto rounded-2xl shadow-elevated object-cover"
            />
            <p className="mt-5 text-muted-foreground">
              Have a question that isn't answered here? Get in touch — we're happy to help.
            </p>
          </div>
          <div className="lg:col-span-3 space-y-3">
            {faqs.map((f, i) => (
              <details key={i} className="group bg-card border border-border rounded-xl p-5 sm:p-6 shadow-card">
                <summary className="flex justify-between items-start gap-4 cursor-pointer font-heading font-bold text-primary list-none">
                  <span className="text-base sm:text-lg leading-snug">{f.q}</span>
                  <ChevronRight className="w-5 h-5 text-accent transition-transform group-open:rotate-90 flex-shrink-0 mt-1" />
                </summary>
                <p className="mt-4 text-muted-foreground leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ContactQuickBlock />
    </>
  );
};

export default FAQs;
