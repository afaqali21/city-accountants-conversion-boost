import { MapPin, Phone, Clock, Accessibility } from "lucide-react";
import { ConsultationForm } from "@/components/ConsultationForm";
import { PageMeta } from "@/components/PageMeta";
import { SITE } from "@/lib/site";
import contactImg from "@/assets/contact-entrance.jpg";

const Contact = () => {
  return (
    <>
      <PageMeta
        title="Contact City Accountants — Birmingham"
        description="Visit, call or message City Accountants in Birmingham. 43B Formans Rd, B11 3AA. Wheelchair accessible entrance. Free initial consultation."
      />

      <section className="bg-gradient-hero text-primary-foreground py-16 sm:py-20">
        <div className="container">
          <p className="text-accent font-bold text-sm uppercase tracking-wider mb-3">Contact</p>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-balance max-w-3xl">
            Contact City Accountants
          </h1>
          <p className="mt-5 text-primary-foreground/80 text-lg max-w-2xl">
            Get in touch by phone, message or visit our Birmingham office.
          </p>
        </div>
      </section>

      <section className="container py-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Details */}
          <div>
            <img
              src={contactImg}
              alt="Office entrance with wheelchair-accessible ramp at City Accountants location."
              width={1280}
              height={896}
              loading="lazy"
              className="w-full h-auto rounded-2xl shadow-elevated object-cover mb-8"
            />

            <ul className="space-y-5 mb-8">
              <li className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-bold text-primary">Phone</p>
                  <a href={SITE.phoneHref} className="text-lg text-foreground hover:text-accent">{SITE.phone}</a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-bold text-primary">Address</p>
                  <p className="text-foreground">{SITE.address}</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-bold text-primary">Hours</p>
                  <ul className="text-sm text-muted-foreground space-y-0.5 mt-1">
                    {SITE.hours.map((h) => (
                      <li key={h.day} className="flex justify-between gap-6"><span>{h.day}</span><span>{h.time}</span></li>
                    ))}
                  </ul>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0">
                  <Accessibility className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-bold text-primary">Accessibility</p>
                  <p className="text-foreground">{SITE.accessibility}.</p>
                </div>
              </li>
            </ul>

            <div className="bg-secondary/60 rounded-2xl p-6 border border-border">
              <h3 className="font-heading font-bold text-lg text-primary mb-2">Onboarding documents</h3>
              <p className="text-sm text-muted-foreground mb-3">
                When you're ready to start, please have these to hand:
              </p>
              <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-foreground/90 list-disc list-inside">
                <li>Bank statements</li>
                <li>Payroll records</li>
                <li>Previous tax returns</li>
                <li>Company registration details</li>
                <li>Invoices and receipts</li>
                <li>Correspondence from tax authorities</li>
              </ul>
            </div>
          </div>

          {/* Form */}
          <div>
            <ConsultationForm heading="Send us a message" />
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="container pb-16">
        <div className="rounded-2xl overflow-hidden shadow-elevated border border-border">
          <iframe
            title="Map showing City Accountants at 43B Formans Rd, Birmingham B11 3AA"
            src={SITE.mapEmbed}
            className="w-full h-[420px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
    </>
  );
};

export default Contact;
