import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { PageMeta } from "@/components/PageMeta";
import privacyImg from "@/assets/privacy-lock.jpg";

const Privacy = () => {
  return (
    <>
      <PageMeta
        title="Privacy & Data Protection | City Accountants"
        description="How City Accountants handles your personal information when you contact us or use our services."
      />

      <section className="bg-gradient-hero text-primary-foreground py-16 sm:py-20">
        <div className="container">
          <p className="text-accent font-bold text-sm uppercase tracking-wider mb-3">Privacy</p>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-balance max-w-3xl">
            Privacy & data protection
          </h1>
        </div>
      </section>

      <section className="container py-16">
        <div className="grid lg:grid-cols-5 gap-10 items-start">
          <div className="lg:col-span-2">
            <img
              src={privacyImg}
              alt="Secure files and padlock representing client-data protection."
              width={1280}
              height={896}
              loading="lazy"
              className="w-full h-auto rounded-2xl shadow-elevated object-cover"
            />
          </div>
          <div className="lg:col-span-3 space-y-5 text-foreground/90 leading-relaxed">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/15">
              <ShieldCheck className="w-4 h-4 text-accent" />
              <span className="text-xs font-bold uppercase tracking-wider text-accent-foreground">Your data, handled with care</span>
            </div>
            <p>
              City Accountants treats client information confidentially and handles personal data in line with the firm's policies and applicable data-protection regulations.
            </p>
            <p>
              Information you submit through our website forms (such as your name, phone number, email address and any details of your enquiry) is used solely to respond to your enquiry and discuss our services with you.
            </p>
            <p>
              Standard measures used to protect client data include secure file transfer systems or client portals, encrypted email where required, controlled access to client records, and data-protection practices aligned with applicable regulations.
            </p>
            <p>
              For full details of how we collect, use, store and protect your information — or to exercise any rights you may have over your data — please{" "}
              <Link to="/contact" className="text-primary font-semibold underline hover:text-accent">contact us</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Privacy;
